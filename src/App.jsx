import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import AboutUs from "./pages/AboutUs";
import "./index.css";
import ScrollToTop from "./components/common/ScrollToTop";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop/>
      <Routes>
        {/* All routes inside this parent Route will use the MainLayout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/services" element={<Services />} /> 
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;