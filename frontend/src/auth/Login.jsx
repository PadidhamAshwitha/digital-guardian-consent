import { useState } from "react";
import api from "../api/api";

export default function Login({ setStep, setEmail }) {

  const [email, setE] = useState("");
  const [password, setP] = useState("");
  const [qr, setQr] = useState(null);

  const login = async () => {

    const res = await api.post("/auth/login", {
      email,
      password
    });

    if (res.data.qr) {
      setQr(res.data.qr);
    }

    setEmail(email);
    setStep("MFA");
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setE(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setP(e.target.value)}
      />

      <button onClick={login}>
        Login
      </button>

      {qr && <img src={qr} alt="Scan QR" />}
    </div>
  );
}