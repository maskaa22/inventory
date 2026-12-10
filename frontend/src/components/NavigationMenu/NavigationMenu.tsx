import { NavLink } from "react-router-dom";
import { ORDERS, PRODUCTS } from "../../constants";
import "./NavigationMenu.css";

const NavigationMenu = () => {
  return (
    <nav className="navigation-menu">
      <NavLink
        to={`/${ORDERS}`}
        className={({ isActive }) =>
          isActive
            ? "navigation-menu__link navigation-menu__link--active"
            : "navigation-menu__link"
        }
      >
        Приход
      </NavLink>

      <NavLink
        to="/groups"
        className={({ isActive }) =>
          isActive
            ? "navigation-menu__link navigation-menu__link--active"
            : "navigation-menu__link"
        }
      >
        Группы
      </NavLink>
      <NavLink
        to={`/${PRODUCTS}`}
        className={({ isActive }) =>
          isActive
            ? "navigation-menu__link navigation-menu__link--active"
            : "navigation-menu__link"
        }
      >
        Продукти
      </NavLink>

      <NavLink
        to="/users"
        className={({ isActive }) =>
          isActive
            ? "navigation-menu__link navigation-menu__link--active"
            : "navigation-menu__link"
        }
      >
        Пользователи
      </NavLink>
      <NavLink
        to="/settings"
        className={({ isActive }) =>
          isActive
            ? "navigation-menu__link navigation-menu__link--active"
            : "navigation-menu__link"
        }
      >
        Настройки
      </NavLink>
    </nav>
  );
};

export default NavigationMenu;
