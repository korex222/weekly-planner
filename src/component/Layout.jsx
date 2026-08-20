import { Outlet } from "react-router-dom";
import Topbar from "./Topbar";
import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <div style={{ height: "100vh", backgroundColor: "#F4F7FC" }}>
      <Topbar />

      <div
        style={{
          width: "224px",
          position: "fixed",
          top: "64px",
          bottom: 0,
          left: 0,
        }}
      >
        <Sidebar />
      </div>

      <main
        style={{
          marginLeft: "224px",
          padding: "16px",
          overflowY: "auto",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}
