import { createBrowserRouter } from "react-router-dom";
import Layout from "./src/components/layout/Layout";
import Whoareyou from "./src/components/who-are-you/Whoareyou";
import Subtractionpolicy from "./src/components/subtraction-policy/Subtractionpolicy";
import Pizza from "./src/components/pizza/Pizza";
import Cake from "./src/components/cake/Cake";
import Pasta from "./src/components/pasta/Pasta";





const router=createBrowserRouter([
    {
        path:'/',
        element:<Layout/>,
        children:[{
            index:true,
            element:<Whoareyou/>
        },
        {
            path:'subtraction',
            element:<Subtractionpolicy/>
        },
        {
            path:'pizza',
            element:<Pizza/>
        },
        {
            path:'cake',
            element:<Cake/>
        },
        {
            path:'pasta',
            element:<Pasta/>
        }

    
    ]

    }
])

export default router;