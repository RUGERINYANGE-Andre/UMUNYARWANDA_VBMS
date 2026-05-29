import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../api/axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCustomers: 0, totalBookings: 0, totalPayments: 0, totalRevenue: 0,
    recentBookings: [], recentPayments: [],
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get('/reports/dashboard');
        setStats(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <h1>Dashboard</h1>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stats.totalCustomers}</h3>
            <p>Total Customers</p>
          </div>
          <div className="stat-card">
            <h3>{stats.totalBookings}</h3>
            <p>Total Bookings</p>
          </div>
          <div className="stat-card">
            <h3>{stats.totalPayments}</h3>
            <p>Total Payments</p>
          </div>
          <div className="stat-card">
            <h3>${stats.totalRevenue.toLocaleString()}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
        <div className="dashboard-tables">
          <div className="table-section">
            <h2>Recent Bookings</h2>
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Vehicle</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentBookings.map((b) => (
                    <tr key={b._id}>
                      <td>{b.VehicleName}</td>
                      <td>{b.CustomerId?.CustomerName || 'N/A'}</td>
                      <td>{new Date(b.BookingDate).toLocaleDateString()}</td>
                      <td>${b.BookingCost}</td>
                    </tr>
                  ))}
                  {stats.recentBookings.length === 0 && (
                    <tr><td colSpan="4" style={{ textAlign: 'center' }}>No bookings yet</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <div className="table-section">
            <h2>Recent Payments</h2>
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentPayments.map((p) => (
                    <tr key={p._id}>
                      <td>${p.PaymentAmount}</td>
                      <td><span className={`status ${p.PaymentStatus}`}>{p.PaymentStatus}</span></td>
                      <td>{new Date(p.PaymentDate).toLocaleDateString()}</td>
                    </tr>
                  ))}
                  {stats.recentPayments.length === 0 && (
                    <tr><td colSpan="3" style={{ textAlign: 'center' }}>No payments yet</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
