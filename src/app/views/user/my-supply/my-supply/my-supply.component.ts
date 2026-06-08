import { Component, OnInit, Renderer2 } from '@angular/core';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { SuppliceService } from 'src/app/_services/SuppliceService/supplice.service';

@Component({
  selector: 'app-my-supply',
  templateUrl: './my-supply.component.html',
  styleUrls: ['./my-supply.component.css']
})
export class MySupplyComponent implements OnInit {

  requests: any[] = [];
  allRequests: any[] = [];
  search: any;

  selectedRegion: string = '';
  selectedVerification: string = '';

  image: any

  constructor(private ds: SuppliceService, private router: Router, private renderer: Renderer2) { }

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
  const userId = localStorage.getItem('userId');

  this.ds.getAllRequestsSupplice().subscribe({
    next: (data) => {
      this.allRequests = data.filter((request: any) => request.userId == userId);
      this.requests = this.allRequests;

      console.log(this.allRequests);
    },
    error: (err) => {
      console.error('Error while fetching request offers:', err);
    }
  });
}



  onRegionChange(event: any) {
    this.selectedRegion = event.target.value;
    this.filterData();
  }

  onVerificationChange(event: any) {
    this.selectedVerification = event.target.value;
    this.filterData();
  }

  filterData() {
    this.requests = this.allRequests.filter(item => {
      const regionMatch = this.selectedRegion ? item.region === this.selectedRegion : true;
      const verificationMatch = this.selectedVerification
        ? this.selectedVerification == 'verified'
          ? item.isValid == true || item.isValid == 1
          : item.isValid == false || item.isValid == 0
        : true;
      return regionMatch && verificationMatch;
    });
  }

  onFileSelected(event: any): void {
    this.image = event.target.files[0];
    console.log(this.image)
  }

  deleteRequest(id: string): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This action will permanently delete the request offer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.ds.deleteRequestSupplice(id).subscribe({
          next: () => {
            Swal.fire('Deleted!', 'The request offer has been deleted.', 'success').then(() => {
              this.loadRequests();
            });
          },
          error: (err) => {
            console.error('Error while deleting the request offer:', err);
            Swal.fire('Error', 'Failed to delete the request offer.', 'error');
          }
        });
      }
    });
  }

  goToUpdate(id: string) {
    this.router.navigate(['/my-supply/updatesupplice'], {
      queryParams: { code: id }
    });
  }


}
