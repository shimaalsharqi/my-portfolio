import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
isLoggedIn:boolean=false
 userName: string = 'Shima';

  toggleLogin() {
    this.isLoggedIn = !this.isLoggedIn;
  }
  skills: string[]=["Angular",
"TypeScript", "HTML", "CSS"]
userRole = 'admin';
}
