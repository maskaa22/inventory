import { NavLink } from "react-router-dom";
import { ORDERS, PRODUCTS } from "../../constants";
import "./NavigationMenu.css";

const NavigationMenu = () => {
  return (
    <nav className="navigation-menu">
      <NavLink to={`/${ORDERS}`} className="navigation-menu__link">
        Приход
      </NavLink>

      <NavLink to="/groups" className="navigation-menu__link">
        Группы
      </NavLink>
      <NavLink to={`/${PRODUCTS}`} className="navigation-menu__link">
        Продукти
      </NavLink>

      <NavLink to="/users" className="navigation-menu__link">
        Пользователи
      </NavLink>
      <NavLink to="/settings" className="navigation-menu__link">
        Настройки
      </NavLink>
    </nav>
  );
};

export default NavigationMenu;
