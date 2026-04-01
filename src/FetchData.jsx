import { useEffect, useState } from "react";

export default function FetchData() {
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then((res) => res.json())
      .then((data) => setTodo(data));
  }, []);

  return <div>{todo ? todo.title : "로딩 중..."}</div>;
}

