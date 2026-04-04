import { Injectable } from '@angular/core';
import { Product } from './product';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
 public products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      price: 500,
      used: false
    },
    {
      id: 2,
      name: 'Phone',
      price: 300,
      used: true
    },
    {
      id: 3,
      name: 'Headphones',
      price: 100,
      used: false
    },
    {
      id: 4,
      name: 'Keyboard',
      price: 50,
      used: true
    }
  ];

  constructor() { }
}
