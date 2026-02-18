import { useState } from "react";

export default function Task({ task, list, lists, setLists, user, activity, setActivity }) {

  const [isEdit, setIsEdit] = useState(false);
  const [newName, setNewName] = useState(task.name);

  const deleteTask = () => {
    const updatedLists = lists.map((l) =>
      l.id === list.id
        ? { ...l, tasks: l.tasks.filter((t) => t.id !== task.id) }
        : l
    );
    setLists(updatedLists);
    setActivity([...activity, `${user} deleted task "${task.name}"`]);
  };

  const updateTask = () => {
    const updatedLists = lists.map((l) =>
      l.id === list.id
        ? {
            ...l,
            tasks: l.tasks.map((t) =>
              t.id === task.id ? { ...t, name: newName } : t
            ),
          }
        : l
    );

    setLists(updatedLists);
    setActivity([...activity, `${user} updated task "${task.name}" to "${newName}"`]);
    setIsEdit(false);
  };

  return (
    <div style={{ background: "#eee", margin: "5px", padding: "5px" }} draggable>
      {isEdit ? (
        <>
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <button onClick={updateTask}>Save</button>
        </>
      ) : (
        <>
          <p>{task.name}</p>
          <small>Assigned to: {task.assigned}</small>
          <br />
          <button onClick={() => setIsEdit(true)}>Update</button>
          <button onClick={deleteTask}>Delete</button>
        </>
      )}
    </div>
  );
}
