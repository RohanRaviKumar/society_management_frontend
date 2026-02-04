import { useEffect, useState } from 'react';
import api from '../api/axios';

const HomeOwnerDashboard = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [requests, setRequests] = useState<any[]>([]);

  const fetchRequests = async () => {
    const res = await api.get('/service-request/my');
    setRequests(res.data);
  };

  const createRequest = async () => {
    await api.post('/service-request', {
      title,
      description,
    });
    setTitle('');
    setDescription('');
    fetchRequests();
  };

  const rate = async (requestId: string) => {
    await api.post('/rating', {
      requestId,
      score: 5,
      comment: 'Good Service',
    });
    fetchRequests();
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="container mt-4">
      <h2>HomeOwner Dashboard</h2>

      <div className="card p-3 mb-4">
        <h5>Create Request</h5>
        <input
          className="form-control mb-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="form-control mb-2"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button className="btn btn-success" onClick={createRequest}>
          Submit
        </button>
      </div>

      <h5>My Requests</h5>
      <ul className="list-group">
        {requests.map((r) => (
          <li key={r.id} className="list-group-item">
            {r.title} - {r.status}
            {r.status === 'COMPLETED' && !r.rating && (
              <button
                className="btn btn-primary btn-sm float-end"
                onClick={() => rate(r.id)}
              >
                Rate
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HomeOwnerDashboard;
