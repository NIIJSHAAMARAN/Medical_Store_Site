import { createBrowserRouter } from "react-router-dom";
import LoginPage from "./auth/Login";
import App from "../App";
import AddMedicine from "./pages/addMedicine";
// import ViewPost from "./pages/searchMedicine";
import EditPost from "./pages/editMedicine";
import Register from "./auth/register";
import Home from "./pages/HomePage";
import ProtectedRoute from "./ProtectedRoute";
import EditMedicine from "./pages/editMedicine";
const router = createBrowserRouter([
    {path:"/",element:<App/>},
    { path:"/home", element:<ProtectedRoute><Home /></ProtectedRoute>},
    { path: '/login', element: <LoginPage/>},
    { path : 'pages/add-medicine' , element :<ProtectedRoute> <AddMedicine/> </ProtectedRoute> },
    // { path: 'pages/medicine/:medId', element: <ViewPost/>},
    { path: '/register', element:<Register/>},
    { path: "/edit/:medId", element: <ProtectedRoute><EditMedicine /></ProtectedRoute> }

  
]);

export default router;