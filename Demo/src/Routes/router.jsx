import { createBrowserRouter } from 'react-router-dom'
import App from "../App"
import Home from "../pages/home/Home"
import Coffee from "../pages/coffee/Coffee"
import StatusPizza from "../pages/StatusPizza/StatusPizza"

const router = createBrowserRouter( [
    {
        path: '/',
        element: <App/>,
        children: [
            { index: true, element: <Home/> },
            { path: 'coffee', element: <Coffee/> },
            { path: 'statusPizza', element: <StatusPizza/> }
        ]
    }
] )


export default router
