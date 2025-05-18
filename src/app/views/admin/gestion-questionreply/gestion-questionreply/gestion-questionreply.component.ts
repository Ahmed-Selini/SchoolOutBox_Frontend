import { Component, OnInit } from '@angular/core';
import { QuestionReplyService } from 'src/app/_services/QuestionReplyService/question-reply.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-gestion-questionreply',
  templateUrl: './gestion-questionreply.component.html',
  styleUrls: ['./gestion-questionreply.component.css']
})
export class GestionQuestionreplyComponent implements OnInit {

  constructor(private questionService: QuestionReplyService) { }

  questions: any[] = [];

  ngOnInit(): void {
    this.getAllQuestions();
  }
  getImagePath(imagePath: string): string {
    return 'http://localhost:8080/api/' + imagePath.replace(/\\/g, '/');
  }

  getAllQuestions(): void {
    this.questionService.GetAllQuestions().subscribe({
      next: (data) => {
        this.questions = data.map((question: any) => ({
          ...question,
          userName: question.user?.userName || 'Unknown',
          profileImage: question.user?.profileImage || 'default.jpg',
        }));
        console.log("Questions retrieved:", this.questions);
      },
      error: (err) => {
        console.error("Error loading questions:", err);

        Swal.fire({
          icon: 'error',
          title: 'Failed to load questions',
          text: 'Please try again later.',
        });
      }
    });
  }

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
      });
      return;
    }

    this.newQuestion.userId = userId;

    this.questionService.CreateQuestion(this.newQuestion).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Question created successfully!',
          showConfirmButton: false,
          timer: 1500
        });


        this.getAllQuestions();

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
        });
      }
    });
  }

  confirmDeleteQuestion(questionId: string): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This question will be permanently deleted.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        this.questionService.DeleteQuestion(questionId).subscribe({
          next: () => {
            Swal.fire({
              icon: 'success',
              title: 'Deleted!',
              text: 'The question has been deleted.',
              timer: 1500,
              showConfirmButton: false
            });
            this.getAllQuestions();
          },
          error: (err) => {
            console.error("Error deleting question:", err);
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Failed to delete the question. Please try again.',
            });
          }
        });
      }
    });
  }

  selectedQuestion: any = {};

  openUpdateForm(questionId: string) {
    this.questionService.getQuestionById(questionId).subscribe({
      next: (data) => {
        this.selectedQuestion = data;
        Swal.fire({
          icon: 'info',
          title: 'Question Loaded',
          text: 'You can now edit the question.'
        });
      },
      error: (err) => {
        console.error('Error fetching question:', err);
        Swal.fire({
          icon: 'error',
          title: 'Load Failed',
          text: 'Failed to load the question data.'
        });
      }
    });
  }

  updateQuestion() {
    if (!this.selectedQuestion || !this.selectedQuestion.questionId) {
      Swal.fire({
        icon: 'error',
        title: 'No Question Selected',
        text: 'Please select a question to update.'
      });
      return;
    }

    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to update this question?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, update it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.questionService.updateQuestion(this.selectedQuestion.questionId, this.selectedQuestion).subscribe({
          next: () => {
            Swal.fire({
              icon: 'success',
              title: 'Question Updated',
              text: 'The question has been successfully updated.'
            });
            this.getAllQuestions(); 
          },
          error: (err) => {
            console.error('Error updating question:', err);
            Swal.fire({
              icon: 'error',
              title: 'Update Failed',
              text: 'An error occurred while updating the question.'
            });
          }
        });
      }
    });
  }


}
