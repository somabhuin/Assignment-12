
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Assignment12 from "./pages/Assignment12";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import OrderHistory from "./pages/OrderHistory";
import ProtectedRoute from "./components/ProtectedRoute";

import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Assignment12 />} />
          <Route path="/product/:productId" element={<ProductDetails />} />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/order-confirmation"
            element={
              <ProtectedRoute>
                <OrderConfirmation />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <OrderHistory />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;

