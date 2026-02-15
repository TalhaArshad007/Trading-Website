import React, { createContext, useState } from "react";
import {data,Trade} from '../context/Data.js'
// Context create
export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  return (
    <AppContext.Provider value={{ data,Trade}}>
      {children}
    </AppContext.Provider>
  );
};
