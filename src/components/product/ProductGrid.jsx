import { ProductCard } from './ProductCard'
import { Reveal } from '../ui/Reveal'

export function ProductGrid({ products = [] }) {
  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <Reveal key={product.id} delay={Math.min(index, 5) * 70} className="product-grid__item">
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  )
}
