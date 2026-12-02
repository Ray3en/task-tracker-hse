import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { fetchProduct, type ApiProduct } from "../api/products.api";

function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ApiProduct | null>(null);

  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  async function loadProduct() {
    if (!id) return;
    const data = await fetchProduct(id);
    setProduct(data);
  }

  useEffect(() => {
    loadProduct();
  }, [id]);

  if (!product) return <p>Загрузка...</p>;
  return (
    <div>
      <button onClick={handleBack}>Назад</button>
      <h1>{product.title}</h1>
    </div>
  );
}

export default ProductDetailPage;
