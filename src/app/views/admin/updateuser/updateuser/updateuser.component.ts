import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/_services/UserServices/user.service';

@Component({
  selector: 'app-updateuser',
  templateUrl: './updateuser.component.html',
  styleUrls: ['./updateuser.component.css']
})
export class UpdateuserComponent implements OnInit {

  userId: any;
  user: any;
  role: any;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit() {
    this.userId = this.route.snapshot.queryParamMap.get('code'); 

    this.userService.getUserById(this.userId).subscribe({
      next:(value:any)=> {

        this.user = value.user;
        this.role = value.role;
        
      },error:(err)=> {
        console.log(err)
      },
    })
  }




  updateUser() {
    this.userService.updateUser(this.userId, this.user).subscribe({
      next: res => {
        alert('User updated successfully!');
        this.router.navigate(['/admin/gestionusers']);
      },
      error: err => {
        console.error(err);
        alert('Error updating user');
      }
    });
  }


}
