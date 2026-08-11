import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Car, Plus, PenTool } from 'lucide-react';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [cars, setCars] = useState([]);
  const [services, setServices] = useState([]);
  const [carForm, setCarForm] = useState({ car_brand: '', car_model: '', car_number: '' });
  const [serviceForm, setServiceForm] = useState({ car_id: '', service_type: 'GENERAL_SERVICES' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const [carsRes, servicesRes] = await Promise.all([
        axios.get('http://127.0.0.1:8000/api/vehicles/', config),
        axios.get('http://127.0.0.1:8000/api/services/', config)
      ]);
      setCars(carsRes.data);
      setServices(servicesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCar = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post('http://127.0.0.1:8000/api/vehicles/', carForm, config);
      setCarForm({ car_brand: '', car_model: '', car_number: '' });
      fetchData();
    } catch (error) {
      console.error('Error adding car:', error);
      alert('Failed to add car. Ensure car number is unique.');
    }
  };

  const handleRequestService = async (e) => {
    e.preventDefault();
    if (!serviceForm.car_id) {
      alert('Please select a car');
      return;
    }
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post('http://127.0.0.1:8000/api/services/', {
        car: serviceForm.car_id,
        service_type: serviceForm.service_type
      }, config);
      setServiceForm({ car_id: '', service_type: 'GENERAL_SERVICES' });
      fetchData();
    } catch (error) {
      console.error('Error requesting service:', error);
      alert('Failed to request service.');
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
        <h1 className="page-title">Customer Dashboard</h1>
      </div>

      <div className="grid grid-cols-2">
        {/* Add Car Section */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Car color="var(--primary)" />
            <h2 style={{ fontSize: '1.25rem' }}>Add New Vehicle</h2>
          </div>
          <form onSubmit={handleAddCar}>
            <div className="form-group">
              <label className="form-label">Brand</label>
              <input type="text" className="form-input" value={carForm.car_brand} onChange={(e) => setCarForm({...carForm, car_brand: e.target.value})} required placeholder="e.g. Toyota" />
            </div>
            <div className="form-group">
              <label className="form-label">Model</label>
              <input type="text" className="form-input" value={carForm.car_model} onChange={(e) => setCarForm({...carForm, car_model: e.target.value})} required placeholder="e.g. Camry" />
            </div>
            <div className="form-group">
              <label className="form-label">Registration Number</label>
              <input type="text" className="form-input" value={carForm.car_number} onChange={(e) => setCarForm({...carForm, car_number: e.target.value})} required placeholder="e.g. ABC-1234" />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <Plus size={18} /> Add Vehicle
            </button>
          </form>
        </div>

        {/* Request Service Section */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <PenTool color="var(--accent)" />
            <h2 style={{ fontSize: '1.25rem' }}>Request Service</h2>
          </div>
          <form onSubmit={handleRequestService}>
            <div className="form-group">
              <label className="form-label">Select Vehicle</label>
              <select className="form-select" value={serviceForm.car_id} onChange={(e) => setServiceForm({...serviceForm, car_id: e.target.value})} required>
                <option value="">-- Choose a car --</option>
                {cars.map(car => (
                  <option key={car.id} value={car.id}>{car.car_brand} {car.car_model} ({car.car_number})</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Service Type</label>
              <select className="form-select" value={serviceForm.service_type} onChange={(e) => setServiceForm({...serviceForm, service_type: e.target.value})} required>
                <option value="OIL_CHANGE">Oil Change</option>
                <option value="ENGINE_REPAIR">Engine Repair</option>
                <option value="BRAKE_SERVICES">Brake Services</option>
                <option value="CAR_WASH">Car Wash</option>
                <option value="GENERAL_SERVICES">General Services</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', backgroundColor: 'var(--accent)' }}>
              <Plus size={18} /> Submit Request
            </button>
          </form>
        </div>
      </div>

      {/* Service History */}
      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Service History</h2>
        {services.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No service requests found.</p>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Vehicle</th>
                  <th>Service Type</th>
                  <th>Date Requested</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {services.map(service => {
                  const car = cars.find(c => c.id === service.car);
                  return (
                    <tr key={service.id}>
                      <td>#{service.id}</td>
                      <td>{car ? `${car.car_brand} ${car.car_number}` : `Car #${service.car}`}</td>
                      <td>{service.service_type.replace('_', ' ')}</td>
                      <td>{new Date(service.request_date).toLocaleDateString()}</td>
                      <td>{getStatusBadge(service.status)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
