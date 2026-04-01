import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AlertMessage from "../../components/AlertMessage";
import { loginUser } from "../../api/authApi";
import useAuth from "../../hooks/useAuth";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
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
      const response = await loginUser(form);
      login(response.data);
      setFeedback({ type: "success", message: response.message });

      if (response.data.role === "USER") {
        navigate("/orders");
      } else if (response.data.role === "OWNER") {
        navigate("/owner");
      } else {
        navigate("/admin");
      }
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.response?.data?.message || "Login failed"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-wrapper">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        <p>Login to place orders, manage your restaurant, or monitor the platform.</p>
        <AlertMessage type={feedback.type} message={feedback.message} />
        <form className="form-grid" onSubmit={handleSubmit}>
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
          <button className="button" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
        <p>
          Need an account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </section>
  );
};

export default LoginPage;
