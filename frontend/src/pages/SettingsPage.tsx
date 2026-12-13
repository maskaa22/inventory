import { useDispatch } from "react-redux";
import "./Styles.css";
import type { AppDispatch } from "../redux/store";
import { useNavigate } from "react-router-dom";
import { clearAuth } from "../redux/auth/slice";

const SettingsPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(clearAuth());
    navigate("/login", { replace: true });
  };

  return (
    <div className="container">
      <h1 className="settings-card__title">Settings</h1>

      <div className="d-flex align-items-center justify-content-between gap-3">
        <div className="card shadow-sm p-4 w-50">
          <h2 className="h5 mb-3 ">Язык</h2>

          <select className="form-select" defaultValue="en">
            <option value="en">English</option>
            <option value="ru">Русский</option>
          </select>
        </div>

        <div className="card shadow-sm p-4 w-50">
          <h2 className="h5 mb-3">Аккаунт</h2>

          <button
            type="button"
            className="btn text-white"
            style={{ backgroundColor: "#7cb342", borderColor: "#7cb342" }}
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
