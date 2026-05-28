import { createBrowserRouter } from "react-router-dom";
import Fetch from "./Fetch";

const Header=()=>{




  return (  
   
   <div  class="bg-gray-800 text-white shadow-lg">




<div  class="max-w-7xl mx-auto border-red-700  border-4 flex flex-col  sm:flex-row items-center justify-between "> 


  <div class="text-2xl font-bold mb:2 sm:mb-0">logo</div>

  <nav class="flex flex-col sm:flex-row  gap-2 sm:gap-6 text-center sm:text-lg">
  </nav>

      <a href="/"  class="hover:text-yellow-400 transition ">HOme </a>
      <a href="/"  class="hover:text-yellow-400 transition">services </a>
      <a href="/filter"  class="hover:text-yellow-400 transition">filter </a>
      <a href="/fetch"  class="hover:text-yellow-400 transition">Fetch</a>
</div>



  </div>
            

    

  )
}

export default  Header;