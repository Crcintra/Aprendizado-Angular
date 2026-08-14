import { Header } from './header/header';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductsGrid } from './products/products-grid/products-grid';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, ProductsGrid],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('modern-angular');
}
