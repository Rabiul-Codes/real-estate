import { createBrowserRouter } from "react-router-dom";
import Root from "../LayOut/Root";
import Home from "../LayOut/Home";
import Property from "../pages/Property";
import Services from "../pages/Services";
import Clint from "../pages/Clint";
import About from "../pages/About";

const  router = createBrowserRouter([
    {
        path:'/',
        element:<Root></Root>,
        children:([
            {
                path:'/',
                element:<Home></Home>
            },
            {
                path:'/property',
                element:<Property></Property>

            },
            {
                path:'/service',
                element:<Services></Services>
            },
            {
                path:'/clint',
                element:<Clint></Clint>
            },
            {
                path:'/about',
                element:<About></About>
            }

        ])
        
    }
])
export default router;