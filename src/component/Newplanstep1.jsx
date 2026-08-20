import { useState } from "react";
import { useNavigate } from "react-router-dom";
import step1Illustration from "../assets/Schedule-amico 1 (2).png";

const CloseIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
  >
    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
  </svg>
);

const ArrowIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
  >
    <path
      d="M5 12h14M13 6l6 6-6 6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function NewPlanStep1({ userName = "Oluwaseun" }) {
  const [weekName, setWeekName] = useState("");
  const navigate = useNavigate();

  const handleNext = () => {
    if (!weekName.trim()) return;
    navigate("/new-plan/days", { state: { weekName } });
  };

  return (
    <div className="flex h-full flex-col gap-4 rounded-2xl bg-white p-1">
      <div className="rounded-xl bg-gradient-to-r from-[#0B3A82] to-[#1E58AE] px-6 py-5 text-white">
        <h1 className="text-lg font-semibold">Good Morning, {userName}</h1>
        <p className="text-sm text-blue-100">Let's Plan your Week Together !</p>
      </div>

      <div className="flex flex-1 items-center justify-between gap-8 rounded-xl bg-[#EAF1FB] px-8 py-8">
        <div className="w-full max-w-md">
          <h2 className="text-lg font-semibold text-gray-900">
            Name your Week 😊
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Give your weekly plans a name, e.g. RUNACOSS planing quarterly
            roadmap...
          </p>

          <div className="relative mt-4">
            <input
              type="text"
              value={weekName}
              onChange={(e) => setWeekName(e.target.value)}
              placeholder=""
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 pr-10 text-sm text-gray-800 outline-none focus:border-[#2E63B8] focus:ring-2 focus:ring-[#2E63B8]/20"
            />
            {weekName && (
              <button
                type="button"
                onClick={() => setWeekName("")}
                aria-label="Clear"
                className="absolute right-3 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-gray-800 text-white"
              >
                <CloseIcon />
              </button>
            )}
          </div>

          <div className="mt-4 rounded-lg bg-white p-4 text-sm text-gray-600 shadow-sm">
            This is where all your all your content for the set week lives.
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={!weekName.trim()}
            className="mt-6 flex items-center gap-2 rounded-lg bg-[#0B3A82] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A3272] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
            <ArrowIcon />
          </button>
        </div>

        <div className="hidden shrink-0 md:block">
          <img
            src={step1Illustration}
            alt="Weekly planner illustration"
            className="w-full max-w-xs"
          />
        </div>
      </div>

      <p className="pb-2 pr-4 text-right text-xs text-gray-500">Step 1/3</p>
    </div>
  );
}
