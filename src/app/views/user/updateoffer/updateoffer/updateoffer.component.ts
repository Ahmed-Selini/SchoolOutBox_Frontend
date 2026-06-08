import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AdminServiceService } from 'src/app/_services/AdminService/admin-service.service';
import { CategoryService } from 'src/app/_services/CategoryService/category.service';
import Swal from 'sweetalert2';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-updateoffer',
  templateUrl: './updateoffer.component.html',
  styleUrls: ['./updateoffer.component.css']
})
export class UpdateofferComponent implements OnInit {

  // Image data
  image: File | null = null;
  imagePreviewUrl: string | null = null;
  imageFileName: string | null = null;

  // Form data
  formModel = {
    nameFourniture: '',
    description: '',
    trandate: '',
    arrivaldate: ''
  };

  // Dropdown data
  categories: any[] = [];
  supplyTypes: any[] = [];
  filteredSupplyTypes: any[] = [];
  regionList: string[] = [
    'Tunis', 'Ariana', 'Ben Arous', 'Manouba', 'Nabeul', 'Zaghouan',
    'Bizerte', 'Beja', 'Jendouba', 'Kef', 'Siliana', 'Kairouan',
    'Kasserine', 'Sidi Bouzid', 'Sousse', 'Monastir', 'Mahdia',
    'Gabes', 'Medenine', 'Tataouine', 'Gafsa', 'Tozeur', 'Kebili'
  ];

  // Selected values
  selectedRegion = '';
  selectedCategoryId: string = "";
  selectedSupplyTypeIds: string = "";

  // Control
  id: string | null = null;
  offerId = '';
  dataIsLoaded = false;

  constructor(
    private offreService: AdminServiceService,
    private router: Router,
    private cs: CategoryService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.id = localStorage.getItem("userId");
    this.offerId = this.route.snapshot.queryParamMap.get('code') || '';

    forkJoin({
      categories: this.cs.GetAllCategory(),
      supplyTypes: this.cs.GetAllTypeSupply()
    }).subscribe({
      next: ({ categories, supplyTypes }) => {
        this.categories = categories;
        this.supplyTypes = supplyTypes;
        this.loadOfferData();
      },
      error: err => console.error('Error loading initial data:', err)
    });
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toISOString().split('T')[0]; // YYYY-MM-DD
  }

  loadOfferData(): void {
    this.offreService.getOneRequestOffer(this.offerId).subscribe({
      next: data => {
        this.formModel = {
          nameFourniture: data.nameFourniture || '',
          description: data.description || '',
          trandate: this.formatDate(data.trandate),
          arrivaldate: this.formatDate(data.arrivaldate)
        };

        this.selectedRegion = data.region || '';
        this.selectedCategoryId = data.categoryId || '';
        this.selectedSupplyTypeIds = Array.isArray(data.supplyTypeIds)
          ? data.supplyTypeIds.join(',')
          : '';

        this.imagePreviewUrl = data.imageUrl || null;
        if (this.imagePreviewUrl) {
          const parts = this.imagePreviewUrl.split('/');
          this.imageFileName = parts[parts.length - 1];
        }

        this.filteredSupplyTypes = this.supplyTypes.filter(
          s => s.categoryId === this.selectedCategoryId
        );

        this.dataIsLoaded = true;
      },
      error: err => console.error('Error loading offer:', err)
    });
  }

  onCategoryChange(): void {
    if (this.selectedCategoryId) {
      this.filteredSupplyTypes = this.supplyTypes.filter(
        s => s.categoryId === this.selectedCategoryId
      );
      this.selectedSupplyTypeIds = ''; // reset selection
    }
  }

  onSupplyTypeToggle(event: Event): void {
    const input = event.target as HTMLInputElement;
    const id = input.value;

    let ids = this.selectedSupplyTypeIds ? this.selectedSupplyTypeIds.split(',') : [];

    if (input.checked) {
      if (!ids.includes(id)) {
        ids.push(id);
      }
    } else {
      ids = ids.filter(i => i !== id);
    }

    this.selectedSupplyTypeIds = ids.join(',');
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      const file = input.files[0];
      this.image = file;
      this.imageFileName = file.name;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreviewUrl = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  buildFormData(): FormData {
    const trandate = new Date();
    const arrivalDate = new Date(trandate);
    arrivalDate.setDate(arrivalDate.getDate() + 3);


    const formData = new FormData();
    formData.append('nameFourniture', this.formModel.nameFourniture.trim());
    formData.append('description', this.formModel.description.trim());
    formData.append('region', this.selectedRegion.trim());
    formData.append('trandate', trandate.toISOString());
    formData.append('arrivaldate', arrivalDate.toISOString());
    formData.append('categoryId', this.selectedCategoryId);

    if (this.selectedSupplyTypeIds) {
      this.selectedSupplyTypeIds.split(',').forEach(id => {
        formData.append('supplyTypeIds', id);
      });
    }

    if (this.image) {
      formData.append('image', this.image);
    }

    return formData;
  }

  add(f: NgForm): void {
    if (
      f.invalid ||
      !this.selectedCategoryId ||
      !this.selectedSupplyTypeIds
    ) {
      Swal.fire({
        icon: 'warning',
        title: 'Incomplete Form',
        text: 'Please complete all required fields, select a category, and at least one supply type.'
      });
      return;
    }

    const formData = this.buildFormData();

    this.offreService.updateRequestOffer(this.offerId, formData).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Offer Updated',
          text: 'The fourniture has been successfully updated.'
        }).then(() => {
          this.router.navigate(['/my-offer']);
        });
      },
      error: err => {
        console.error('Update Error:', err);
        Swal.fire({
          icon: 'error',
          title: 'Update Failed',
          text: err?.error?.message || 'Something went wrong while updating the form.'
        });
      }
    });
  }

}
