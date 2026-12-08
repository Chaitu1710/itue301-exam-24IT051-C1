import { useState } from 'react';
import api from '../services/api';

const DoctorPanel = () => {
  const [appointmentId, setAppointmentId] = useState('');
  const [nextStatus, setNextStatus] = useState('checked-in');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const res = await api.patch(`/appointments/${appointmentId}/status`, {
        status: nextStatus,
      });
      setMessage(
        `Appointment ${res.data.data.appointmentNo} updated to "${res.data.data.status}".`
      );
      setAppointmentId('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update appointment status.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Doctor Dashboard</h1>
        <p>Manage patient consultation workflow and update appointment statuses.</p>
      </div>

      <div className="card doctor-panel-card">
        <h2>Patient Status Updates</h2>
        <p className="panel-subtitle">
          Progression: <code>booked → checked-in → in-consultation → completed</code>
        </p>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleStatusUpdate} className="status-form">
          <div className="form-group">
            <label htmlFor="appointmentId">Appointment ID</label>
            <input
              id="appointmentId"
              type="text"
              value={appointmentId}
              onChange={(e) => setAppointmentId(e.target.value)}
              placeholder="Enter MongoDB Appointment ID"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="nextStatus">Next Status</label>
            <select
              id="nextStatus"
              value={nextStatus}
              onChange={(e) => setNextStatus(e.target.value)}
            >
              <option value="checked-in">checked-in</option>
              <option value="in-consultation">in-consultation</option>
              <option value="completed">completed</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Updating...' : 'Update Status'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DoctorPanel;

