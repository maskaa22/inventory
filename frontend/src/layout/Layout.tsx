import { Outlet } from "react-router-dom";
import "./Layout.css";
import Sidebar from "../components/Sidebar/Sidebar";
import TopMenu from "../components/TopMenu/TopMenu";

const Layout = () => {
  return (
    <div className="main-layout">
      <TopMenu />

      <div className="main-layout__body">
        <Sidebar />

        <main className="main-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
