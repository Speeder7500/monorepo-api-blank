import { formatPrice } from "@monorepo/shared/price";
import type { Product } from "@monorepo/shared/product";
import { useEffect, useState } from "react";

export function App() {
  // The same Product type as the API: if the API changes it, this file stops compiling.
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then((response) => response.json())
      .then((data: Product[]) => setProducts(data));
  }, []);

  return (
    <main>
      <h1>Catalogue</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} : {formatPrice(product.priceCents)}
          </li>
        ))}
      </ul>
    </main>
  );
}