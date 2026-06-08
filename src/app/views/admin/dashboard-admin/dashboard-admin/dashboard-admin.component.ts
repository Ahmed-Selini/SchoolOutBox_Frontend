import { Component, OnInit } from '@angular/core';

import { UserService } from 'src/app/_services/UserServices/user.service';

import { AdminServiceService } from 'src/app/_services/AdminService/admin-service.service';
import { SuppliceService } from 'src/app/_services/SuppliceService/supplice.service';
import { QuestionReplyService } from 'src/app/_services/QuestionReplyService/question-reply.service';

@Component({
  selector: 'app-dashboard-admin',
  templateUrl: './dashboard-admin.component.html',
  styleUrls: ['./dashboard-admin.component.css']
})
export class DashboardAdminComponent implements OnInit {
  totalUsers: number = 0;

  constructor(private ds: UserService, private offreService: AdminServiceService, private supplice: SuppliceService, private question: QuestionReplyService) { }

  ngOnInit(): void {
    this.loadUsers();
    this.loadRequests();
    this.loadsupplice();
    this.loadQuestion();
  }

  loadUsers(): void {
    this.ds.GetAllUser().subscribe({
      next: (data) => {
        this.totalUsers = data.length;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des utilisateurs :', err);
      }
    });
  }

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

  questions: any[] = [];
  Allquestions: any[] = [];

  loadQuestion(): void {
    this.question.GetAllQuestions().subscribe({
      next: (data) => {
        this.Allquestions = data;
        this.questions = data;
        console.log('Total requests:', this.questions.length); 
      },
      error: (err) => {
        console.error('Error while fetching questions:', err);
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
