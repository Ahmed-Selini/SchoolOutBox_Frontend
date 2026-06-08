import { Component, OnInit, Renderer2 } from '@angular/core';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { SuppliceService } from 'src/app/_services/SuppliceService/supplice.service';

@Component({
  selector: 'app-get-requestsuplice',
  templateUrl: './get-requestsuplice.component.html',
  styleUrls: ['./get-requestsuplice.component.css']
})
export class GetRequestsupliceComponent implements OnInit {

  requests: any[] = [];
  allRequests: any[] = [];
  search: any;

  regions: string[] = [
    'Tunis', 'Ariana', 'Ben Arous', 'Manouba', 'Nabeul', 'Zaghouan', 'Bizerte',
    'Beja', 'Jendouba', 'Kef', 'Siliana', 'Kairouan', 'Kasserine', 'Sidi Bouzid',
    'Sousse', 'Monastir', 'Mahdia', 'Gabes', 'Medenine', 'Tataouine', 'Gafsa',
    'Tozeur', 'Kebili'
  ];

  selectedRegion: string = '';
  selectedVerification: string = '';
  userId: string | null = '';

  image: any

  constructor(private ds: SuppliceService, private router: Router, private renderer: Renderer2) { }

  ngOnInit(): void {
    this.loadRequests();
    this.userId = localStorage.getItem('userId');
  }

  loadRequests(): void {
    this.ds.getAllRequestsSupplice().subscribe({
      next: (data) => {
        this.allRequests = data;
        this.requests = data;
        console.log(this.allRequests);
        console.log(this.requests);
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
    this.router.navigate(['/association/getrequestsuplice/updatesupplice'], {
      queryParams: { code: id }
    });
  }

  toggleVerify(id: string, currentStatus: number): void {
    const newStatus = currentStatus == 0 ? 1 : 0;
    const action = newStatus == 1 ? 'verified' : 'not verified';

    Swal.fire({
      title: `Are you sure you want to change the status of this request to "${action}"?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.ds.updateVerificationStatus(id).subscribe({
          next: () => {
            Swal.fire('Success', `The request has been marked as ${action}.`, 'success');
            this.loadRequests();
          },
          error: (err) => {
            console.error('Error during status change:', err);
            Swal.fire('Error', 'Failed to change the request status.', 'error');
          }
        });
      }
    });
  }

}
