import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { PostCommentService } from 'src/app/_services/PostCommentService/post-comment.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.css']
})
export class PostsComponent implements OnInit {

  @ViewChild('closeModalBtn') closeModalBtn!: ElementRef;

  posts: any[] = [];
  newPost = {
    title: '',
    content: '',
    postType: '',
    userId: ''
  };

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



  createPost(): void {
    if (!this.newPost.title || !this.newPost.content || !this.newPost.postType) {
      Swal.fire({
        icon: 'warning',
        title: 'All fields are required'
      });
      return;
    }

    // جلب userId من localStorage
    const userId = localStorage.getItem('userId');
    if (!userId) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'User ID not found in local storage.',
      });
      return;
    }

    this.newPost.userId = userId;

    this.postService.CreatePost(this.newPost).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Post created successfully!',
          showConfirmButton: false,
          timer: 1500
        });

        this.closeModalBtn.nativeElement.click();

        this.getAllPosts();


        this.newPost = {
          title: '',
          content: '',
          postType: '',
          userId: ''
        };
      },
      error: (err) => {
        console.error("Error creating post:", err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to create the post.',
        });
      }
    });
  }



  confirmDeletePost(postId: string): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This post will be permanently deleted.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        this.postService.DeletePost(postId).subscribe({
          next: () => {
            Swal.fire({
              icon: 'success',
              title: 'Deleted!',
              text: 'The post has been deleted.',
              timer: 1500,
              showConfirmButton: false
            });
            this.getAllPosts();
          },
          error: (err) => {
            console.error("Error deleting post:", err);
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Failed to delete the post. Please try again.',
            });
          }
        });
      }
    });
  }

  selectedPost: any = {};
  openUpdateForm(postId: string) {
    this.postService.getPostById(postId).subscribe({
      next: (data) => {
        this.selectedPost = data;
        Swal.fire({
          icon: 'info',
          title: 'Post Loaded',
          text: 'You can now edit the post information.'
        });
      },
      error: (err) => {
        console.error('Error fetching post:', err);
        Swal.fire({
          icon: 'error',
          title: 'Load Failed',
          text: 'Failed to load the post data.'
        });
      }
    });
  }

  updatePost() {
    if (!this.selectedPost || !this.selectedPost.postId) {
      Swal.fire({
        icon: 'error',
        title: 'No Post Selected',
        text: 'Please select a post to update.'
      });
      return;
    }

    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to update this post?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, update it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.postService.updatePost(this.selectedPost.postId, this.selectedPost).subscribe({
          next: () => {
            Swal.fire({
              icon: 'success',
              title: 'Post Updated',
              text: 'The post has been successfully updated.'
            });
            this.getAllPosts();
          },
          error: (err) => {
            console.error('Error updating post:', err);
            Swal.fire({
              icon: 'error',
              title: 'Update Failed',
              text: 'An error occurred while updating the post.'
            });
          }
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
