import { Component, OnInit } from '@angular/core';
import { AdminServiceService } from 'src/app/_services/AdminService/admin-service.service';
import { SuppliceService } from 'src/app/_services/SuppliceService/supplice.service';

@Component({
  selector: 'app-dashboard-association',
  templateUrl: './dashboard-association.component.html',
  styleUrls: ['./dashboard-association.component.css']
})
export class DashboardAssociationComponent implements OnInit {
  ngOnInit(): void {
    this.loadRequests();
    this.loadsupplice();
  }
  constructor(private offreService: AdminServiceService, private supplice: SuppliceService) { }

  requests: any[] = [];
  allRequests: any[] = [];

  loadRequests(): void {
    this.offreService.getAllRequestsOffer().subscribe({
      next: (data) => {
        this.allRequests = data;
        this.requests = data;
        console.log('Total requests:', this.requests.length);
      },
      error: (err) => {
        console.error('Error while fetching request offers:', err);
      }
    });
  }

  Srequests: any[] = [];
  suppliceRequests: any[] = [];

  loadsupplice(): void {
    this.supplice.getAllRequestsSupplice().subscribe({
      next: (data) => {
        this.suppliceRequests = data;
        this.Srequests = data;
        console.log('Total requests:', this.Srequests.length);
      },
      error: (err) => {
        console.error('Error while fetching request supplices:', err);
      }
    });
  }
}
