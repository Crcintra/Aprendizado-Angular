import { Component, signal } from '@angular/core';
import { Product } from '../product';
import { ProductCard } from '../product-card/product-card';
import { MatIcon } from '@angular/material/icon';
import { NgTemplateOutlet } from '@angular/common';
// import { NgTemplateOutlet } from "../../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-products-grid',
  imports: [ProductCard, MatIcon],
  templateUrl: './products-grid.html',
  styleUrl: './products-grid.scss',
})
export class ProductsGrid {

  protected readonly products = signal<Product[]>([
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
      price: 199.99,
      originalPrice: 249.99,
    },
    {
      id: 2,
      name: 'Smart Fitness Watch',
      description: 'Track your fitness goals advanced smartwatch featuring heart rate monitoring.',
      price: 299.99,
    },
    {
      id: 3,
      name: 'Portable Bluetooth Speaker',
      description: 'Compact speaker with powerful bass and 12-hour battery life.',
      price: 79.99,
    },

  ]);
}
