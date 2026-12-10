import { Outlet } from "react-router-dom";
import "./Layout.css";
import Sidebar from "../components/Sidebar/Sidebar";

const Layout = () => {
  return (
    <div className="main-layout">
      <header className="main-layout__header">{/* TopMenu */}</header>

      <div className="main-layout__body">
        <Sidebar/>

        <main className="main-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
