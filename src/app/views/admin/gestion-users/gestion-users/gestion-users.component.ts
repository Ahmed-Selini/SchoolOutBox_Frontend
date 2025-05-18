import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { UserService } from 'src/app/_services/UserServices/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-gestion-users',
  templateUrl: './gestion-users.component.html',
  styleUrls: ['./gestion-users.component.css']
})
export class GestionUsersComponent implements OnInit {

  dataArray: any;
  search: any;

  constructor(private ds: UserService, private router: Router) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.ds.GetAllUser().subscribe({
      next: (data) => {
        this.dataArray = data;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des utilisateurs :', err);
      }
    });
  }

  getImagePath(imagePath: string): string {
    return 'http://localhost:8080/api/' + imagePath.replace(/\\/g, '/');
  }

  deleteUser(id: string): void {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: 'Cette action supprimera l\'utilisateur définitivement.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.ds.DeleteUser(id).subscribe({
          next: () => {
            Swal.fire('Supprimé !', 'L\'utilisateur a été supprimé.', 'success').then(() => {
              this.loadUsers();
            });
          },
          error: (err) => {
            console.error('Erreur lors de la suppression de l\'utilisateur :', err);
            Swal.fire('Erreur', 'La suppression a échoué.', 'error');
          }
        });
      }
    });
  }

  toggleBlockUser(id: string, isActive: string): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You are about to change the status of this user account.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, continue',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.ds.toggleBlock(id).subscribe({
          next: (user) => {
            Swal.fire(
              !isActive ? 'Activated!' : 'Blocked!',
              `The user has been ${!isActive ? 'activated' : 'blocked'} successfully.`,
              'success'
            ).then(() => {
              this.loadUsers();
            });
          },
          error: (err) => {
            console.error('Error during the operation:', err);
            Swal.fire('Error', 'The operation failed.', 'error');
          }
        });
      }
    });
  }
  
  goToUpdate(id: string) {
  this.router.navigate(['/admin/gestionusers/updateuser'],{
    queryParams:{code:id}
  });
}


}
