import { createTodoAction } from "@/app/actions";
import { createTodo } from "@/lib/todo-repository";

export default function NewTodoPage(){
    return(
         <div>
            <form action={createTodoAction}>
                <input type="text" name="title" />
                <button type="submit">Criar</button>
            </form>
    </div>
    )
}