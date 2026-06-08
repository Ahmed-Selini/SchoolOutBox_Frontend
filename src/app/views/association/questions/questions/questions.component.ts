import { Component, OnInit } from '@angular/core';
import { QuestionReplyService } from 'src/app/_services/QuestionReplyService/question-reply.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-questions',
  templateUrl: './questions.component.html',
  styleUrls: ['./questions.component.css']
})
export class QuestionsComponent implements OnInit {

  constructor(private questionService: QuestionReplyService) { }

  questions: any[] = [];
  userId: string | null = "";

  ngOnInit(): void {
    this.getAllQuestions();
    this.userId = localStorage.getItem('userId');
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




  questionId: any;
  replyText: string = '';
  editingReplyId: any = null;
  replies: any[] = [];

  /**
   * Charge les réponses liées à une question spécifique
   */
  loadReplies(questionId: any): void {
    this.questionId = questionId;
    this.questionService.GetAllReplys().subscribe({
      next: (res: any[]) => {
        console.log('🔁 All replies:', res);

        // Filtrage par questionId
        this.replies = res
          .filter(r => r.questionId == questionId)

          // Tri par date décroissante
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        console.log('✅ Filtered and sorted replies:', this.replies);
      },
      error: (err) => {
        console.error('❌ Error loading replies:', err);
        Swal.fire('Error', 'Unable to load replies.', 'error');
      }
    });
  }


  /**
   * Sauvegarde une nouvelle réponse ou met à jour une réponse existante
   */
  saveReply(): void {
    if (!this.replyText.trim()) {
      Swal.fire('Warning', 'Reply text cannot be empty.', 'warning');
      return;
    }

    const userId = localStorage.getItem('userId');
    if (!userId) {
      Swal.fire('Error', 'User not authenticated.', 'error');
      return;
    }

    if (this.editingReplyId != null) {
      this.questionService.updateReply(this.editingReplyId, {
        replyContent: this.replyText,
        msgR: this.replyText,
      }).subscribe({
        next: () => {
          this.loadReplies(this.questionId);
          this.replyText = '';
          this.editingReplyId = null;
          Swal.fire('Updated', 'Reply updated successfully.', 'success');
        },
        error: (err) => {
          console.error('❌ Error updating reply:', err);
          Swal.fire('Error', 'Failed to update reply.', 'error');
        }
      });
    } else {
      const replyData = {
        questionId: this.questionId,
        userId: userId,
        replyContent: this.replyText,
        msgR: this.replyText,
      };

      this.questionService.CreateReply(replyData).subscribe({
        next: () => {
          this.loadReplies(this.questionId);
          this.replyText = '';
          Swal.fire('Added', 'Reply added successfully.', 'success');
        },
        error: (err) => {
          console.error('❌ Error adding reply:', err);
          Swal.fire('Error', 'Failed to add reply.', 'error');
        }
      });
    }
  }

  /**
   * Remplit le champ de texte pour modifier une réponse existante
   */
  editReply(reply: any): void {
    this.replyText = reply.replyContent || reply.msgR || '';
    this.editingReplyId = reply.replyId || reply.id;
  }

  /**
   * Supprime une réponse avec confirmation
   */
  deleteReply(replyId: any): void {
    console.log(replyId);
    Swal.fire({
      title: 'Are you sure?',
      text: 'This reply will be permanently deleted.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.questionService.DeleteReply(replyId).subscribe({
          next: () => {
            this.loadReplies(this.questionId);
            Swal.fire('Deleted', 'Reply deleted successfully.', 'success');
          },
          error: (err) => {
            console.error('❌ Error deleting reply:', err);
            Swal.fire('Error', 'Failed to delete reply.', 'error');
          }
        });
      }
    });
  }


}
