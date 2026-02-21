import { Route, Routes } from "react-router-dom";
import Product from "../pages/Products/Product";
import About from "../pages/about";
import Home from "../pages/Home";
import MainLayout from "../Layouts/MainLayout";

const AppRoutes = () => {
  return (
    <Routes>
      {/* <Route index element={<Home />}></Route>
      <Route path="about" element={<About />} /> */}

      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="products" element={<Product />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;