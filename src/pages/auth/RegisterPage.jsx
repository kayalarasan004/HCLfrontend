import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AlertMessage from "../../components/AlertMessage";
import { registerOwner, registerUser } from "../../api/authApi";
import useAuth from "../../hooks/useAuth";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER"
  });
  const [feedback, setFeedback] = useState({ type: "success", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setFeedback({ type: "success", message: "" });

    try {
      const apiCall = form.role === "OWNER" ? registerOwner : registerUser;
      const response = await apiCall({
        name: form.name,
        email: form.email,
        password: form.password
      });

      login(response.data);
      setFeedback({ type: "success", message: response.message });
      navigate(form.role === "OWNER" ? "/owner" : "/orders");
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Registration failed"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-wrapper">
      <div className="auth-card">
        <h1>Create Your Account</h1>
        <p>Customers can order food. Owners can manage a restaurant after signup.</p>
        <AlertMessage type={feedback.type} message={feedback.message} />
        <form className="form-grid" onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="USER">Customer</option>
            <option value="OWNER">Restaurant Owner</option>
          </select>
          <button className="button" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
};

export default RegisterPage;
