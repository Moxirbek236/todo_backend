import fs from "fs"
import { join } from "path"

const getTodos = () => {
    const todos = fs.readFileSync(join(process.cwd(), "database", "todos.json"), "utf-8")
    return JSON.parse(todos)
}

const createTodo = (data) => {
    const todo = getTodos()
    data = {
        ...data,
        id: todo.length + 1,
        completed: false
    }
    todo.push(data)
    fs.writeFileSync(join(process.cwd(), "database", "todos.json"), JSON.stringify(todo, null, 4))
    return "OK"
}

const updateTodo = (text, id, completed) => {
    const todos = getTodos()

    id = Number(id)

    const index = todos.findIndex(todo => todo.id === id)
    if (index === -1) {
        throw new Error("Todo topilmadi")
    }

    todos[index] = {
        ...todos[index],
        text,
        completed
    }

    fs.writeFileSync(
        join(process.cwd(), "database", "todos.json"),
        JSON.stringify(todos, null, 4)
    )

    return "OK"
}

const deleteTodo = (id) => {
    const todo = getTodos()
    const index = todo.findIndex((item) => +item.id == +id);
        
    if (index === -1) {
        throw new Error("Todo topilmadi")
    }
    todo.splice(index, 1)
    fs.writeFileSync(join(process.cwd(), "database", "todos.json"), JSON.stringify(todo, null, 4))
    return "OK"
}

export default { getTodos, createTodo, updateTodo, deleteTodo }