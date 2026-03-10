// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Login from "./auth/Login";
import MFAVerify from "./auth/MFAVerify";
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Admin from "./dashboards/AdminDashboard";
import Doctor from "./dashboards/DoctorDashboard";
import Guardian from "./dashboards/GuardianDashboard";

export default function App() {
  const [step, setStep] = useState("LOGIN");
  const [email, setEmail] = useState("");

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={
            step === "LOGIN"
              ? <Login setStep={setStep} setEmail={setEmail} />
              : <MFAVerify email={email} />
          } />

          <Route path="/admin" element={
            <ProtectedRoute role="ADMIN"><Admin /></ProtectedRoute>
          } />

          <Route path="/doctor" element={
            <ProtectedRoute role="DOCTOR"><Doctor /></ProtectedRoute>
          } />

          <Route path="/guardian" element={
            <ProtectedRoute role="GUARDIAN"><Guardian /></ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}