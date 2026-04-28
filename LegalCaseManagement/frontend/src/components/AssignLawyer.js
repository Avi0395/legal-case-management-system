import { useEffect, useState } from "react";

const API = "https://localhost:44358/api";

function AssignLawyer({refreshFlag, onSuccess }) {
    const [cases, setCases] = useState([]);
    const [lawyers, setLawyers] = useState([]);
    const [caseId, setCaseId] = useState("");
    const [lawyerId, setLawyerId] = useState("");

    useEffect(() => {
        fetch(`${API}/case`)
            .then(res => res.json())
            .then(data => {
                console.log("CASES:", data);   // 👈 ADD THIS
                setCases(data);
            });

        fetch(`${API}/lawyer`)
            .then(res => res.json())
            .then(setLawyers);
    }, [refreshFlag]);

    const assign = async () => {
        const res = await fetch(`${API}/caseassignment`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                caseId: Number(caseId),
                lawyerId: Number(lawyerId)
            })
        });

        if (res.ok) {
            alert("Lawyer assigned successfully");
            onSuccess();
        } else {
            const errorText = await res.text();   // ✅ FIX
            console.log("ERROR:", errorText);
            alert(errorText);
        }
    };      

    return (
        <div>
            <h2>Assign Lawyer</h2>

            <select value={caseId} onChange={(e) => setCaseId(e.target.value)}>
                <option value="">Select Case</option>

                {cases.map((c) => (
                    <option key={c.id} value={c.id}>
                        {c.title}
                    </option>
                ))}
            </select>

            <br />

            <select value={lawyerId} onChange={e => setLawyerId(e.target.value)}>
                <option value="">Select Lawyer</option>
                {lawyers.map(l => (
                    <option key={l.id} value={l.id}>
                        {l.name}
                    </option>
                ))}
            </select>

            <br />

            <button onClick={assign}>Assign</button>
        </div>
    );
}

export default AssignLawyer;