import { Injectable } from '@angular/core';
import { MenuItem } from '../models/menu-item.model';
import { Storage } from '@ionic/storage-angular';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: CartItem[] = [];
  private storageReady = false;

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    await this.storage.create();
    this.cart = (await this.storage.get('cart')) || [];
    this.storageReady = true;
  }

  private async save() {
    if (this.storageReady) {
      await this.storage.set('cart', this.cart);
    }
  }

  getItems(): CartItem[] {
    return this.cart;
  }

  addToCart(item: MenuItem) {
    const existing = this.cart.find(c => c.item.id === item.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.cart.push({ item, quantity: 1 });
    }
    this.save();
  }

  removeFromCart(item: MenuItem) {
    this.cart = this.cart.filter(c => c.item.id !== item.id);
    this.save();
  }

  increase(item: MenuItem) {
    const existing = this.cart.find(c => c.item.id === item.id);
    if (existing) {
      existing.quantity++;
      this.save();
    }
  }

  decrease(item: MenuItem) {
    const existing = this.cart.find(c => c.item.id === item.id);
    if (existing) {
      existing.quantity--;
      if (existing.quantity <= 0) {
        this.removeFromCart(item);
      } else {
        this.save();
      }
    }
  }

  clearCart() {
    this.cart = [];
    this.save();
  }

  total() {
    return this.cart.reduce((sum, c) => sum + c.item.price * c.quantity, 0);
  }
}
