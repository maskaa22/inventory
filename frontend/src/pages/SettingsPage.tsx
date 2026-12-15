import { useDispatch, useSelector } from "react-redux";
import "./Styles.css";
import type { AppDispatch, RootState } from "../redux/store";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/auth/operations";
import { useState } from "react";
import { EN, RU } from "../constants";

const SettingsPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem("language");

    if (savedLanguage === RU || savedLanguage === EN) {
      return savedLanguage;
    }

    localStorage.setItem("language", RU);
    return RU;
  });

  const { loading } = useSelector((state: RootState) => state.auth);

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleLanguageChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const newLanguage = event.target.value;

    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
  };

  return (
    <div className="container">
      <h1 className="settings-card__title">Settings</h1>

      <div className="d-flex align-items-center justify-content-between gap-3">
        <div className="card shadow-sm p-4 w-50">
          <h2 className="h5 mb-3 ">Язык</h2>

          <select
            className="form-select"
            value={language}
            onChange={handleLanguageChange}
          >
            <option value={RU}>Русский</option>
            <option value={EN}>English</option>
          </select>
        </div>

        <div className="card shadow-sm p-4 w-50">
          <h2 className="h5 mb-3">Аккаунт</h2>

          <button
            type="button"
            className="btn text-white"
            style={{ backgroundColor: "#7cb342", borderColor: "#7cb342" }}
            onClick={handleLogout}
            disabled={loading}
          >
            Выход
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
