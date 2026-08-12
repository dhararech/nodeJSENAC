import { supabase } from "./supabase";

type Todo = {
    
    id: number;
    title: string;
    is_done: boolean;
    created_at: string;

}

const TABLE_NAME = "todos";
export async function listTodos()  {
    const columns = "id, title, is_done, created_at";
    const { data, error } = await supabase
        .from(TABLE_NAME)
        .select<typeof columns, Todo>(columns)
        .order("id", {ascending: true});

    if(error){
        throw new Error(`Read failed: ${error.message}`)
    }    

    return data ??[];
}

export async function createTodo(title: string) {
    const {error} = await supabase
    .from(TABLE_NAME)
    .insert({
        title,
        is_done: false,
    });

    if(error){
        throw new Error(`created failid ${error.message}`)
    }

}