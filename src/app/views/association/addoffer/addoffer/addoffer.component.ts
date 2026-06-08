import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminServiceService } from 'src/app/_services/AdminService/admin-service.service';
import { CategoryService } from 'src/app/_services/CategoryService/category.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-addoffer',
  templateUrl: './addoffer.component.html',
  styleUrls: ['./addoffer.component.css']
})
export class AddofferComponent implements OnInit {

  image: File | null = null;



  selectedRegion: string = '';
  categories: any[] = [];
  supplyTypes: any[] = [];
  filteredSupplyTypes: any[] = [];
  id: any;

  selectedCategoryId: string = '';

  selectedSupplyTypeIds: any[] = [];

  constructor(
    private offreService: AdminServiceService,
    private router: Router,
    private cs: CategoryService
  ) { }

  ngOnInit(): void {
    this.fetchCategories();
    this.fetchSupplyTypes();
    this.id = localStorage.getItem("userId")
  }

  // Get categories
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

  // Get supply types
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
    if (this.selectedCategoryId != null) {
      this.filteredSupplyTypes = this.supplyTypes.filter(
        s => s.categoryId === this.selectedCategoryId  // Garder en string
      );
      this.selectedSupplyTypeIds = [];
      console.log('Selected Category:', this.selectedCategoryId);
      console.log('Filtered Supply Types:', this.filteredSupplyTypes);
    }
  }

  onSupplyTypeToggle(event: any): void {
    const id = event.target.value; // Garder en string
    if (event.target.checked) {
      if (!this.selectedSupplyTypeIds.includes(id)) {
        this.selectedSupplyTypeIds.push(id);
      }
    } else {
      this.selectedSupplyTypeIds = this.selectedSupplyTypeIds.filter(i => i !== id);
    }
  }


  // File selection
  onFileSelected(event: any): void {
    this.image = event.target.files[0] || null;
    console.log(this.image);
  }

  // Submit form
  add(f: NgForm): void {
    console.log(f.value.region);
    console.log('Form Valid:', f.valid);
    console.log('Image:', this.image);
    console.log('Selected Category ID:', this.selectedCategoryId);
    console.log('Selected Supply Types:', this.selectedSupplyTypeIds);

    if (f.invalid || !this.image || !this.selectedCategoryId || this.selectedSupplyTypeIds.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Incomplete Form',
        text: 'Please complete all required fields, select a category, at least one supply type, and upload an image.'
      });
      return;
    }

    const formData = new FormData();
    formData.append('nameFourniture', f.value.nameFourniture);
    formData.append('description', f.value.description);
    formData.append('region', this.selectedRegion || f.value.region);
    formData.append('trandate', f.value.trandate);
    formData.append('arrivaldate', f.value.arrivaldate);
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
          title: 'Offer Added',
          text: 'The fourniture has been successfully added.'
        }).then(() => {
          this.router.navigate(['/admin/gestionrequestsoffer']);
        });
      },
      error: err => {
        console.error('Submission Error:', err);
        Swal.fire({
          icon: 'error',
          title: 'Submission Failed',
          text: 'Something went wrong while submitting the form.'
        });
      }
    });
  }
}
