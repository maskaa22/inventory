import { useEffect, useState } from "react";
import "./TopMenu.css";

const TopMenu = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const formatMonth = (date: Date) => {
    return date.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  return (
    <header className="top-menu">
      <div className="top-menu__logo">
        <div className="top-menu__logo-icon">◆</div>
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
        <span className="top-menu__today">Today</span>

        <div className="top-menu__date-info">
          <span className="top-menu__date-info-data">
            <strong>{currentDate.getDate()}</strong> {formatMonth(currentDate)},{" "}
            {currentDate.getFullYear()}{" "}
          </span>

          <span className="top-menu__date-info-time">
            <span className="top-menu__clock-icon">◆</span>
            {formatTime(currentDate)}
          </span>
        </div>
      </div>

      <div className="top-menu__sessions"></div>
    </header>
  );
};

export default TopMenu;
