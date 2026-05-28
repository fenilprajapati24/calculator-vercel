import { useEffect, useState } from "react";

const Fetch=()=>{



  const [user,setuser]=useState([]);
  const [loading,setloading]=useState(true);

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
    .then((res)=>res.json())
    .then((data)=>{
      setuser(data);
      setloading(false);
    })
      .catch((err)=>{

        console.log(err);
        setloading(false);
      })
  },[]);

  return (<>

            <div>

              <h2>Fetching api </h2>
          {loading?(<p>loading...</p>):
          (<div className="min-h-screen bg-gray-900 p-6">
  
  <h1 className="text-3xl font-bold text-white text-center mb-8">
    User List
  </h1>

  <div className="grid  sm:grid-cols-2 md:grid-cols-3 gap-6">
    
    {user.map((user) => (
      <div
        key={user.id}
        className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-2xl transition duration-300"
      >
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          {user.name}
        </h2>

        <p className="text-gray-600 text-sm mb-1">
          📧 {user.email}
        </p>

        <p className="text-gray-500 text-sm">
          🌐 {user.website}
        </p>
      </div>
    ))}

  </div>
</div>)}

            </div>
    

  </>)
}

export default Fetch;