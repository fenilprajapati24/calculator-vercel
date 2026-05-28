import { configureStore } from "@reduxjs/toolkit";
import counterslice from "./counter";

const counterstore=configureStore({

  reducer:{

    counter:counterslice.reducer

    
  }
});

export default counterstore;