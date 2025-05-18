import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from 'src/app/_services/CategoryService/category.service';
import Swal from 'sweetalert2';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-gestion-category',
  templateUrl: './gestion-category.component.html',
  styleUrls: ['./gestion-category.component.css']
})
export class GestionCategoryComponent implements OnInit {
  dataArray: any;
  categoryId: string = '';
  category: any = { categoryName: '' };

  @ViewChild('categoryForm') categoryForm!: NgForm; // control form instance

  constructor(
    private cs: CategoryService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  openModal(cat: any) {
    this.category = { ...cat };
    this.categoryId = cat._id || cat.categoryId || cat.id; // adapt to actual field
    console.log('Selected category for update:', this.category);
  }

  updateCategory(): void {
    this.cs.updateCategory(this.categoryId, this.category).subscribe({
      next: () => {
        Swal.fire('Success', 'Category updated successfully!', 'success').then(() => {
          this.loadCategories();
          this.category = { categoryName: '' }; // reset model
          this.categoryId = '';
          this.categoryForm.resetForm(); // reset form
          // optional: close modal if exists
          document.getElementById('closeModalBtn')?.click();
        });
      },
      error: err => {
        console.error('Error updating category:', err);
        Swal.fire('Error', 'Failed to update category.', 'error');
      }
    });
  }

  loadCategories(): void {
    this.cs.GetAllCategory().subscribe({
      next: (data) => {
        this.dataArray = data;
      },
      error: (err) => {
        console.error('Erreur Categorys not found ! :', err);
      }
    });
  }

  deletecategory(id: string): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This action will permanently delete the Category.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.cs.DeleteCategory(id).subscribe({
          next: () => {
            Swal.fire('Deleted!', 'The Category has been deleted.', 'success').then(() => {
              this.loadCategories();
            });
          },
          error: (err) => {
            console.error('Error deleting Category:', err);
            Swal.fire('Error', 'Deletion failed.', 'error');
          }
        });
      }
    });
  }
  
  onSubmit(): void {
    this.cs.GetAllCategory().subscribe({
      next: (categories) => {
        const exists = categories.some(
          (cat: any) =>
            cat.categoryName.trim().toLowerCase() === this.category.categoryName.trim().toLowerCase()
        );

        if (exists) {
          Swal.fire('Warning', 'This category already exists!', 'warning');
        } else {
          this.cs.CreateCategory(this.category).subscribe({
            next: () => {
              Swal.fire('Success', 'Category added successfully!', 'success').then(() => {
                this.loadCategories();
                this.category = { categoryName: '' }; 
                this.categoryForm.resetForm(); 
                document.getElementById('closeModalBtn')?.click();
              });
            },
            error: (err) => {
              console.error(err);
              Swal.fire('Error', 'Failed to add category', 'error');
            }
          });
        }
      },
      error: (err) => {
        console.error(err);
        Swal.fire('Error', 'Unable to check existing categories', 'error');
      }
    });
  }



}
