import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './Pages/Layout'
import Home from './Pages/home/home'
import Details from './Pages/Details/Details'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

let routers = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "meal/:id", element: <Details /> }
    ]
  }
])

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={routers} />
    </QueryClientProvider>
  )
}

export default App


