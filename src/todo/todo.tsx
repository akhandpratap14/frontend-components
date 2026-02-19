import { useState } from "react";

function Todo() {
  const [typed, setTyped] = useState("");
  const [todo, setTodo] = useState<object[]>([]);

  function handleTyped(e) {
    setTyped(e.target.value);
  }

  function handleClick() {
    setTodo((p) => [
      ...p,
      { id: Date.now().toLocaleString(), title: typed, status: false },
    ]);
    setTyped("");
  }

  function onkey(e) {
    if (e.key === "Enter") {
      setTodo((p) => [
        ...p,
        { id: Date.now().toLocaleString(), title: typed, status: false },
      ]);
      setTyped("");
    }
  }

  function onCheckedClick(id) {
    setTodo((p) =>
      p.map((t) => (t.id === id ? { ...t, status: !t.status } : t))
    );
  }

  function handleDelete(id) {
    setTodo((p) => p.filter((t) => t.id !== id));
  }

  console.log(todo);

  return (
    <div className="app">
      <header className="header">todo</header>
      <div className="todo-main-container">
        <div className="todo-title">Add Your Task</div>
        <div className="label">
          <label>
            Tasks
            <input
              className="input"
              type="text"
              value={typed}
              onChange={(e) => handleTyped(e)}
              onKeyDown={(e) => onkey(e)}
            />
          </label>
          <button onClick={() => handleClick()} className="todo-submit">
            submit
          </button>
        </div>
        <div>
          {todo.map((task, index) => (
            <div key={index}>
              <ul>
                <li>
                  <div className="todo-list-item">
                    <input
                      checked={task.status}
                      onChange={() => onCheckedClick(task.id)}
                      type="checkbox"
                    />
                    <div
                      style={{
                        textDecoration: task.status && "line-through",
                      }}
                    >
                      {task.title}
                    </div>
                    <button onClick={() => handleDelete(task.id)}>
                      delete
                    </button>
                  </div>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </div>
      <footer className="footer">footer</footer>
    </div>
  );
}

export default Todo;
