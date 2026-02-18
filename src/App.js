import { useState } from "react";
import Login from "./components/Login";
import Board from "./components/Board";

export default function App() {
  const [user, setUser] = useState(localStorage.getItem("user"));

  return (
    <div>
      {!user ? <Login onLogin={setUser} /> : <Board user={user} />}
    </div>
  );
}
