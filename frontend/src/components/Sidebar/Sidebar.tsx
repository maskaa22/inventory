import NavigationMenu from "../NavigationMenu/NavigationMenu";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar__logo">
        {/* Logo */}
      </div>

      <nav className="sidebar__navigation">
        <NavigationMenu/>
      </nav>
    </aside>
  );
};

export default Sidebar;