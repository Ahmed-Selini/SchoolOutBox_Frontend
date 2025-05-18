import { Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import Swal from 'sweetalert2';
import { AdminServiceService } from 'src/app/_services/AdminService/admin-service.service';
import { Router } from '@angular/router';

declare var bootstrap: any;

@Component({
  selector: 'app-gestion-requestsoffer',
  templateUrl: './gestion-requestsoffer.component.html',
  styleUrls: ['./gestion-requestsoffer.component.css']
})
export class GestionRequestsofferComponent implements OnInit {

  @ViewChild('modalRef') modalRef!: ElementRef;

  openModal() {
    const modal = new bootstrap.Modal(this.modalRef.nativeElement);
    modal.show();
  }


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

  image: any

  constructor(private ds: AdminServiceService, private router: Router,private renderer: Renderer2) { }

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.ds.getAllRequestsOffer().subscribe({
      next: (data) => {
        this.allRequests = data;
        this.requests = data;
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

  getImagePath(imagePath: string): string {
    return 'http://localhost:8080/api/' + imagePath.replace(/\\/g, '/');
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
        this.ds.deleteRequestOffer(id).subscribe({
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

  goToUpdate(id: string): void {
    this.router.navigate(['/admin/gestionrequestsoffer/updaterequest', id]);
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


// onRegionChange(event: Event): void {
//   const selectElement = event.target as HTMLSelectElement;
//   const region = selectElement.value;
//   if (region) {
//     this.ds.getRequestOfferByRegion(region).subscribe({
//       next: (data) => {
//         this.requests = data;
//       },
//       error: (error) => {
//         console.error('Error while loading requests by region:', error);
//       }
//     });
//   } else {
//     this.loadRequests();
//   }
// }