import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../api/axios';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ CustomerName: '', PhoneNumber: '', Address: '' });
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const { data } = await API.get('/customers');
      setCustomers(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await API.put(`/customers/${editing}`, form);
      } else {
        await API.post('/customers', form);
      }
      setForm({ CustomerName: '', PhoneNumber: '', Address: '' });
      setEditing(null);
      setShowForm(false);
      fetchCustomers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (c) => {
    setForm({ CustomerName: c.CustomerName, PhoneNumber: c.PhoneNumber, Address: c.Address });
    setEditing(c._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      await API.delete(`/customers/${id}`);
      fetchCustomers();
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <div className="page-header">
          <h1>Customers</h1>
          <button className="btn btn-gold" onClick={() => { setShowForm(!showForm); setEditing(null); setForm({ CustomerName: '', PhoneNumber: '', Address: '' }); }}>
            {showForm ? 'Cancel' : 'Add Customer'}
          </button>
        </div>
        {showForm && (
          <form onSubmit={handleSubmit} className="crud-form">
            <h3>{editing ? 'Edit Customer' : 'New Customer'}</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Customer Name</label>
                <input type="text" value={form.CustomerName} onChange={(e) => setForm({ ...form, CustomerName: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="text" value={form.PhoneNumber} onChange={(e) => setForm({ ...form, PhoneNumber: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" value={form.Address} onChange={(e) => setForm({ ...form, Address: e.target.value })} required />
              </div>
            </div>
            <button type="submit" className="btn btn-gold">{editing ? 'Update' : 'Save'}</button>
          </form>
        )}
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c._id}>
                  <td>{c.CustomerName}</td>
                  <td>{c.PhoneNumber}</td>
                  <td>{c.Address}</td>
                  <td className="actions">
                    <button className="btn btn-sm btn-gold" onClick={() => handleEdit(c)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c._id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {customers.length === 0 && (
                <tr><td colSpan="4" style={{ textAlign: 'center' }}>No customers found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Customers;
