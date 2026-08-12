import { listTodos } from "@/lib/todo-repository"
import Link from "next/link";

export default async function TodosPage(){
  const todos = await listTodos();

    return (
      <div>
        <h1>Todo List 🐣 🐥</h1>  
        <div>
          <Link href="/todos/new" style={{backgroundColor:"yellow", color:"white"}}>Novo Item</Link>
        </div>
        <ul>
          {todos.map((item) => {
            return <li key={item.id}>💛{item.title}</li>;
          })}
        </ul>
      </div>
    )
}