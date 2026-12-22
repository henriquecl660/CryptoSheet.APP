import { createBrowserRouter } from "react-router-dom";
import { Login } from "./pages/login";
import { Register } from "./pages/register";
import { SheetData } from "./pages/sheetData";
import { InsertSheet } from "./pages/sheetData/InsertSheet";
import { ChangePassword } from "./pages/changePassword";
import { Private } from "./routes/private"
import { Layout } from "./components/layout";

const router = createBrowserRouter([
  {
    element: <Layout/>,
    children: [
      {
        path: "/sheetData",
        element: <Private><SheetData/></Private>
      },   
      {
        path: "/insertSheet",
        element: <Private><InsertSheet/></Private>
      },  
      {
        path: "/changePassword",
        element: <Private><ChangePassword/></Private>
      },
      {
        path: "/",
        element: <Login/>
      },
      {
        path: "/register",
        element: <Register/>  
      }    
    ],
  },
])

export { router }