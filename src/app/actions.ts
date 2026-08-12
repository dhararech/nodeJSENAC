"use server";

import { createTodo } from "@/lib/todo-repository";
import { redirect } from "next/navigation";

export async function createTodoAction(formData: FormData) {
    const title = formData.get("title") ;
    if(!title){
        throw new Error("Title is required")
    }
    await createTodo(title as string);
    redirect("/todos");
}