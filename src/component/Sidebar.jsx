import { NavLink } from "react-router-dom";

// Each icon is just a small SVG picture, one per link
const HomeIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PlusIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
  </svg>
);

const GridIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

const UserIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6" strokeLinecap="round" />
  </svg>
);

const LogoutIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 17l5-5-5-5M21 12H9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Every link gets this same style, active or not.
// When NavLink is on the current page, "isActive" turns true and it gets a lighter highlight.
const linkStyle = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
    isActive
      ? "bg-[#2E63B8] text-white"
      : "text-blue-100 hover:bg-[#1A4B96] hover:text-white"
  }`;

export default function Sidebar() {
  return (
    <aside className="flex h-full w-56 flex-col justify-between px-3 py-4">
      {/* Navigation links */}
      <nav className="flex flex-col gap-1 rounded-xl bg-[#0F3A82] p-3">
        <NavLink to="/" end className={linkStyle}>
          <HomeIcon />
          Home
        </NavLink>

        <NavLink to="/new-plan" className={linkStyle}>
          <PlusIcon />
          New Plan
        </NavLink>

        <NavLink to="/plans" className={linkStyle}>
          <GridIcon />
          Plans
        </NavLink>

        <NavLink to="/profile" className={linkStyle}>
          <UserIcon />
          Profile
        </NavLink>
      </nav>

      {/* Log out button, sits at the bottom because of justify-between above */}
      <button
        type="button"
        className="flex items-center justify-center gap-2 rounded-lg bg-[#D9483D] px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C43C32]"
      >
        <LogoutIcon />
        Log Out
      </button>
    </aside>
  );
}
