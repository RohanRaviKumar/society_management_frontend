import { useEffect, useState } from 'react';
import api from '../api/axios';

const SuperAdminDashboard = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [societyName, setSocietyName] = useState('');

  const fetchUsers = async () => {
    const res = await api.get('/users');
    setUsers(res.data);
  };

  const approveUser = async (id: string) => {
    await api.patch(`/users/approve/${id}`);
    fetchUsers();
  };

  const createSociety = async () => {
    await api.post('/society', { name: societyName });
    setSocietyName('');
    alert('Society Created');
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Super Admin Dashboard</h2>

      <div className="card p-3 mb-4">
        <h5>Create Society</h5>
        <div className="d-flex gap-2">
          <input
            className="form-control"
            placeholder="Society Name"
            value={societyName}
            onChange={(e) => setSocietyName(e.target.value)}
          />
          <button className="btn btn-success" onClick={createSociety}>
            Create
          </button>
        </div>
      </div>

      <h5>Users</h5>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Approved</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.role}</td>
              <td>{u.approved ? 'Yes' : 'No'}</td>
              <td>
                {!u.approved && (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => approveUser(u.id)}
                  >
                    Approve
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SuperAdminDashboard;
