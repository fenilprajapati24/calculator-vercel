import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { counteractions } from "../store/counter";

const Display=()=>{


  const {counterval}=useSelector((store)=>store.counter);

  const dispatch=useDispatch();
  const inputelement=useRef();

  const handleinc=()=>{

    dispatch(counteractions.increment());
    console.group("increment called");

  }
  const handledec=()=>{

        dispatch(counteractions.decrement());
        console.log("decrement called");
  }

  const handleadd=()=>{


    dispatch(counteractions.add(inputelement.current.value));
    inputelement.current.value="";
  }

  const handleremove=()=>{

    dispatch(counteractions.substract(inputelement.current.value));
    inputelement.current.value="";

  }
  
  return( <>
  
  <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">

  <div className="bg-blue-300 rounded-2xl shadow-2xl p-6 sm:p-8 text-center 
                  w-full max-w-sm sm:max-w-md md:max-w-lg">

    {/* Title */}
    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 text-gray-800">
      Counter App
    </h1>

    {/* Counter Value */}
    <div className="text-3xl sm:text-5xl font-bold text-black mb-6">
      {counterval}
    </div>

    {/* + and - buttons */}
    <div className="flex flex-col sm:flex-row justify-between gap-3 mb-4">
      
      <button
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg w-full"
        onClick={handleinc}
      >
        +
      </button>

      <button
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg w-full"
        onClick={handledec}
      >
        -
      </button>

    </div>

    {/* Input + Add/Remove */}
    <div className="flex flex-col sm:flex-row items-center gap-3">
      
      <input
        type="text"
        className="w-full sm:w-40 h-11 border border-red-300 bg-white p-2 rounded-xl"
        placeholder="Enter value"
        ref={inputelement}
      />

      <button
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg w-full sm:w-auto"
        onClick={handleadd}
      >
        ADD
      </button>

      <button
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg w-full sm:w-auto"
        onClick={handleremove}
      >
        REMOVE
      </button>

    </div>

  </div>

</div>




  </>
  )
}

export default Display;