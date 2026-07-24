import {BrowserRouter, Routes, Route, Router } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import WelcomePage from "./pages/WelcomePage";
import SearchTypePage from "./pages/SearchTypePage";
import ServiceSearchPage from "./pages/ServiceSearchPage";
import ProductSearchPage from "./pages/ProductSearchPage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  return (
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<LoginPage/>} />
    <Route path="/register" element={<RegisterPage/>} />
    <Route path="/dashboard" element={<DashboardPage/>} />
    <Route path="/welcome" element={<WelcomePage/>}/>
    <Route path="/search" element={<SearchTypePage/>}/>
    <Route path="/service" element={<ServiceSearchPage/>}/>
    <Route path="/product" element={<ProductSearchPage/>}/>
    </Routes>
    </BrowserRouter>
  
  );
}

export default App;
