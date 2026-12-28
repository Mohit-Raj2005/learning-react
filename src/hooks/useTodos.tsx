import axios from "axios";
import { useEffect, useState } from "react";
// import { todoType } from "../App";
export function useToDos() {
  let [todos, setTodos] = useState([]);
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/todos").then((response) => {
      setTodos(response.data);
    });
  },[]);

  return { todos, setTodos };
}
