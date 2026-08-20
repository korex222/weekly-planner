import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PersonalTimeIllustration from "./PersonalTimeIllustration";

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

const SparkleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
  </svg>
);

const suggestions = [
  "Evening walk & music",
  "Read for 30 minutes",
  "Call a friend or family",
  "Guitar practice",
  "Quiet time with a hobby",
];

export default function NewPlanStep3() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const weekName = state?.weekName ?? "";
  const plans = state?.plans ?? [];

  const [personalTime, setPersonalTime] = useState("");

  const handleSuggest = () => {
    const random = suggestions[Math.floor(Math.random() * suggestions.length)];
    setPersonalTime(random);
  };

  const handleGenerate = () => {
    navigate("/plans", { state: { weekName, plans, personalTime } });
  };

  return (
    <div className="flex h-full flex-col gap-4 rounded-2xl bg-white p-1">
      <div className="rounded-xl bg-gradient-to-r from-[#0B3A82] to-[#1E58AE] px-6 py-5 text-white">
        <h1 className="text-lg font-semibold">Good Morning, Oluwaseun</h1>
        <p className="text-sm text-blue-100">Let's Plan your Week Together !</p>
      </div>

      <div className="flex flex-1 items-center justify-between gap-8 rounded-xl bg-[#EAF1FB] px-8 py-8">
        <div className="w-full max-w-md">
          <h2 className="text-lg font-semibold text-gray-900">
            Personal Time 😊
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            "Scheduling personal time is important for maintaining work-life
            balance" lets set one for you.
          </p>

          <div className="relative mt-4">
            <input
              type="text"
              value={personalTime}
              onChange={(e) => setPersonalTime(e.target.value)}
              placeholder=""
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 pr-10 text-sm text-gray-800 outline-none focus:border-[#2E63B8] focus:ring-2 focus:ring-[#2E63B8]/20"
            />
            {personalTime && (
              <button
                type="button"
                onClick={() => setPersonalTime("")}
                aria-label="Clear"
                className="absolute right-3 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-gray-800 text-white"
              >
                <CloseIcon />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleSuggest}
            className="mt-3 flex items-center gap-2 rounded-lg bg-[#0B3A82] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0A3272]"
          >
            Suggest for me
            <SparkleIcon />
          </button>

          <div className="mt-4 rounded-lg bg-white p-4 text-sm text-gray-600 shadow-sm">
            On tapping on generate your personalized weekly planner will be
            created to suit your needs
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            className="mt-6 flex items-center gap-2 rounded-lg bg-[#0B3A82] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A3272]"
          >
            Generate
            <ArrowIcon />
          </button>
        </div>

        <div className="hidden shrink-0 md:block">
          <PersonalTimeIllustration />
        </div>
      </div>

      <p className="pb-2 pr-4 text-right text-xs text-gray-500">Step 3/3</p>
    </div>
  );
}
