
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Display from './components/Display'
import Header from './components/Header'
import Fetch from './components/Fetch'
import Filterdata from './components/Filterdata'


  const router=createBrowserRouter([
      {
        path:'/',
        element:

        <div>

          <Header>

          </Header>
          <Display></Display>
        </div>
      },
   {

      path:'/fetch',
      element: 
      <div>

            <Header></Header>
            <Fetch></Fetch>



      </div>
    }, {

      path:'/filter',
      element: 
      <div>

            <Header></Header>
            <Filterdata></Filterdata>




      </div>
    }

  ])

function App() {

  return (
    <>
  <RouterProvider router={router}>
    <Header></Header>
    
<Display></Display>
</RouterProvider>
    </>
  )
}

export default App
