import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    API.get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Detail</h1>

      <h2>{product.name}</h2>
      <p>Category: {product.category}</p>
      <p>Price: ₹{product.price}</p>
      <Link to="/3d">
    <button style={{ marginTop: "10px" }}>
      View 3D Model
    </button>
  </Link>
    </div>
  );
}

export default ProductDetail;