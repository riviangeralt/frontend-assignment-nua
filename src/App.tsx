import { Route, Routes } from "react-router-dom";
import { CartProvider } from "@context/CartContext";
import { Navbar } from "@organisms";
import { ProductListingPage } from "@pages/ProductListing/ProductListingPage";
import { ProductDetailPage } from "@pages/ProductDetail/ProductDetailPage";

function App() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductListingPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
      </Routes>
    </CartProvider>
  );
}

export default App;
