import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../store/slices/authSlice';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const auth = useSelector((s) => s.auth);
  const navigate = useNavigate();

  async function onSubmit(data) {
    try {
      await dispatch(
        loginUser({ email: data.email, password: data.password })
      ).unwrap();
      navigate('/products');
    } catch (e) {
      alert('Login failed: ' + e.message);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* Login / Register Tabs */}
        <div style={styles.tabs}>
          <span style={styles.activeTab}>Login</span>
          <Link to="/signup" style={styles.inactiveTab}>Register</Link>
        </div>

        {/* Subtitle text */}
        <p style={styles.subtitle}>
          If you have an account, sign in with your username or email address.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>

          {/* Email */}
          <label style={styles.label}>Username or email address *</label>
          <input
            {...register('email', { required: true })}
            placeholder=""
            style={styles.input}
          />

          {/* Password */}
          <label style={styles.label}>Password *</label>
          <input
            {...register('password', { required: true })}
            placeholder=""
            type="password"
            style={styles.input}
          />

          {/* Remember + Forgot */}
          <div style={styles.row}>
            <div style={styles.checkboxRow}>
              <input type="checkbox" style={styles.checkbox} />
              <span style={styles.remember}>Remember me</span>
            </div>

            <Link to="/forgot" style={styles.forgotLink}>
              Lost your password?
            </Link>
          </div>

          {/* Login button */}
          <button type="submit" style={styles.loginBtn}>
            {auth.loading ? 'Logging...' : 'Log in'}
          </button>
        </form>

      </div>
    </div>
  );
}

/* ------------------------------------------------ */
/*               PERFECT MATCH STYLES              */
/* ------------------------------------------------ */
const styles = {
  page: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    paddingTop: '60px'
  },

  card: {
    width: '420px',
    textAlign: 'center'
  },

  tabs: {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px',
    marginBottom: '20px'
  },

  activeTab: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#000'
  },

  inactiveTab: {
    fontSize: '32px',
    fontWeight: '400',
    color: '#9aa0ae',
    textDecoration: 'none'
  },

  subtitle: {
    fontSize: '15px',
    color: '#555',
    marginBottom: '30px'
  },

  form: {
    textAlign: 'left'
  },

  label: {
    fontSize: '15px',
    fontWeight: '600',
    marginBottom: '8px',
    display: 'block'
  },

  input: {
    width: '100%',
    height: '48px',
    borderRadius: '6px',
    border: '1px solid #dcdcdc',
    paddingLeft: '12px',
    fontSize: '15px',
    marginBottom: '22px'
  },

  row: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '25px'
  },

  checkboxRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },

  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer'
  },

  remember: {
    fontSize: '15px',
    color: '#444'
  },

  forgotLink: {
    fontSize: '14px',
    color: '#2577ff',
    textDecoration: 'none'
  },

  loginBtn: {
    width: '100%',
    height: '55px',
    background: '#5c3fbc',
    color: '#fff',
    fontSize: '17px',
    fontWeight: '600',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer'
  }
};
