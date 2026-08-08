"use client";

import { useEffect, useState } from "react";

const Todo = () => {
  const [todo, setTodo] = useState({});
  const [message, setMessage] = useState("");

  useEffect(async () => {
    const todoData = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1",
      {
        next: {
          revalidate: 60,
        },
      },
    );
    const todo = await todoData.json();
    setTodo(todo);
  }, []);

  return (
    <div>
      return from client componant
      <button
        style={{
          marginLeft: "100px",
          padding: "10px",
          backgroundColor: "green",
          fontSize: "20px",
        }}
        onClick={() => {
          setMessage(todo.title);
        }}
      >
        show todo title
      </button>
      <h3 style={{ color: "blue" }}>{todo.title}</h3>
      <div>{message}</div>
    </div>
  );
};

export default Todo;
