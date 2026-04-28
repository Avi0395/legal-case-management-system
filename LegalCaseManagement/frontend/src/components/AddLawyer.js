import { useState } from "react";

const API = "https://localhost:44358/api";

function AddLawyer({ onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const createLawyer = async () => {
    const res = await fetch(`${API}/lawyer`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email })
    });

    if (res.ok) {
      alert("Lawyer created");
      onSuccess();
    } else {
      alert("Error");
    }
  };

  return (
    <div>
      <h2>Add Lawyer</h2>

      <input
        placeholder="Name"
        onChange={e => setName(e.target.value)}
      />
      <br />

      <input
        placeholder="Email"
        onChange={e => setEmail(e.target.value)}
      />
      <br />

      <button onClick={createLawyer}>Create Lawyer</button>
    </div>
  );
}

export default AddLawyer;