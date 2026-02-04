import { useEffect, useState } from 'react';
import api from '../api/axios';

const AdminDashboard = () => {
  const [requests, setRequests] = useState<any[]>([]);
  const [vendors, setVendors] = useState<any[]>([]);

  const fetchData = async () => {
    const reqRes = await api.get('/service-request');
    const vendorRes = await api.get('/vendor');
    setRequests(reqRes.data);
    setVendors(vendorRes.data);
  };

  const assignVendor = async (requestId: string, vendorId: string) => {
    await api.patch(`/service-request/assign/${requestId}`, {
      vendorId,
    });
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Assign Vendor</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((r) => (
            <tr key={r.id}>
              <td>{r.title}</td>
              <td>{r.status}</td>
              <td>
                <select
                  className="form-select"
                  onChange={(e) =>
                    assignVendor(r.id, e.target.value)
                  }
                >
                  <option>Select Vendor</option>
                  {vendors.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.user.name}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
