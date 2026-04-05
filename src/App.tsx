import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import Home from "./routes/Home";
import HomeBody from "./routes/Home/HomeBody";
import About from "./routes/Home/About";
import Products from "./routes/Home/Products";
import Computers from "./routes/Home/Products/Computers";
import Electronics from "./routes/Home/Products/Electronics";
import Books from "./routes/Home/Products/Books";
import NotFound from "./routes/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<Navigate to="/home" replace />} />
          <Route path="home" element={<HomeBody />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Outlet />}>
            <Route index element={<Navigate to="computers" replace />} />
            <Route element={<Products />}>
              <Route path="computers" element={<Computers />} />
              <Route path="electronics" element={<Electronics />} />
              <Route path="books" element={<Books />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
