import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminServiceService } from 'src/app/_services/AdminService/admin-service.service';
import { CategoryService } from 'src/app/_services/CategoryService/category.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-requestoffer-user',
  templateUrl: './requestoffer-user.component.html',
  styleUrls: ['./requestoffer-user.component.css']
})
export class RequestofferUserComponent implements OnInit {
  image: File | null = null;
  selectedRegion: string = '';
  categories: any[] = [];
  supplyTypes: any[] = [];
  filteredSupplyTypes: any[] = [];

  selectedCategoryId: string = '';
  selectedSupplyTypeIds: string[] = [];
  id: any;
  selectedFileName: string = '';


  constructor(
    private offreService: AdminServiceService,
    private router: Router,
    private cs: CategoryService
  ) { }

  ngOnInit(): void {
    this.fetchCategories();
    this.fetchSupplyTypes();
    this.id = localStorage.getItem("userId");
  }

  fetchCategories(): void {
    this.cs.GetAllCategory().subscribe({
      next: data => {
        this.categories = data;
        console.log('Categories:', this.categories);
      },
      error: err => {
        console.error('Error fetching categories:', err);
      }
    });
  }

  fetchSupplyTypes(): void {
    this.cs.GetAllTypeSupply().subscribe({
      next: data => {
        this.supplyTypes = data;
        console.log('Supply Types:', this.supplyTypes);
      },
      error: err => {
        console.error('Error fetching supply types:', err);
      }
    });
  }

  onCategoryChange(): void {
    if (this.selectedCategoryId) {
      this.filteredSupplyTypes = this.supplyTypes.filter(
        s => s.categoryId === this.selectedCategoryId
      );
      this.selectedSupplyTypeIds = [];
    }
  }

  onSupplyTypeToggle(event: any): void {
    const id = event.target.value;
    if (event.target.checked) {
      if (!this.selectedSupplyTypeIds.includes(id)) {
        this.selectedSupplyTypeIds.push(id);
      }
    } else {
      this.selectedSupplyTypeIds = this.selectedSupplyTypeIds.filter(i => i !== id);
    }
  }

  onFileSelected(event: any): void {
    this.image = event.target.files[0] || null;
    if (this.image) {
    this.selectedFileName = this.image.name;

  }
    
  }

  add(f: NgForm): void {
    if (f.invalid || !this.image || !this.selectedCategoryId || this.selectedSupplyTypeIds.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Form Not Complete',
        text: 'Please fill all required fields, select a category and supply types, and upload an image.'
      });
      return;
    }

    const trandate = new Date();
    const arrivalDate = new Date(trandate);
    arrivalDate.setDate(arrivalDate.getDate() + 3);

    const formData = new FormData();
    formData.append('nameFourniture', f.value.nameFourniture);
    formData.append('description', f.value.description);
    formData.append('region', this.selectedRegion || f.value.region);
    formData.append('trandate',trandate.toISOString());
    formData.append('arrivaldate', arrivalDate.toISOString());
    formData.append('categoryId', this.selectedCategoryId.toString());
    formData.append('userId', this.id);
    this.selectedSupplyTypeIds.forEach(id => {
      formData.append('supplyTypeIds', id.toString());
    });
    formData.append('image', this.image);

    this.offreService.createRequestOffer(formData).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Request Offer successfully created!'
        })
      },
      error: err => {
        console.error('Submission Error:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to submit the form. Try again later.'
        });
      }
    });
  }
}
