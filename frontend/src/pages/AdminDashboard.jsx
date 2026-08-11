import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Filter } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, [filter]);

  const fetchServices = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      let url = 'http://127.0.0.1:8000/api/services/';
      if (filter) {
        url += `?status=${filter}`;
      }
      const response = await axios.get(url, config);
      setServices(response.data);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.patch(`http://127.0.0.1:8000/api/services/${id}`, { status: newStatus }, config);
      fetchServices();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status.');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING': return <span className="badge badge-pending">Pending</span>;
      case 'IN_PROGRESS': return <span className="badge badge-progress">In Progress</span>;
      case 'COMPLETED': return <span className="badge badge-completed">Completed</span>;
      case 'REJECTED': return <span className="badge badge-rejected">Rejected</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading dashboard...</div>;

  return (
    <div className="container">
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <LayoutDashboard size={32} color="var(--primary)" />
          <h1 className="page-title">Admin Dashboard</h1>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Filter size={18} color="var(--text-muted)" />
          <select 
            className="form-select" 
            style={{ width: 'auto', padding: '0.5rem' }}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">All Requests</option>
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>
      </div>

      <div className="card">
        {services.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No service requests found for this filter.</p>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Customer (User ID)</th>
                  <th>Vehicle (Car ID)</th>
                  <th>Service Type</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {services.map(service => (
                  <tr key={service.id}>
                    <td>#{service.id}</td>
                    <td>{service.user}</td>
                    <td>Car #{service.car}</td>
                    <td>{service.service_type.replace('_', ' ')}</td>
                    <td>{new Date(service.request_date).toLocaleDateString()}</td>
                    <td>{getStatusBadge(service.status)}</td>
                    <td>
                      <select 
                        className="form-select" 
                        style={{ padding: '0.25rem', fontSize: '0.875rem' }}
                        value={service.status}
                        onChange={(e) => handleUpdateStatus(service.id, e.target.value)}
                      >
                        <option value="PENDING">Pending</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="REJECTED">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
