import { useState } from "react";
import List from "./List";
import ActivityLog from "./ActivityLog";

export default function Board({ user }) {
  const [lists, setLists] = useState([]);
  const [listName, setListName] = useState("");
  const [activity, setActivity] = useState([]);

  const addList = () => {
    setLists([...lists, { id: Date.now(), name: listName, tasks: [] }]);
    setActivity([...activity, `${user} created list "${listName}"`]);
    setListName("");
  };

  return (
    <div>
      <h2>Board</h2>

      <input
        placeholder="New List"
        value={listName}
        onChange={(e) => setListName(e.target.value)}
      />
      <button onClick={addList}>Add List</button>

      <div style={{ display: "flex" }}>
        {lists.map((list) => (
          <List
            key={list.id}
            list={list}
            lists={lists}
            setLists={setLists}
            user={user}
            activity={activity}
            setActivity={setActivity}
          />
        ))}
      </div>
      <button onClick={() => {
  localStorage.removeItem("user");
  window.location.reload();
}}>
  Logout
</button>


      <ActivityLog activity={activity} />
    </div>
  );
}
