import TaskItem from "../components/TaskItem";
import "../styles/TaskList.css";

function TaskList({ tasks, toggleTaskCompletion }) {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p>No tasks yet!</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            toggleTaskCompletion={toggleTaskCompletion}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;
