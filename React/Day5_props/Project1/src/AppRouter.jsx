import React, { lazy, Suspense } from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import HomePageLayout from './layouts/HomePageLayout'
import Men from './pages/Men'
import Women from './pages/Women'
import Kids from './pages/Kids'
import Sale from './pages/Sale'
import Landing from './pages/Landing'
import MensLayout from './layouts/MensLayout'
import ViewMore from './components/ViewMore'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
// import Notification from './pages/Notification'
// import Profile from './pages/Profile'
const Profile =lazy(()=> import("./pages/Profile"))
const Notification =lazy(()=> import("./pages/Notification"))     // this lazy for bundle.jsx concept



const AppRouter = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <HomePageLayout />,
            children: [
                {
                    path: 'men',
                    element: <MensLayout />,
                    children: [
                        {
                            index:true,
                            element: <Men />
                        },
                        {
                            path: ':id',
                            element: <ViewMore />
                        },
                    ]
                },
                {
                    path: 'women',
                    element: <Women />
                },
                {
                    path: 'kids',
                    element: <Kids />
                },
                {
                    path: 'sale',
                    element: <Sale />
                },
                {
                    index: true,
                    element: <Landing />
                },
                {
                    path: 'login',
                    element: <Login />
                },
                {
                    path: 'register',
                    element: <SignUp />
                },
                {
                    path: 'notification',
                    element: 
                    // only works on lazy loaded components
                    <Suspense fallback={<h1>Loading Component....</h1>}>           
                        <Notification />
                    </Suspense>
                },
                {
                    path: 'profile',
                    element: <Profile />
                }
            ]
        }
    ])
    console.log(router)
  return (
    <RouterProvider router={router} />
  )
}

export default AppRouter