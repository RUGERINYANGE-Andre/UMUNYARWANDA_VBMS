import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" />;

  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-header-inner">
          <div className="landing-brand">
            <h2>SwiftWheels</h2>
            <span className="landing-brand-tag">VBMS</span>
          </div>
          <nav className="landing-nav">
            <Link to="/login" className="btn btn-gold">Admin Login</Link>
          </nav>
        </div>
      </header>

      <section className="landing-hero">
        <div className="landing-hero-content">
          <h1>Streamline Your Vehicle Booking Management</h1>
          <p>
            SwiftWheels VBMS is a comprehensive platform for managing vehicle bookings,
            customer records, payments, and reporting. Built for efficiency, designed for growth.
          </p>
          <div className="landing-hero-actions">
            <Link to="/login" className="btn btn-gold btn-lg">Get Started</Link>
            <a href="#features" className="btn btn-outline btn-lg">Learn More</a>
          </div>
        </div>
      </section>

      <section id="features" className="landing-features">
        <div className="landing-section-header">
          <h2>Everything You Need</h2>
          <p>Powerful tools to manage your vehicle booking operations</p>
        </div>
        <div className="landing-features-grid">
          <div className="landing-feature-card">
            <h3>Customer Management</h3>
            <p>Store and manage customer information including names, phone numbers, and addresses. Add, edit, or remove records instantly.</p>
          </div>
          <div className="landing-feature-card">
            <h3>Booking Tracking</h3>
            <p>Create and manage vehicle bookings with details on vehicle type, duration, and associated costs. Link bookings to customers seamlessly.</p>
          </div>
          <div className="landing-feature-card">
            <h3>Payment Processing</h3>
            <p>Track payment statuses across all bookings. Monitor pending, paid, and cancelled transactions in real time.</p>
          </div>
          <div className="landing-feature-card">
            <h3>Reports & Analytics</h3>
            <p>Generate comprehensive reports with date range filters. View booking summaries and payment insights at a glance.</p>
          </div>
          <div className="landing-feature-card">
            <h3>Dashboard Overview</h3>
            <p>Get a high-level view of your business with key metrics including total customers, active bookings, payments, and revenue.</p>
          </div>
          <div className="landing-feature-card">
            <h3>Secure Authentication</h3>
            <p>Role-based admin access with JWT authentication. Password recovery via OTP ensures your data stays protected.</p>
          </div>
        </div>
      </section>

      <section className="landing-cta">
        <div className="landing-cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Log in to your admin dashboard and take control of your vehicle booking operations.</p>
          <Link to="/login" className="btn btn-gold btn-lg">Access Dashboard</Link>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <div className="landing-footer-brand">
            <h3>SwiftWheels</h3>
            <p>Vehicle Booking Management System</p>
          </div>
          <div className="landing-footer-links">
            <Link to="/login">Admin Login</Link>
          </div>
          <div className="landing-footer-copy">
            &copy; {new Date().getFullYear()} SwiftWheels VBMS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
