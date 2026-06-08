import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CategoryService } from 'src/app/_services/CategoryService/category.service';
import Swal from 'sweetalert2';
import { forkJoin } from 'rxjs';
import { SuppliceService } from 'src/app/_services/SuppliceService/supplice.service';

@Component({
  selector: 'app-updatesupplice',
  templateUrl: './updatesupplice.component.html',
  styleUrls: ['./updatesupplice.component.css']
})
export class UpdatesuppliceComponent implements OnInit {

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
  selectedCategoryId: string = '';
  selectedSupplyTypeIds: string[] = [];

  // Control
  id: string | null = null;
  offerId = '';
  dataIsLoaded = false;

  constructor(
    private suppliceService: SuppliceService,
    private router: Router,
    private cs: CategoryService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.id = localStorage.getItem('userId');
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
    this.suppliceService.getOneRequestSupplice(this.offerId).subscribe({
      next: data => {
        this.formModel = {
          nameFourniture: data.nameFourniture || '',
          description: data.description || '',
          trandate: this.formatDate(data.trandate),
          arrivaldate: this.formatDate(data.arrivaldate)
        };

        this.selectedRegion = data.region || '';
        this.selectedCategoryId = data.categoryId || '';
        this.selectedSupplyTypeIds = Array.isArray(data.supplyTypeIds) ? data.supplyTypeIds : [];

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
      this.selectedSupplyTypeIds = []; // reset selection
    }
  }

  onSupplyTypeToggle(event: Event): void {
    const input = event.target as HTMLInputElement;
    const id = input.value;

    if (input.checked) {
      if (!this.selectedSupplyTypeIds.includes(id)) {
        this.selectedSupplyTypeIds.push(id);
      }
    } else {
      this.selectedSupplyTypeIds = this.selectedSupplyTypeIds.filter(i => i !== id);
    }
  }

  add(f: NgForm): void {
    if (
      f.invalid ||
      !this.selectedCategoryId ||
      this.selectedSupplyTypeIds.length === 0
    ) {
      Swal.fire({
        icon: 'warning',
        title: 'Incomplete Form',
        text: 'Please complete all required fields, select a category, and at least one supply type.'
      });
      return;
    }

    const payload = {
      nameFourniture: this.formModel.nameFourniture.trim(),
      description: this.formModel.description.trim(),
      region: this.selectedRegion.trim(),
      trandate: this.formModel.trandate,
      arrivaldate: this.formModel.arrivaldate,
      categoryId: this.selectedCategoryId,
      supplyTypeIds: this.selectedSupplyTypeIds
    };

    this.suppliceService.updateRequestSupplice(this.offerId, payload).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Supplice Updated',
          text: 'The fourniture has been successfully updated.'
        }).then(() => {
          this.router.navigate(['/admin/gestionrequestssuplice']);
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
