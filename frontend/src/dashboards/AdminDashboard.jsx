import { useEffect, useState } from "react";
import api from "../api/api";

export default function AdminDashboard() {

  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await api.get("/admin/pending-users");
    setUsers(res.data);
  };

  const verify = async (id) => {
    await api.patch(`/admin/verify/${id}`);
    loadUsers();
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div>

      <h2>Admin Dashboard</h2>

      {users.map(u => (

        <div key={u._id}>

          <p>{u.name} - {u.role}</p>

          <button onClick={() => verify(u._id)}>
            Verify User
          </button>

        </div>

      ))}

    </div>
  );
}