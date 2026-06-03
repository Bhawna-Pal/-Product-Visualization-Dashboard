import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch products
  useEffect(() => {
    API.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      alert("Product deleted ✅");

      // remove deleted product from UI instantly
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.log(err);
      alert("Delete failed ❌");
    }
  };
  
  const filteredProducts = products.filter((p) =>
  p.name.toLowerCase().includes(search.toLowerCase())
);

 return (
  <div style={{ padding: "20px" }}>

  {/* HEADER */}
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
      flexWrap: "wrap",
      gap: "10px"
    }}
  >
    <h1 style={{ margin: 0 }}>Product List</h1>

    {/* SEARCH */}
    <input
      placeholder="Search product..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "10px",
        width: "220px",
        border: "1px solid #ccc",
        borderRadius: "6px"
      }}
    />

    {/* ADD BUTTON */}
    <Link to="/add">
      <button
        style={{
          padding: "10px 15px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        + Add Product
      </button>
    </Link>
  </div>

    <hr />

    <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
      {filteredProducts.map((product) => (
        <div
          key={product._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            width: "220px",
            borderRadius: "10px",
          }}
        >
          <Link to={`/product/${product._id}`}>
            <h3>{product.name}</h3>
          </Link>

          <p>{product.category}</p>
          <p>₹{product.price}</p>

          <Link to={`/edit/${product._id}`}>
            <button>Edit</button>
          </Link>

          <button
            onClick={() => handleDelete(product._id)}
            style={{
              marginLeft: "10px",
              background: "red",
              color: "white",
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  </div>
);
}
export default ProductList;