import { useEffect, useState } from 'react';
import api from '../api/axios';

const VendorDashboard = () => {
  const [requests, setRequests] = useState<any[]>([]);

  const fetchRequests = async () => {
    const res = await api.get('/service-request/vendor');
    setRequests(res.data);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Vendor Dashboard</h2>

      <ul className="list-group">
        {requests.map((r) => (
          <li key={r.id} className="list-group-item">
            {r.title} - {r.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default VendorDashboard;
