import "../styles/TaskItem.css";

function TaskItem({ task, toggleTaskCompletion }) {
  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTaskCompletion(task.id)}
      />
      <span className={task.completed ? "completed" : ""}>{task.name}</span>
    </div>
  );
}

export default TaskItem;
