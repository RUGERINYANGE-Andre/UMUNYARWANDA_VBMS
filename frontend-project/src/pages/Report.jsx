import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../api/axios';

const Report = () => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateReport = async (e) => {
    e.preventDefault();
    if (!startDate || !endDate) {
      setError('Please select both start and end dates');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const { data } = await API.get(`/reports?startDate=${startDate}&endDate=${endDate}`);
      setReportData(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate report');
    } finally {
      setLoading(false);
    }
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <h1>Reports</h1>
        <form onSubmit={generateReport} className="report-form">
          <div className="form-row">
            <div className="form-group">
              <label>Start Date</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
            </div>
            <div className="form-group" style={{ alignSelf: 'flex-end' }}>
              <button type="submit" className="btn btn-gold" disabled={loading}>
                {loading ? 'Generating...' : 'Generate Report'}
              </button>
            </div>
          </div>
          {error && <div className="error-msg">{error}</div>}
        </form>
        {reportData && (
          <div className="report-result">
            <div className="report-header">
              <h2>Report: {new Date(reportData.reportPeriod.startDate).toLocaleDateString()} - {new Date(reportData.reportPeriod.endDate).toLocaleDateString()}</h2>
              <button className="btn btn-gold" onClick={printReport}>Print Report</button>
            </div>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>{reportData.summary.totalBookings}</h3>
                <p>Total Bookings</p>
              </div>
              <div className="stat-card">
                <h3>${reportData.summary.totalRevenue.toLocaleString()}</h3>
                <p>Total Revenue</p>
              </div>
              <div className="stat-card">
                <h3>{reportData.summary.totalPaid}</h3>
                <p>Paid Payments</p>
              </div>
              <div className="stat-card">
                <h3>{reportData.summary.totalPending}</h3>
                <p>Pending Payments</p>
              </div>
            </div>
            <div className="dashboard-tables">
              <div className="table-section">
                <h3>Bookings in Period</h3>
                <div className="table-responsive">
                  <table>
                    <thead>
                      <tr>
                        <th>Vehicle</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Duration</th>
                        <th>Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reportData.bookings.map((b) => (
                        <tr key={b._id}>
                          <td>{b.VehicleName}</td>
                          <td>{b.CustomerId?.CustomerName || 'N/A'}</td>
                          <td>{new Date(b.BookingDate).toLocaleDateString()}</td>
                          <td>{b.BookingDuration} day(s)</td>
                          <td>${b.BookingCost}</td>
                        </tr>
                      ))}
                      {reportData.bookings.length === 0 && (
                        <tr><td colSpan="5" style={{ textAlign: 'center' }}>No bookings in this period</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="table-section">
                <h3>Payments in Period</h3>
                <div className="table-responsive">
                  <table>
                    <thead>
                      <tr>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Booking</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reportData.payments.map((p) => (
                        <tr key={p._id}>
                          <td>${p.PaymentAmount}</td>
                          <td><span className={`status ${p.PaymentStatus}`}>{p.PaymentStatus}</span></td>
                          <td>{new Date(p.PaymentDate).toLocaleDateString()}</td>
                          <td>{p.BookingId?.VehicleName || 'N/A'}</td>
                        </tr>
                      ))}
                      {reportData.payments.length === 0 && (
                        <tr><td colSpan="4" style={{ textAlign: 'center' }}>No payments in this period</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Report;
