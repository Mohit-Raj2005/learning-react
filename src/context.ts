import React, { createContext } from "react";

export const SetTodoContext = React.createContext({setTodos:()=>{}, darkTheme:false} as {setTodos: any, darkTheme: boolean})