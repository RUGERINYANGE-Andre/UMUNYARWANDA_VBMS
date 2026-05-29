import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpDisplay, setOtpDisplay] = useState('');
  const { forgotPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    try {
      const data = await forgotPassword(email);
      setOtpDisplay(data.otp);
      setMessage('OTP generated successfully! Copy the code below:');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleProceed = () => {
    navigate('/reset-password', { state: { email } });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>SwiftWheels</h1>
          <p>Forgot Password</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <h2>Reset Your Password</h2>
          {error && <div className="error-msg">{error}</div>}
          {message && <div className="success-msg">{message}</div>}
          {otpDisplay && (
            <div className="otp-box">
              <strong>Your OTP Code:</strong>
              <div className="otp-code">{otpDisplay}</div>
              <p className="otp-hint">Copy this code and proceed to reset your password</p>
            </div>
          )}
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="Enter registered email" />
          </div>
          {!otpDisplay ? (
            <button type="submit" className="btn btn-gold btn-full" disabled={loading}>
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          ) : (
            <button type="button" className="btn btn-gold btn-full" onClick={handleProceed}>
              Proceed to Reset Password
            </button>
          )}
          <div className="auth-links">
            <Link to="/login">Back to Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
