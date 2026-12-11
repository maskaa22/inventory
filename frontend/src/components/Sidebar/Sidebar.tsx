import NavigationMenu from "../NavigationMenu/NavigationMenu";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar__user">
        <img
          className="sidebar__user-photo"
          src="/images/user.jpg"
          alt="User profile"
        />

        <button className="sidebar__settings" type="button">
          ⚙
        </button>
      </div>

      <NavigationMenu />
    </aside>
  );
};

export default Sidebar;
