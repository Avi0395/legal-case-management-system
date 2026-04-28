import { useEffect, useState } from "react";

const API = "https://localhost:44358/api";

function CaseList({ refreshFlag, onDelete }) {
    const [cases, setCases] = useState([]);

    const fetchCases = async () => {
        const res = await fetch(`${API}/case`);
        const data = await res.json();
        setCases(data);
    };

    useEffect(() => {
        fetchCases();
    }, [refreshFlag]);

    const updateStatus = async (caseItem, newStatus) => {
        await fetch(`${API}/case/${caseItem.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                title: caseItem.title,
                description: caseItem.description,
                status: newStatus,
                clientId: caseItem.clientId,
            }),
        });

        onDelete();
    };

    return (
        <div>
            <h2>📂 Cases</h2>

            {cases.map((c) => (
                <div key={c.id} className="case-card">
                    <div className="case-title">{c.title}</div>

                    <div className="case-meta">{c.description}</div>

                    <div className="case-meta">
                        👤 Client: {c.client?.name || "N/A"}
                    </div>

                    {/* ✅ SHOW LAWYERS */}
                    <div className="case-meta">
                        ⚖️ Lawyers:{" "}
                        {c.caseAssignments && c.caseAssignments.length > 0
                            ? c.caseAssignments
                                .map(a => a.lawyer?.name)
                                .filter(name => name)   // 🔥 IMPORTANT FIX
                                .join(", ") || "Not Assigned"
                            : "Not Assigned"}
                    </div>

                    {/* ✅ DATES */}
                    <div className="case-meta">
                        📅 Created: {new Date(c.createdOn).toLocaleDateString()}
                    </div>

                    <div className="case-meta">
                        ✏️ Modified:{" "}
                        {c.modifiedOn
                            ? new Date(c.modifiedOn).toLocaleDateString()
                            : "Not updated"}
                    </div>

                    {/* ✅ STATUS UPDATE */}
                    <div className="case-meta">
                        Status:
                        <select
                            value={c.status}
                            onChange={(e) => updateStatus(c, e.target.value)}
                        >
                            <option>Open</option>
                            <option>InProgress</option>
                            <option>Closed</option>
                        </select>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default CaseList;