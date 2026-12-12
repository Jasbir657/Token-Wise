import Dashboard from '../Features/Dashboard/UI/Dashboard'
import {createBrowserRouter, RouterProvider} from 'react-router'

const AppRoutes = () => {

    
let router = createBrowserRouter([

    {
        path : "/",
        element : <Dashboard/>
    }

])

  return <RouterProvider router={router}/>
}

export default AppRoutes