import { useEffect, useState } from "react";
import "./TopMenu.css";
import { formatMonth, formatTime } from "../../utils/formatDate";
import { socket } from "../../services/socket";

const TopMenu = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeSessions, setActiveSessions] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    socket.connect();

    socket.on("activeSessions", (count: number) => {
      setActiveSessions(count);
    });

    return () => {
      socket.off("activeSessions");
      socket.disconnect();
    };
  }, []);

  return (
    <header className="top-menu">
      <div className="top-menu__logo">
        <div className="top-menu__logo-icon">
          <img src="/logo.svg" alt="Inventory" />
        </div>
        <div className="top-menu__logo-text">INVENTORY</div>
      </div>

      <div className="top-menu__search">
        <input
          type="search"
          placeholder="Поиск"
          className="top-menu__search-input"
        />
      </div>

      <div className="top-menu__date">
        <span className="top-menu__today">
          {currentDate
            .toLocaleDateString("ru-RU", { weekday: "long" })
            .charAt(0)
            .toUpperCase() +
            currentDate
              .toLocaleDateString("ru-RU", { weekday: "long" })
              .slice(1)}
        </span>

        <div className="top-menu__date-info d-flex align-items-center gap-3">
          <span className="top-menu__date-info-data">
            <strong>{currentDate.getDate()}</strong> {formatMonth(currentDate)},{" "}
            {currentDate.getFullYear()}{" "}
          </span>

          <span className="top-menu__date-info-time d-flex align-items-center gap-1">
            <span className="top-menu__clock-icon">
              <img src="/clock.svg" alt="Inventory" />
            </span>
            {formatTime(currentDate)}
          </span>
        </div>
      </div>

      <div className="top-menu__sessions">
        <span>Активные сессии:</span>
        <strong>{activeSessions}</strong>
      </div>
    </header>
  );
};

export default TopMenu;
