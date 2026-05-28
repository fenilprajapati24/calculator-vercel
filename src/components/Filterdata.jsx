import React, { useState } from "react";

function Filterdata() {
 
     
  const [search,setsearch]=useState("");

  const user=[

    {id:1,name:"fenil"},
    {id:1,name:"shiv"},
    {id:1,name:"krishna"},
    {id:1,name:"ram"},
  ];

  const filteruser=user.filter((user)=>{
    user.name.toLowerCase().includes(search.toLowerCase())
  });

  return (

        <div className="flex flex-col items-center justify-center bg-red-400 p-11 text-shadow-indigo-100 p-3  border-b-amber-500-900 border-4">
              <input type="text" className="p-2 rounded-2xl text-black mb-3 border-2 border-e-red-50 " />

          <h2>fneil </h2>   
        </div>
  )
}

export default Filterdata;