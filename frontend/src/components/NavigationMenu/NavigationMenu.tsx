import { NavLink } from "react-router-dom";
import { ORDERS, PRODUCTS } from "../../constants";
import "./NavigationMenu.css";
import { useTranslation } from "react-i18next";

const NavigationMenu = () => {
  const { t } = useTranslation();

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
        {t("menu.orders")}
      </NavLink>

      <NavLink
        to="/groups"
        className={({ isActive }) =>
          isActive
            ? "navigation-menu__link navigation-menu__link--active"
            : "navigation-menu__link"
        }
      >
        {t("menu.groups")}
      </NavLink>
      <NavLink
        to={`/${PRODUCTS}`}
        className={({ isActive }) =>
          isActive
            ? "navigation-menu__link navigation-menu__link--active"
            : "navigation-menu__link"
        }
      >
        {t("menu.products")}
      </NavLink>

      <NavLink
        to="/users"
        className={({ isActive }) =>
          isActive
            ? "navigation-menu__link navigation-menu__link--active"
            : "navigation-menu__link"
        }
      >
        {t("menu.users")}
      </NavLink>
      <NavLink
        to="/settings"
        className={({ isActive }) =>
          isActive
            ? "navigation-menu__link navigation-menu__link--active"
            : "navigation-menu__link"
        }
      >
        {t("menu.settings")}
      </NavLink>
    </nav>
  );
};

export default NavigationMenu;
