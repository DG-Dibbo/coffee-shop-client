import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './components/Home.jsx'
import addCoffee from './components/addCoffee.jsx'
import updateCoffee from './components/updateCoffee.jsx'
import CoffeeDetails from './components/CoffeeDetails.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children:[
      {
        index:true,
        loader:() => fetch('http://localhost:3000/coffees'),
        Component:Home,
        hydrateFallbackElement: 'loading...'
      },
      {
        path:'addCoffee',
        Component:addCoffee
      },
      {
        path:'updateCoffee/:id',
        loader:({params}) => fetch(`http://localhost:3000/coffees/${params.id}`),
        Component:updateCoffee
      },
      {
        path:'coffee_details/:id',
        loader:({params}) => fetch(`http://localhost:3000/coffees/${params.id}`),
        Component:CoffeeDetails
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
