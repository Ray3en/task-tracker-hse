import { useEffect, useState } from "react";
import { Link } from "react-router";
import { fetchProducts, type ApiProduct } from "../api/products.api";


function ProductsPage() {
  const [products, setProducts] = useState<ApiProduct[]>([]);

  async function loadProduct() {
    const data = await fetchProducts();
    setProducts(data);
  }

  useEffect(() => {
    loadProduct();
  }, []);

  return (
    <div>
      <ul style={{display: 'flex', flexDirection: 'column'}}>
        {products.map((product) => (
          <Link to={`/product/${product.id}`}>
            <div>
                <li>{product.title}</li>
                <img width={140} height={140} src={product.thumbnail}/>
            </div>
          </Link>
        ))}
      </ul>
    </div>
  );
}

export default ProductsPage;
