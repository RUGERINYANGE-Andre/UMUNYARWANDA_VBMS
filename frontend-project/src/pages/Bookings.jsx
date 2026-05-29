import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../api/axios';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ VehicleName: '', BookingDate: '', BookingDuration: '', BookingCost: '', CustomerId: '' });
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchBookings();
    fetchCustomers();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await API.get('/bookings');
      setBookings(data);
    } catch (err) { console.error(err); }
  };

  const fetchCustomers = async () => {
    try {
      const { data } = await API.get('/customers');
      setCustomers(data);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await API.put(`/bookings/${editing}`, form);
      } else {
        await API.post('/bookings', form);
      }
      setForm({ VehicleName: '', BookingDate: '', BookingDuration: '', BookingCost: '', CustomerId: '' });
      setEditing(null);
      setShowForm(false);
      fetchBookings();
    } catch (err) { console.error(err); }
  };

  const handleEdit = (b) => {
    setForm({
      VehicleName: b.VehicleName,
      BookingDate: new Date(b.BookingDate).toISOString().split('T')[0],
      BookingDuration: b.BookingDuration,
      BookingCost: b.BookingCost,
      CustomerId: b.CustomerId?._id || '',
    });
    setEditing(b._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      await API.delete(`/bookings/${id}`);
      fetchBookings();
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <div className="page-header">
          <h1>Bookings</h1>
          <button className="btn btn-gold" onClick={() => { setShowForm(!showForm); setEditing(null); setForm({ VehicleName: '', BookingDate: '', BookingDuration: '', BookingCost: '', CustomerId: '' }); }}>
            {showForm ? 'Cancel' : 'Add Booking'}
          </button>
        </div>
        {showForm && (
          <form onSubmit={handleSubmit} className="crud-form">
            <h3>{editing ? 'Edit Booking' : 'New Booking'}</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Vehicle Name</label>
                <input type="text" value={form.VehicleName} onChange={(e) => setForm({ ...form, VehicleName: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Booking Date</label>
                <input type="date" value={form.BookingDate} onChange={(e) => setForm({ ...form, BookingDate: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Duration (days)</label>
                <input type="number" value={form.BookingDuration} onChange={(e) => setForm({ ...form, BookingDuration: e.target.value })} required min="1" />
              </div>
              <div className="form-group">
                <label>Cost ($)</label>
                <input type="number" value={form.BookingCost} onChange={(e) => setForm({ ...form, BookingCost: e.target.value })} required min="0" />
              </div>
              <div className="form-group">
                <label>Customer</label>
                <select value={form.CustomerId} onChange={(e) => setForm({ ...form, CustomerId: e.target.value })} required>
                  <option value="">Select Customer</option>
                  {customers.map((c) => (
                    <option key={c._id} value={c._id}>{c.CustomerName}</option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-gold">{editing ? 'Update' : 'Save'}</button>
          </form>
        )}
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Duration</th>
                <th>Cost</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>{b.VehicleName}</td>
                  <td>{b.CustomerId?.CustomerName || 'N/A'}</td>
                  <td>{new Date(b.BookingDate).toLocaleDateString()}</td>
                  <td>{b.BookingDuration} day(s)</td>
                  <td>${b.BookingCost}</td>
                  <td className="actions">
                    <button className="btn btn-sm btn-gold" onClick={() => handleEdit(b)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(b._id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr><td colSpan="6" style={{ textAlign: 'center' }}>No bookings found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Bookings;
