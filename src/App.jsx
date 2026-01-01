import React from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/Navbar/NavBar";
import Home from "./pages/Home";
import Footer from "./components/Footer/Footer";
import { CategoryProvider } from "./context/CategoryContext";
import KeepAlive from "./components/KeepAlive";
// import AdminHome from "./admin/Pages/AdminHome";
import { ProductProvider } from "./context/ProductContext";
const App = () => {
  return (
     <ProductProvider>
       <CategoryProvider>
          <KeepAlive />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Footer />
       </CategoryProvider>
    </ProductProvider>
  );
};

export default App;


// import { Routes, Route, useLocation } from "react-router-dom";
// import Navbar from "./components/Navbar/NavBar";
// import Footer from "./components/Footer/Footer";
// import Home from "./pages/Home";

// import AdminLogin from './admin/pages/AdminLogin';
// import AdminHome from "./admin/pages/AdminHome";
// import AddProducts from "./admin/pages/AddProducts";
// import AddCategory from "./admin/pages/AddCategories";
// import AdminLayout from "./admin/layout/AdminLayout";
// import AdminProtectedRoute from './admin/routes/AdminProtectedRoutes';

// const App = () => {
//   const location = useLocation();
//   const isAdminRoute = location.pathname.startsWith("/admin");

//   return (
//     <>
//       {!isAdminRoute && <Navbar />}

//       <Routes>
//         {/* USER */}
//         <Route path="/" element={<Home />} />

//         {/* ADMIN LOGIN */}
//         <Route path="/admin/login" element={<AdminLogin />} />

//         {/* ADMIN PROTECTED */}
//         <Route
//           path="/admin"
//           element={
//             <AdminProtectedRoute>
//               <AdminLayout />
//             </AdminProtectedRoute>
//           }
//         >
//           <Route index element={<AdminHome />} />
//           <Route path="products" element={<AddProducts />} />
//           <Route path="category" element={<AddCategory />} />
//         </Route>
//       </Routes>

//       {!isAdminRoute && <Footer />}
//     </>
//   );
// };

// export default App;
