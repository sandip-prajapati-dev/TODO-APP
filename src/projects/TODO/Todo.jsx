import "./Todo.css";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import { TodoDate } from "./TodoDate";
import { useState } from "react";
import { getLocalStorageTodoData, setLocalStorageTodoData } from "./TodoLocalstorage";
// import { stringify } from "postcss";

export const Todo = () =>{
    const [task, setTask] =  useState (()=> getLocalStorageTodoData());
        

// export const Todo = () => {
//     const [task, setTask] = useState([]);


    const handleFormSubmit = (inputValue) => {
        const { id, content, checked } = inputValue;
        // console.log(inputValue);

        //to check if the input field is empty or not
        if (!content) return;
        //to check if the data is already existing or not
        // if (task.includes(inputValue)) return;

        const ifTodoContentMatched = task.find(
            (curTask) => curTask.content === content
        );
        // console.log(ifTodoContentMatched);

        if (ifTodoContentMatched) return;

        setTask((prevTask) => [...prevTask, { id, content, checked }]);
    };

    setLocalStorageTodoData (task);

    //todo handleDeleteTodo function
    const handleDeleteTodo = (value) => {

        const updatedTask = task.filter((curTask) => curTask.content !== value)

        setTask(updatedTask);
    };

    //todo handleClearTodoData functionality
    const handleClearTodoData = () => {
        setTask([]);
    };

    //todo handlecheckedTodo functionality
    const handleCheckedTodo = (content) => {
        const updatedTask = task.map((curTask) => {
            if (curTask.content === content) {
                return { ...curTask, checked: !curTask.checked };
            } else {
                return curTask;
            }
        });
        setTask(updatedTask);
    };

    return (
        <section className="todo-container">
            <header>
                <h1>Todo List</h1>
                <TodoDate />
            </header>
            <TodoForm onAddTodo={handleFormSubmit} />
            <section className="myUnordList">
                <ul>
                    {task.map((curTask, index) => {
                        return (
                            <TodoList key={curTask.id} data={curTask.content}
                                checked={curTask.checked} handleCheckedTodo={handleCheckedTodo}
                                handleDeleteTodo={handleDeleteTodo} />
                        )
                    })

                    }
                </ul>
            </section>
            <section>
                <button className="clear-btn" onClick={handleClearTodoData}>Clear All</button>
            </section>
        </section>
    )
    }