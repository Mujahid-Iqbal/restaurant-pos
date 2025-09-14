import { Component, ViewEncapsulation } from '@angular/core';
import { IonApp } from '@ionic/angular/standalone';
import { SidebarComponent } from "./components/sidebar/sidebar.component";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, SidebarComponent, RouterOutlet],
})
export class AppComponent {
  constructor() {}
}
