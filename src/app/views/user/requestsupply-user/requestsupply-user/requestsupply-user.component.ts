import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { CategoryService } from 'src/app/_services/CategoryService/category.service';
import { SuppliceService } from 'src/app/_services/SuppliceService/supplice.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-requestsupply-user',
  templateUrl: './requestsupply-user.component.html',
  styleUrls: ['./requestsupply-user.component.css']
})
export class RequestsupplyUserComponent implements OnInit {

  selectedRegion: string = '';
  categories: any[] = [];
  supplyTypes: any[] = [];
  filteredSupplyTypes: any[] = [];
  id: any;

  selectedCategoryId: string = '';
  selectedSupplyTypeIds: string[] = [];

  constructor(
    private offreService: SuppliceService,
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

  // Submit form
  add(f: NgForm): void {
    console.log(f.value.region);
    console.log('Form Valid:', f.valid);
    console.log('Selected Category ID:', this.selectedCategoryId);
    console.log('Selected Supply Types:', this.selectedSupplyTypeIds);

    if (f.invalid || !this.selectedCategoryId || this.selectedSupplyTypeIds.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Incomplete Form',
        text: 'Please complete all required fields, select a category, at least one supply type, and upload an image.'
      });
      return;
    }

    const trandate = new Date();
    const arrivalDate = new Date(trandate);
    arrivalDate.setDate(arrivalDate.getDate() + 3);

    const requestData = {
      nameFourniture: f.value.nameFourniture,
      description: f.value.description,
      region: this.selectedRegion || f.value.region,
      trandate: trandate.toISOString(),
      arrivaldate: arrivalDate.toISOString(),
      categoryId: this.selectedCategoryId,
      userId: this.id,
      supplyTypeIds: this.selectedSupplyTypeIds
    };

    this.offreService.createRequestSupplice(requestData).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Offer Added',
          text: 'The fourniture has been successfully added.'
        })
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
