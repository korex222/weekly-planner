const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="lucide lucide-search-icon lucide-search"
  >
    <path d="m21 21-4.34-4.34" />
    <circle cx="11" cy="11" r="8" />
  </svg>
);

const BellIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" strokeLinecap="round" />
  </svg>
);

export default function Topbar(props) {
  const userName = props.userName || "Korede";
  const initial = userName[0].toUpperCase();

  return (
    <header className="flex h-16 items-center justify-between bg-[#0B3A82] px-6">
      <span className="font-serif text-2xl italic tracking-wide text-[#E8A33D]">
        7DP
      </span>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Search"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B3A82] transition-opacity hover:opacity-90"
        >
          <SearchIcon />
        </button>
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B3A82] transition-opacity hover:opacity-90"
        >
          <BellIcon />
        </button>
        <div className="flex items-center gap-2 rounded-full bg-[#2E63B8] py-1 pl-4 pr-1 text-sm font-medium text-white">
          <span>{userName}</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8A33D] text-xs font-bold text-[#0B3A82]">
            {initial}
          </span>
        </div>
      </div>
    </header>
  );
}
