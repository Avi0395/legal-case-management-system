import { useState } from "react";
import AddClient from "./components/AddClient";
import AddCase from "./components/AddCase";
import CaseList from "./components/CaseList";
import AssignLawyer from "./components/AssignLawyer";
import AddLawyer from "./components/AddLawyer";
import "./App.css";

function App() {
  const [refreshFlag, setRefreshFlag] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const refresh = () => setRefreshFlag(prev => !prev);

  const handleLogin = () => {
    if (username === "admin" && password === "1234") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid credentials");
    }
  };

  // 🔐 LOGIN SCREEN
  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <h2>🔐 Admin Login</h2>
        <input
          placeholder="Username"
          onChange={e => setUsername(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          onChange={e => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
      </div>
    );
  }

  // 🏠 MAIN APP
  return (
    <div className="container">
      <h1>⚖️ Legal Case Management</h1>

      <div className="grid">
        <div className="card">
          <AddClient onSuccess={refresh} />
        </div>

        <div className="card">
          <AddLawyer onSuccess={refresh} />
        </div>

        <div className="card">
          {/* ✅ PASS refreshFlag */}
          <AddCase refreshFlag={refreshFlag} onSuccess={refresh} />
        </div>

        <div className="card">
          {/* ✅ PASS refreshFlag */}
          <AssignLawyer refreshFlag={refreshFlag} onSuccess={refresh} />
        </div>
      </div>

      {/* ✅ Already correct */}
      <CaseList refreshFlag={refreshFlag} onDelete={refresh} />
    </div>
  );
}

export default App;