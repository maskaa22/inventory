import { Outlet, useLocation } from "react-router-dom";
import "./Layout.css";
import Sidebar from "../components/Sidebar/Sidebar";
import TopMenu from "../components/TopMenu/TopMenu";

const Layout = () => {

  const location = useLocation();

  return (
    <div className="main-layout">
      <TopMenu />

      <div className="main-layout__body">
        <Sidebar />

        <main className="main-layout__content">
          <div className="page-transition" key={location.pathname}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
