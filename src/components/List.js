import { useState } from "react";
import Task from "./Task";

export default function List({ list, lists, setLists, user, activity, setActivity }) {
  const [taskName, setTaskName] = useState("");

  const addTask = () => {
    const updatedLists = lists.map((l) =>
      l.id === list.id
        ? { ...l, tasks: [...l.tasks, { id: Date.now(), name: taskName, assigned: user }] }
        : l
    );
    setLists(updatedLists);
    setActivity([...activity, `${user} added task "${taskName}"`]);
    setTaskName("");
  };

  return (
    <div style={{ margin: "10px", padding: "10px", border: "1px solid black" }}>
      <h3>{list.name}</h3>

      <input
        placeholder="New Task"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>

      {list.tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          list={list}
          lists={lists}
          setLists={setLists}
          user={user}
          activity={activity}
          setActivity={setActivity}
        />
      ))}
    </div>
  );
}
