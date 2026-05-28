import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const counterslice=createSlice({



  name:'counter',
  initialState:{counterval:0},

  reducers:{


    increment:(state,action)=>{

      state.counterval++;
      console.log(state,action);
    },
    decrement:(state,action)=>{

      state.counterval--;
      console.log(state,action);
    },
    add:(state,action)=>{
      state.counterval+=Number(action.payload);
    },
    substract:(state,action)=>{

        console.log(state,action);
        state.counterval-=Number(action.payload);
    }
  }
})

export const counteractions=counterslice.actions;
export default counterslice;