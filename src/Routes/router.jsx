import { createBrowserRouter } from "react-router";
import HomeLayouts from "../layouts/HomeLayouts";
import Home from "../Components/Home/Home";
import ProductPage from "../Components/Page/ProductCard/ProductFilters/ProductPage";
import Login from "../Components/Shared/Login/Login";
import Register from "../Components/Shared/Register/Register";
import DashboardLayout from "../Components/Dashboard/DashboardLayout/DashboardLayout";
import AddProduct from "../Components/Dashboard/AddPRoduct/AddPRoduct";
import UserProducts from "../Components/Dashboard/UserProducts/UserProducts";
import CreateProduct from "../Components/Dashboard/CreateProduct/CreateProduct";
import PrivateRoutes from "./PrivateRoutes";
import AllUser from "../Components/Dashboard/AllUser/AllUser";
import AdminRoute from "./AdminRoute";
import DashboardHome from "../Components/Dashboard/DashboardHome/DashboardHome";
import AdminProduct from "../Components/Dashboard/AdminProduct/AdminProduct";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayouts />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: 'login',
        element: <Login />
      },
      {
        path: 'register',
        element: <Register />
      },
      {
        path: 'products',
        element: <ProductPage />
      },
    ]
  },


  {
    path: 'dashboard',
    element: <PrivateRoutes><DashboardLayout /></PrivateRoutes>,
    children: [
      {
        path: 'dashboard',
        element: <div>dashboardHome</div>
      },
      {
        path: 'addProduct',
        element: <PrivateRoutes><AddProduct /></PrivateRoutes>
      },
      {
        path: 'userProduct',
        element: <PrivateRoutes><UserProducts /></PrivateRoutes>
      },
      {
        path: 'createProduct',
        element: <PrivateRoutes><CreateProduct /></PrivateRoutes>
      },
      {
        path: 'AllUser',
        element: <AdminRoute>
          <PrivateRoutes><AllUser /></PrivateRoutes>
        </AdminRoute>
      },
      {
        path: 'DashboardHome',
        element: <AdminRoute>
          <PrivateRoutes><DashboardHome /></PrivateRoutes>
        </AdminRoute>
      },
      {
        path: 'AdminProduct',
        element: <AdminRoute>
          <PrivateRoutes><AdminProduct /></PrivateRoutes>
        </AdminRoute>
      }
    ]
  }
]);