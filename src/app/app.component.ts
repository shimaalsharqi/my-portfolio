import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'my-portfolio';
}

// - What is the purpose of the src / app / folder ?
//   The src / app / folder contains all the application components such as pages, header, footer, and all UI parts.
// - What does app.component.ts contain ?
//   app.component.ts contains the logic of the main component, including variables and functions used in the UI.
// - What is the role of app.module.ts ?
//   app.module.ts is the main module that connects all components and modules together and defines the application.
// - Where would you add global CSS styles ?
//   Global CSS styles are added in:
// src / styles.css
//   - What does angular.json control ?
//     angular.json controls project settings such as build configuration, serving the app, and adding styles or libraries like Bootstrap.