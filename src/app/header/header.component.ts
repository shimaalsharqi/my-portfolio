import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
studentName:String = 'Shima';
profileImage:string="assets/images.png"
isDisabled: boolean = true;
message = '';

  onButtonClick() {
    this.message = 'Button was clicked!';
  }
}

