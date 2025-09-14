import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MenuItem } from 'src/app/models/menu-item.model';
import { CartService } from 'src/app/services/cart.service';
import { FormsModule } from '@angular/forms';
import { CartDrawerComponent } from "src/app/components/cart-drawer/cart-drawer.component";

type CategoryType = 'fuel' | 'food' | 'drink';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule, FormsModule, CartDrawerComponent],
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
})
export class MenuPage {
  searchQuery: string = '';
  selectedCategory: CategoryType = 'fuel';
  isCartOpen = false;

  get timelineSegments() {
    // Example: proportional segments by price
    const total = this.menuItems.reduce((sum, i) => sum + i.price, 0);
    return this.menuItems.map(item => ({
      color: item.color,
      share: (item.price / total).toFixed(2) // flex grow
    }));
  }

  menuItems: MenuItem[] = [
    // fuel
    { id: 1, name: 'Gasoline AI-95', code: '95', price: 1.89, color: '#7efcb2', category: 'fuel', date: '2025-09-14', time: '09:15' },
    { id: 2, name: 'Diesel fuel', code: 'DF', price: 1.24, color: '#f9d38a', category: 'fuel', date: '2025-09-14', time: '10:45' },
    { id: 3, name: 'Gasoline AI-92', code: '92', price: 1.56, color: '#9cc6fc', category: 'fuel', date: '2025-09-14', time: '12:10' },
    { id: 4, name: 'Gasoline AI-98', code: '98', price: 1.89, color: '#7efcb2', category: 'fuel', date: '2025-09-13', time: '16:20' },
    { id: 5, name: 'Liquefied gas', code: 'LG', price: 1.50, color: '#f9d38a', category: 'fuel', date: '2025-09-13', time: '18:00' },
    { id: 6, name: 'Compressed gas', code: 'CG', price: 1.80, color: '#9cc6fc', category: 'fuel', date: '2025-09-12', time: '11:30' },

    // food
    { id: 7, name: 'Carrot snack', code: 'CR', price: 4.25, color: '#7efcb2', category: 'food', date: '2025-09-14', time: '13:00' },
    { id: 9, name: 'Sandwich', code: 'SW', price: 5.25, color: '#f9d38a', category: 'food', date: '2025-09-13', time: '09:40' },
    { id: 10, name: 'Burger', code: 'BG', price: 6.99, color: '#9cc6fc', category: 'food', date: '2025-09-12', time: '15:10' },

    // drinks
    { id: 8, name: 'Cappuccino', code: 'CP', price: 6.40, color: '#7efcb2', category: 'drink', date: '2025-09-14', time: '08:15' },
    { id: 11, name: 'Espresso', code: 'ES', price: 3.20, color: '#f9d38a', category: 'drink', date: '2025-09-13', time: '17:45' },
    { id: 12, name: 'Orange Juice', code: 'OJ', price: 4.00, color: '#9cc6fc', category: 'drink', date: '2025-09-12', time: '10:05' },
  ];



  constructor(private cartService: CartService, private route: ActivatedRoute) {
    this.route.queryParams.subscribe(params => {
      if (params['category'] && this.isCategory(params['category'])) {
        this.selectedCategory = params['category'];
      }
    });
  }

  addToCart(item: MenuItem) {
    this.cartService.addToCart(item);
  }

  toggleCart() {
    this.isCartOpen = !this.isCartOpen;
  }

  /** Type guard to ensure value is a valid category */
  isCategory(value: any): value is CategoryType {
    return ['fuel', 'food', 'drink'].includes(value);
  }

  selectCategory(event: CustomEvent) {
    const value = event.detail.value;
    if (this.isCategory(value)) {
      this.selectedCategory = value;
    }
  }

  get filteredItems(): MenuItem[] {
    const query = this.searchQuery.trim().toLowerCase();
    return this.menuItems.filter(item =>
      item.category === this.selectedCategory &&
      (item.name.toLowerCase().includes(query) ||
      item.code.toLowerCase().includes(query))
    );
  }
}
