import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "./pages/ProductList";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import ProductDetail from "./pages/ProductDetail";
import Product3D from "./pages/Product3D";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductList />} />
         <Route path="/add" element={<AddProduct />} />
         <Route path="/edit/:id" element={<EditProduct />} />
         <Route path="/product/:id" element={<ProductDetail />} />
         <Route path="/3d" element={<Product3D />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;