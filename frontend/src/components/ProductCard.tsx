
import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart
}: ProductCardProps) {
  return (
    <div className="product-card">
      <h2>{product.product_name}</h2>

      <p className="price">
        ${Number(product.price).toFixed(2)}
      </p>

      <p>
        {product.is_available ? 'Available' : 'Sold Out'}
      </p>

      <button
        disabled={!product.is_available}
        onClick={() => onAddToCart(product)}
      >
        {product.is_available ? 'Add to Cart' : 'Sold Out'}
      </button>
    </div>
  );
}
