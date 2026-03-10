import { useEffect, useState } from "react";
import api from "../api/api";

export default function GuardianDashboard() {
  const [consents, setConsents] = useState([]);

  const loadConsents = async () => {
    const res = await api.get("/consent/guardian");
    setConsents(res.data);
  };

  const respond = async (id, status) => {
    await api.patch(`/consent/${id}`, { status });
    loadConsents();
  };

  useEffect(() => {
    loadConsents();
  }, []);

  return (
    <div>
      <h2>Guardian Dashboard</h2>

      {consents.map(c => (
        <div key={c._id} style={{ border: "1px solid #ccc", margin: 10 }}>
          <p><b>Patient:</b> {c.patientName}</p>
          <p><b>Procedure:</b> {c.procedure}</p>
          <p><b>Doctor:</b> {c.doctor.name}</p>

          <button onClick={() => respond(c._id, "APPROVED")}>
            Approve
          </button>

          <button onClick={() => respond(c._id, "REJECTED")}>
            Reject
          </button>
        </div>
      ))}
    </div>
  );
}