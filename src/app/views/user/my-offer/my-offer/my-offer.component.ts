import { Component, OnInit, Renderer2 } from '@angular/core';
import Swal from 'sweetalert2';
import { AdminServiceService } from 'src/app/_services/AdminService/admin-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-offer',
  templateUrl: './my-offer.component.html',
  styleUrls: ['./my-offer.component.css']
})
export class MyOfferComponent implements OnInit {

  requests: any[] = [];
  allRequests: any[] = [];
  search: any;


  selectedRegion: string = '';
  selectedVerification: string = '';

  image: any

  constructor(private ds: AdminServiceService, private router: Router, private renderer: Renderer2) { }

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    const userId = localStorage.getItem('userId');

    this.ds.getAllRequestsOffer().subscribe({
      next: (data) => {
        this.allRequests = data.filter((req: any) => req.userId === userId);
        this.requests = this.allRequests;

        console.log(this.allRequests);
        console.log(this.requests);
      },
      error: (err) => {
        console.error('Error while fetching request offers:', err);
      }
    });
  }


  getImagePath(imagePath: string): string {
    return 'http://localhost:8080/api/' + imagePath.replace(/\\/g, '/');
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

  goToUpdate(id: string) {
    this.router.navigate(['/my-offer/updateoffer'], {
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
