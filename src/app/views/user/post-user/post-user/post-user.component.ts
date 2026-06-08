import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { PostCommentService } from 'src/app/_services/PostCommentService/post-comment.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-post-user',
  templateUrl: './post-user.component.html',
  styleUrls: ['./post-user.component.css']
})
export class PostUserComponent implements OnInit {

  posts: any[] = [];
  currentUserId: string | null = "";
  

  constructor(private postService: PostCommentService) { }

  ngOnInit(): void {
    this.getAllPosts();
    this.currentUserId = localStorage.getItem('userId');
  }

  getImagePath(imagePath: string): string {
    return 'http://localhost:8080/api/' + imagePath.replace(/\\/g, '/');
  }

  getAllPosts(): void {
    this.postService.GetAllPosts().subscribe({
      next: (data) => {
        this.posts = data.map((post: any) => ({
          ...post,
          userName: post.user?.userName || 'Unknown',
          profileImage: post.user?.profileImage || 'default.jpg',
        }));
        console.log("Posts retrieved:", this.posts);
      },
      error: (err) => {
        console.error("Error loading posts:", err);

        Swal.fire({
          icon: 'error',
          title: 'Failed to load posts',
          text: 'Please try again later.',
        });
      }
    });
  }

  // Commentaires : 



  postId: number = 0;
  commentText: string = '';
  editingCommentId: string | null = null;
  comments: any[] = [];

  loadComments(postId: number): void {
    this.postId = postId;
    this.postService.GetAllComments().subscribe({
      next: (res: any[]) => {
        this.comments = res
          .filter((c: any) => c.postId === postId)
          .sort((a, b) => new Date(b.commentDate).getTime() - new Date(a.commentDate).getTime());

        console.log('✅ Filtered and sorted comments:', this.comments);
      },
      error: (err) => {
        console.error('❌ Error loading comments:', err);
        Swal.fire('Error', 'Unable to load comments.', 'error');
      }
    });
  }


  saveComment() {
    if (this.editingCommentId) {
      this.postService.updateComment(this.editingCommentId, {
        commentContent: this.commentText,
      }).subscribe(() => {
        this.loadComments(this.postId);
        this.commentText = '';
        this.editingCommentId = null;
        Swal.fire('Updated', 'Comment updated successfully', 'success');
      });
    } else {
      const commentData = {
        postId: this.postId,
        commentContent: this.commentText,
      };
      this.postService.CreateComment(commentData).subscribe(() => {
        this.loadComments(this.postId);
        this.commentText = '';
        Swal.fire('Added', 'Comment added successfully', 'success');
      });
    }
  }

  editComment(comment: any) {
    this.commentText = comment.commentContent;
    this.editingCommentId = comment.commentId;
  }

  deleteComment(commentId: string) {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This comment will be permanently deleted.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.postService.DeleteComment(commentId).subscribe(() => {
          this.loadComments(this.postId);
          Swal.fire('Deleted', 'Comment deleted successfully', 'success');
        });
      }
    });
  }

}
