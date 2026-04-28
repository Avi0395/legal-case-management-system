import { useState } from "react";

const API = "https://localhost:44358/api";

function AddClient({ onSuccess }) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  const createClient = async () => {
    if (!name) return alert("Enter name");

    const res = await fetch(`${API}/client`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, mobile })
    });

    if (res.ok) {
      alert("Client created");
      setName("");
      setMobile("");
      onSuccess(); // refresh client list
    } else {
      alert("Error creating client");
    }
  };

  return (
    <div>
      <h2>Add Client</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <br />

      <input
        placeholder="Mobile"
        value={mobile}
        onChange={e => setMobile(e.target.value)}
      />
      <br />

      <button onClick={createClient}>Create Client</button>
    </div>
  );
}

export default AddClient;