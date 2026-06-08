import { Component, OnInit } from '@angular/core';
import { QuestionReplyService } from 'src/app/_services/QuestionReplyService/question-reply.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-createquestion',
  templateUrl: './createquestion.component.html',
  styleUrls: ['./createquestion.component.css']
})
export class CreatequestionComponent implements OnInit {

  ngOnInit(): void {
  }
  constructor(private questionService: QuestionReplyService) { }

  newQuestion = {
    msgQ: '',
    userId: ''
  };

  createQuestion(): void {
    if (!this.newQuestion.msgQ) {
      Swal.fire({
        icon: 'warning',
        title: 'Message is required'
      });
      return;
    }

    // Récupérer userId du localStorage
    const userId = localStorage.getItem('userId');
    if (!userId) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'User ID not found in local storage.',
        showCancelButton: true,
        confirmButtonText: 'OK',
        cancelButtonText: 'Cancel'
      });
      return;
    }

    this.newQuestion.userId = userId;

    this.questionService.CreateQuestion(this.newQuestion).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Question created successfully!',
          showConfirmButton: true,
          confirmButtonText: 'OK',
        });

        this.newQuestion = {
          msgQ: '',
          userId: ''
        };
      },
      error: (err) => {
        console.error("Error creating question:", err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to create the question.',
          showCancelButton: true,
          confirmButtonText: 'OK',
          cancelButtonText: 'Cancel'
        });
      }
    });



  }
}
