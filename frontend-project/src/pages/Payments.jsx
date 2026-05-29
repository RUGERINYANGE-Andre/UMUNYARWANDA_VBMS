import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../api/axios';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({ PaymentAmount: '', PaymentStatus: 'Pending', PaymentDate: '', BookingId: '' });
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchPayments();
    fetchBookings();
  }, []);

  const fetchPayments = async () => {
    try {
      const { data } = await API.get('/payments');
      setPayments(data);
    } catch (err) { console.error(err); }
  };

  const fetchBookings = async () => {
    try {
      const { data } = await API.get('/bookings');
      setBookings(data);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await API.put(`/payments/${editing}`, form);
      } else {
        await API.post('/payments', form);
      }
      setForm({ PaymentAmount: '', PaymentStatus: 'Pending', PaymentDate: '', BookingId: '' });
      setEditing(null);
      setShowForm(false);
      fetchPayments();
    } catch (err) { console.error(err); }
  };

  const handleEdit = (p) => {
    setForm({
      PaymentAmount: p.PaymentAmount,
      PaymentStatus: p.PaymentStatus,
      PaymentDate: new Date(p.PaymentDate).toISOString().split('T')[0],
      BookingId: p.BookingId?._id || '',
    });
    setEditing(p._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      await API.delete(`/payments/${id}`);
      fetchPayments();
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <div className="page-header">
          <h1>Payments</h1>
          <button className="btn btn-gold" onClick={() => { setShowForm(!showForm); setEditing(null); setForm({ PaymentAmount: '', PaymentStatus: 'Pending', PaymentDate: '', BookingId: '' }); }}>
            {showForm ? 'Cancel' : 'Add Payment'}
          </button>
        </div>
        {showForm && (
          <form onSubmit={handleSubmit} className="crud-form">
            <h3>{editing ? 'Edit Payment' : 'New Payment'}</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Amount ($)</label>
                <input type="number" value={form.PaymentAmount} onChange={(e) => setForm({ ...form, PaymentAmount: e.target.value })} required min="0" />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select value={form.PaymentStatus} onChange={(e) => setForm({ ...form, PaymentStatus: e.target.value })}>
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div className="form-group">
                <label>Payment Date</label>
                <input type="date" value={form.PaymentDate} onChange={(e) => setForm({ ...form, PaymentDate: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Booking</label>
                <select value={form.BookingId} onChange={(e) => setForm({ ...form, BookingId: e.target.value })} required>
                  <option value="">Select Booking</option>
                  {bookings.map((b) => (
                    <option key={b._id} value={b._id}>{b.VehicleName} - ${b.BookingCost}</option>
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
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th>Booking</th>
                <th>Customer</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id}>
                  <td>${p.PaymentAmount}</td>
                  <td><span className={`status ${p.PaymentStatus}`}>{p.PaymentStatus}</span></td>
                  <td>{new Date(p.PaymentDate).toLocaleDateString()}</td>
                  <td>{p.BookingId?.VehicleName || 'N/A'}</td>
                  <td>{p.BookingId?.CustomerId?.CustomerName || 'N/A'}</td>
                  <td className="actions">
                    <button className="btn btn-sm btn-gold" onClick={() => handleEdit(p)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p._id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {payments.length === 0 && (
                <tr><td colSpan="6" style={{ textAlign: 'center' }}>No payments found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Payments;
