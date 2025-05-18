import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from 'src/app/_services/CategoryService/category.service';
import Swal from 'sweetalert2';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-gestion-typesuplice',
  templateUrl: './gestion-typesuplice.component.html',
  styleUrls: ['./gestion-typesuplice.component.css']
})
export class GestionTypesupliceComponent implements OnInit {

  typeSupply: any = {
    typeName: '',
    categoryId: null
  };

  typeSupplyList: any[] = [];
  categories: any[] = [];

  @ViewChild('typeSupplyForm') typeSupplyForm!: NgForm;

  constructor(
    private cs: CategoryService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.loadCategories(() => {
      this.loadTypeSupplies();
    });
  }

  // 🔁 Charger les catégories (pour select)
  loadCategories(callback?: () => void): void {
    this.cs.GetAllCategory().subscribe({
      next: (data) => {
        this.categories = data.map((c: any) => ({
          categoryId: c.categoryId,
          categoryName: c.categoryName
        }));
        console.log('Categories:', this.categories);
        if (callback) callback();
      },
      error: (err) => {
        console.error('Erreur lors du chargement des catégories :', err);
      }
    });
  }


  // 🔁 Charger tous les TypeSupplies
  loadTypeSupplies(): void {
    this.cs.GetAllTypeSupply().subscribe({
      next: (data) => {

        this.typeSupplyList = data;

      },
      error: (err) => {
        console.error('Erreur lors du chargement des TypeSupply :', err);
      }
    });
  }


  // ✅ Ajouter TypeSupply après vérification
  submitTypeSupply(): void {
    this.cs.GetAllTypeSupply().subscribe({
      next: (types) => {
        const exists = types.some(
          (t: any) =>
            t.typeName.trim().toLowerCase() === this.typeSupply.typeName.trim().toLowerCase()


        );
        console.log('🧾 TypeSupply à envoyer:', this.typeSupply);
        if (exists) {
          Swal.fire('Warning', 'This TypeSupply already exists!', 'warning');
        } else {
          this.cs.CreateTypeSupply(this.typeSupply).subscribe({
            next: () => {
              Swal.fire('Success', 'TypeSupply added successfully!', 'success').then(() => {
                this.typeSupply = { typeName: '', categoryId: null };

                this.typeSupplyForm.resetForm();
                this.loadTypeSupplies();
              });
            },
            error: (err) => {
              console.error(err);
              Swal.fire('Error', 'Failed to add TypeSupply', 'error');
            }
          });
        }
      },
      error: (err) => {
        console.error(err);
        Swal.fire('Error', 'Unable to check existing TypeSupplies', 'error');
      }
    });
  }

  // ✅ Supprimer un TypeSupply
  deleteTypeSupply(id: string): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This will delete the TypeSupply permanently.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.cs.DeleteTypeSupply(id).subscribe({
          next: () => {
            Swal.fire('Deleted!', 'The TypeSupply has been deleted.', 'success').then(() => {
              this.loadTypeSupplies();
            });
          },
          error: (err) => {
            console.error('Error deleting TypeSupply:', err);
            Swal.fire('Error', 'Deletion failed.', 'error');
          }
        });
      }
    });
  }

  editTypeSupply(item: any): void {
    this.typeSupply = {
      id: item.typeId,
      typeName: item.typeName,
      categoryId: item.categoryRequest?.categoryId || null
    };
  }


  updateTypeSupply(): void {
    this.cs.updateTypeSupply(this.typeSupply.id, this.typeSupply).subscribe({
      next: () => {
        Swal.fire('Success', 'TypeSupply updated successfully!', 'success').then(() => {
          this.loadTypeSupplies();
        });
      },
      error: (err) => {
        console.error(err);
        Swal.fire('Error', 'Failed to update TypeSupply', 'error');
      }
    });
  }

}

