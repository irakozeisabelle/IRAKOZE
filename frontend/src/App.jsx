import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Product from "./pages/product";
import Customer from "./pages/Customer";
import Sale from "./pages/sale";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Product />} />
          <Route path="/customers" element={<Customer />} />
          <Route path="/sales" element={<Sale />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
