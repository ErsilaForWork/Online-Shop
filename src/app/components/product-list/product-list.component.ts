import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { Router } from '@angular/router'
import { ProductService } from '../../services/product.service'
import { Product } from '../../models/product.model'

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  products: Product[] = []
  stars = [0, 1, 2, 3, 4]

  constructor(private productService: ProductService, private router: Router) {
    this.products = this.productService.getProducts()
  }

  getFilledStars(rating: number): number {
    return Math.round(rating)
  }

  goToDetails(id: number): void {
    this.router.navigate(['/products', id])
  }

  shareWhatsApp(event: MouseEvent, product: Product): void {
    event.stopPropagation()
    const text = `Check out this product: ${product.link}`
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  shareTelegram(event: MouseEvent, product: Product): void {
    event.stopPropagation()
    const url = `https://t.me/share/url?url=${encodeURIComponent(product.link)}&text=${encodeURIComponent(product.name)}`
    window.open(url, '_blank')
  }
}
