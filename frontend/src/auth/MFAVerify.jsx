import { useState, useContext } from "react";
import api from "../api/api";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";

export default function MFAVerify({ email }) {

  const [token, setToken] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const verify = async () => {

  const res = await api.post("/auth/verify-mfa", {
    email,
    token
  });

  const jwt = res.data.token;

  const payload = JSON.parse(atob(jwt.split(".")[1]));

  login(jwt, payload.role);

  if (payload.role === "ADMIN") {
    navigate("/admin");
  }

  if (payload.role === "DOCTOR") {
    navigate("/doctor");
  }

  if (payload.role === "GUARDIAN") {
    navigate("/guardian");
  }
};

  return (
    <div>

      <h2>MFA Verification</h2>

      <input
        placeholder="6-digit code"
        onChange={(e) => setToken(e.target.value)}
      />

      <button onClick={verify}>
        Verify
      </button>

    </div>
  );
}