import React from 'react';
import { useForm } from 'react-hook-form';
import { signupUser } from '../store/slices/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';

export default function Signup() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const auth = useSelector((s) => s.auth);
  const navigate = useNavigate();

  async function onSubmit(data) {
    try {
      await dispatch(
        signupUser({ email: data.email, password: data.password })
      ).unwrap();
      navigate('/products');
    } catch (e) {
      alert('Signup failed: ' + e.message);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* Tabs */}
        <div style={styles.tabs}>
          <Link to="/login" style={styles.inactiveTab}>Login</Link>
          <span style={styles.activeTab}>Register</span>
        </div>

        {/* Subtitle */}
        <p style={styles.subtitle}>
          There are many advantages to creating an account: the payment process is
          faster, shipment tracking is possible and much more.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>

          {/* Username */}
          <label style={styles.label}>Username *</label>
          <input
            {...register("username", { required: true })}
            style={styles.input}
          />

          {/* Email */}
          <label style={styles.label}>Email address *</label>
          <input
            {...register("email", { required: true })}
            style={styles.input}
          />

          {/* Password */}
          <label style={styles.label}>Password *</label>
          <input
            {...register("password", { required: true })}
            type="password"
            style={styles.input}
          />

          {/* Radio Buttons */}
          <div style={{ marginTop: "10px", marginBottom: "18px" }}>
            <div style={styles.radioRow}>
              <input type="radio" name="role" defaultChecked style={styles.radio} />
              <span style={styles.radioText}>I am a customer</span>
            </div>

            <div style={styles.radioRow}>
              <input type="radio" name="role" style={styles.radio} />
              <span style={styles.radioText}>I am a vendor</span>
            </div>
          </div>

          {/* Privacy Policy Text */}
          <p style={styles.privacy}>
            Your personal data will be used to support your experience throughout
            this website, to manage access to your account, and for other purposes
            described in our <Link style={styles.link}>privacy policy</Link>.
          </p>

          {/* Register Button */}
          <button type="submit" style={styles.registerBtn}>
            {auth.loading ? "Creating..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ----------------------------------------------- */
/*           Perfect Matching Styles               */
/* ----------------------------------------------- */

const styles = {
  page: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    paddingTop: "60px",
  },

  card: {
    width: "460px",
    textAlign: "center",
  },

  tabs: {
    display: "flex",
    justifyContent: "center",
    gap: "35px",
    marginBottom: "25px",
  },

  activeTab: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#000",
  },

  inactiveTab: {
    fontSize: "32px",
    fontWeight: "400",
    color: "#9aa0ae",
    textDecoration: "none",
  },

  subtitle: {
    fontSize: "15px",
    color: "#555",
    marginBottom: "35px",
    lineHeight: "22px",
  },

  form: {
    textAlign: "left",
  },

  label: {
    fontSize: "15px",
    fontWeight: "600",
    display: "block",
    marginBottom: "8px",
  },

  input: {
    width: "100%",
    height: "48px",
    borderRadius: "6px",
    border: "1px solid #dcdcdc",
    paddingLeft: "12px",
    fontSize: "15px",
    marginBottom: "22px",
  },

  radioRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "8px",
  },

  radio: {
    width: "18px",
    height: "18px",
    cursor: "pointer",
  },

  radioText: {
    fontSize: "15px",
    color: "#444",
  },

  privacy: {
    fontSize: "14px",
    color: "#555",
    marginTop: "20px",
    marginBottom: "25px",
    lineHeight: "22px",
  },

  link: {
    color: "#2577ff",
    textDecoration: "none",
  },

  registerBtn: {
    width: "100%",
    height: "55px",
    background: "#5c3fbc",
    color: "#fff",
    fontSize: "17px",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};
