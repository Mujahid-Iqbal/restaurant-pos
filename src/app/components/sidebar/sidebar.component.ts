import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
  currentTab = 'fuel';
  isSidebarClosed = false;

  constructor(private router: Router) {}

  setTab(tab: string) {
      this.currentTab = tab;
      this.router.navigate(['/menu'], { queryParams: { category: tab } });
    }

    toggleSidebar() {
      this.isSidebarClosed = !this.isSidebarClosed;
    }
}
