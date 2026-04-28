import { useEffect, useState } from "react";

const API = "https://localhost:44358/api";

function AddCase({ refreshFlag,onSuccess }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Open");
  const [clientId, setClientId] = useState("");
  const [clients, setClients] = useState([]);

  // fetch clients for dropdown
  useEffect(() => {
    fetch(`${API}/client`)
      .then(res => res.json())
      .then(data => setClients(data));
  }, [refreshFlag]);

  const createCase = async () => {
    if (!title || !clientId) {
      return alert("Fill required fields");
    }

    const res = await fetch(`${API}/case`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title,
        description,
        status,
        clientId: Number(clientId)
      })
    });

    if (res.ok) {
      alert("Case created");
      setTitle("");
      setDescription("");
      setClientId("");
      onSuccess();
    } else {
      const err = await res.json();
      console.log(err);
      alert("Error creating case");
    }
  };

  return (
    <div>
      <h2>Add Case</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <br />

      <input
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <br />

      <select value={clientId} onChange={e => setClientId(e.target.value)}>
        <option value="">Select Client</option>
        {clients.map(c => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <br />

      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option>Open</option>
        <option>InProgress</option>
        <option>Closed</option>
      </select>

      <br />

      <button onClick={createCase}>Create Case</button>
    </div>
  );
}

export default AddCase;