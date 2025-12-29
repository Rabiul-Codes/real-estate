import { createBrowserRouter } from "react-router-dom";
import Root from "../LayOut/Root";
import Home from "../LayOut/Home";

const  router = createBrowserRouter([
    {
        path:'/',
        element:<Root></Root>,
        children:([
            {
                path:'/',
                element:<Home></Home>
            }
        ])
        
    }
])
export default router;