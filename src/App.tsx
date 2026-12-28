import { useContext, useState } from "react";
import { SetTodoContext } from "./context";
import { useToDos } from "./hooks/useTodos";

type todoType = { title: string; id: string};
function App() {
  const { todos, setTodos } = useToDos();
  const [darkTheme , setDarkTheme] = useState(false);
  return (
    <SetTodoContext.Provider value={{setTodos,  darkTheme}}>
      <button onClick={()=> setDarkTheme(!darkTheme)}> Toggle for dark theme</button>
      <div>
        {todos.map((todo) => (
          <Todo title={todo.title} id={todo.id}/>
        ))}
      </div>
    </SetTodoContext.Provider>
  );
}

function Todo({ title, id}: todoType) {
  const {darkTheme} = useContext(SetTodoContext);
  return (
    <div
      style={{
        backgroundColor:darkTheme? "grey":"white",
        margin: 20,
        padding: 20,
        borderRadius: 20,
        border: "2px solid black",
      }}
    >
      <div>{title}</div>
      <DeleteButton  id={id} />
    </div>
  );
}

function DeleteButton( {id} ) {
  const { setTodos , darkTheme} = useContext(SetTodoContext);
  return (
    <div>
      <span
        style={{
          background:darkTheme?"black": "orange",
          color:darkTheme? "white" :"black",
          cursor: "pointer",
          border: "2px solid black",
        }}
        onClick={() => {
          setTodos((todos) => todos.filter((x) => x.id != id));
        }}
      >
        Delete todo
      </span>
    </div>
  );
}

export default App;
