import { Component, Input } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { CartService, CartItem } from 'src/app/services/cart.service';
import { MenuItem } from 'src/app/models/menu-item.model';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './cart-drawer.component.html',
  styleUrls: ['./cart-drawer.component.scss'],
})
export class CartDrawerComponent {
  @Input() isOpen = false;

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
    return this.cartService.total();
  }

  // 🏷️ Simple discount rule
  discount() {
    const subtotal = this.total();
    return subtotal >= 50 ? 5 : 0;
  }

  // ✅ Final total with discount
  finalTotal() {
    return (this.total() - this.discount()).toFixed(2);
  }

  // ❌ Close drawer
  closeCart() {
    this.isOpen = false;
  }

  // Expose cart items for template
  get items(): CartItem[] {
    return this.cartService.getItems();
  }
}
