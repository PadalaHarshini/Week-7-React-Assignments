function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        margin: "10px 0",
        padding: "10px",
      }}
    >
      <h4
        style={{
          textDecoration: task.completed ? "line-through" : "none",
        }}
      >
        {task.title}
      </h4>

      <p>Priority: {task.priority}</p>

      <button onClick={() => toggleTask(task.id)} className="bg-green-500 p-1.5">
        {task.completed ? "Undo" : "Complete"}
      </button>

      <button className="bg-red-500 p-1.5" onClick={() => deleteTask(task.id)} style={{ marginLeft: "10px" }}>
        Delete
      </button>
    </div>
  );
}

export default TaskItem;