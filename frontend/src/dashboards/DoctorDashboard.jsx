// import { useState } from "react";
// import api from "../api/api";

// export default function DoctorDashboard() {
//   const [patientName, setPatient] = useState("");
//   const [procedure, setProcedure] = useState("");
//   const [guardianId, setGuardian] = useState("");

//   const submitConsent = async () => {
//     await api.post("/consent", {
//       patientName,
//       procedure,
//       guardianId
//     });
//     alert("Consent request created");
//   };

//   return (
//     <div>
//       <h2>Doctor Dashboard</h2>

//       <input
//         placeholder="Patient Name"
//         onChange={e => setPatient(e.target.value)}
//       />

//       <input
//         placeholder="Procedure"
//         onChange={e => setProcedure(e.target.value)}
//       />

//       <input
//         placeholder="Guardian ID"
//         onChange={e => setGuardian(e.target.value)}
//       />

//       <button onClick={submitConsent}>
//         Create Consent Request
//       </button>
//     </div>
//   );
// }

import { useState } from "react";
import api from "../api/api";

export default function DoctorDashboard() {

  const [patientName, setPatient] = useState("");
  const [procedure, setProcedure] = useState("");
  const [guardianId, setGuardian] = useState("");

  const createConsent = async () => {
  try {

    const res = await api.post("/consent", {
      patientName,
      procedure,
      guardianId
    });

    console.log("Consent created:", res.data);

    alert("Consent request created successfully!");

    setPatient("");
    setProcedure("");
    setGuardian("");

  } catch (error) {
    console.error(error);
    alert("Failed to create consent");
  }
};

  return (
    <div>

      <h2>Doctor Dashboard</h2>

      <input
        placeholder="Patient Name"
        onChange={(e) => setPatient(e.target.value)}
      />

      <input
        placeholder="Procedure"
        onChange={(e) => setProcedure(e.target.value)}
      />

      <input
        placeholder="Guardian ID"
        onChange={(e) => setGuardian(e.target.value)}
      />

      <button onClick={createConsent}>
        Create Consent
      </button>

    </div>
  );
}