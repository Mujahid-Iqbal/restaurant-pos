import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService, CartItem } from 'src/app/services/cart.service';
import { MenuItem } from 'src/app/models/menu-item.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
})
export class CartPage {
  constructor(public cartService: CartService) {}

  // 🟢 Increase quantity
  increase(item: MenuItem) {
    this.cartService.increase(item);
  }

  // 🟠 Decrease quantity
  decrease(item: MenuItem) {
    this.cartService.decrease(item);
  }

  // 🔴 Remove item
  remove(item: MenuItem) {
    this.cartService.removeFromCart(item);
  }

  // 💵 Subtotal
  total() {
    return this.cartService.total().toFixed(2);
  }

  // 🏷️ Discount logic (same as drawer)
  discount() {
    const subtotal = this.cartService.total();
    return subtotal >= 50 ? 5 : 0;
  }

  // ✅ Final payable
  finalTotal() {
    return (this.cartService.total() - this.discount()).toFixed(2);
  }

  // Expose cart items for template
  get items(): CartItem[] {
    return this.cartService.getItems();
  }
}
