import { useToDos } from "./hooks/useTodos";

type todoType = { title: string; id: string; setTodos: any };
function App() {
  const { todos, setTodos } = useToDos();
  return (
    <div>
      {todos.map((todo) => (
        <Todo title={todo.title} id={todo.id} setTodos={setTodos} />
      ))}
    </div>
  );
}

function Todo({ title, id, setTodos }: todoType) {
  return (
    <div
      style={{
        backgroundColor: "grey",
        margin: 20,
        padding: 20,
        borderRadius: 20,
        border: "2px solid black",
      }}
    >
      <div>{title}</div>
      <Button setTodos={setTodos} id={id}/>
      
    </div>
  );
}

function Button({setTodos, id}){
return <div>
  <span style={{background:"orange", cursor:"pointer",border:"2px solid black"}}
        onClick={() => {
          setTodos((todos) => todos.filter((x) => x.id != id));
        }}
      >
        Delete todo
      </span>
</div>
}

export default App;
