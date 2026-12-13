import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { SubmitEvent } from "react";
import type { AppDispatch, RootState } from "../redux/store";
import { login } from "../redux/auth/operations";
import { useNavigate } from "react-router-dom";
import "./AuthPages.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { user, loading, error } = useSelector(
    (state: RootState) => state.auth,
  );

  console.log("Auth user:", user);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    dispatch(login({ email, password })).then(() => navigate("/orders"));
  };

  return (
    <main className="container d-flex justify-content-center align-items-center min-vh-100">
      <div
        className="card shadow-sm p-4"
        style={{ width: "100%", maxWidth: "420px" }}
      >
        <div className="login-page__logo">
          <div className="login-page__logo-icon">
            <img src="/logo.svg" alt="Inventory" />
          </div>
          <div className="login-page__logo-text">INVENTORY</div>
        </div>

        <h1 className="h3 text-center mb-4">Вход</h1>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Почта
            </label>
            <input
              id="email"
              type="email"
              className="form-control"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Пароль
            </label>
            <input
              id="password"
              type="password"
              className="form-control"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{
              backgroundColor: "#7cb342",
              borderColor: "#7cb342",
              color: " #fff ",
            }}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Ввойти"}
          </button>

          <p className="mt-3">
            Нет аккаунта?{" "}
            <button
              type="button"
              className="btn btn-link p-0"
              style={{
                color: "#7cb342",
                textDecoration: "none",
              }}
              onClick={() => navigate("/register")}
            >
              Зарегистрироваться
            </button>
          </p>
        </form>
      </div>
    </main>
  );
};

export default LoginPage;
