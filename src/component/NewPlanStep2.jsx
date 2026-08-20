import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import step2Illustration from "../assets/Online calendar-bro_1.png";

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

const PlusIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
  >
    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
  </svg>
);

let nextId = 2;

export default function NewPlanStep2() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const weekName = state?.weekName ?? "";

  const [plans, setPlans] = useState([
    {
      id: 1,
      name: "",
      priority: "",
      dueDate: "",
    },
  ]);

  const updatePlan = (id, field, value) => {
    setPlans((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const addPlan = () => {
    setPlans((prev) => [
      ...prev,
      {
        id: nextId++,
        name: "",
        priority: "",
        dueDate: "",
      },
    ]);
  };

  const handleNext = () => {
    navigate("/new-plan/review", {
      state: {
        weekName,
        plans,
      },
    });
  };

  return (
    <div className="flex h-full flex-col gap-4 rounded-2xl bg-white p-1">
      {/* Header */}
      <div className="rounded-xl bg-gradient-to-r from-[#0B3A82] to-[#1E58AE] px-6 py-5 text-white">
        <h1 className="text-lg font-semibold">Good Morning, Oluwaseun</h1>

        <p className="text-sm text-blue-100">Let's Plan your Week Together !</p>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 items-start justify-between gap-8 rounded-xl bg-[#EAF1FB] px-8 py-8">
        {/* Form */}
        <div className="w-full max-w-md">
          <h2 className="text-lg font-semibold text-gray-900">
            What are your plans for this week ? 🕐
          </h2>

          <div className="mt-5 flex flex-col gap-5">
            {plans.map((plan, index) => (
              <div key={plan.id}>
                {/* Plan Header */}
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-800">
                    Plan {index + 1}
                  </span>

                  {index === plans.length - 1 && (
                    <button
                      type="button"
                      onClick={addPlan}
                      className="flex items-center gap-1 rounded-md border border-[#0B3A82] px-3 py-1 text-xs font-semibold text-[#0B3A82] transition-colors hover:bg-[#0B3A82] hover:text-white"
                    >
                      <PlusIcon />
                      Add New
                    </button>
                  )}
                </div>

                {/* Plan Inputs */}
                <div className="flex flex-col gap-3">
                  {/* Name */}
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-gray-500">
                      Name
                    </span>

                    <input
                      type="text"
                      value={plan.name}
                      onChange={(e) =>
                        updatePlan(plan.id, "name", e.target.value)
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-[#2E63B8] focus:ring-2 focus:ring-[#2E63B8]/20"
                    />
                  </label>

                  {/* Priority */}
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-gray-500">
                      Priority
                    </span>

                    <select
                      value={plan.priority}
                      onChange={(e) =>
                        updatePlan(plan.id, "priority", e.target.value)
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-[#2E63B8] focus:ring-2 focus:ring-[#2E63B8]/20"
                    >
                      <option value="">Select priority</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </label>

                  {/* Due Date */}
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-gray-500">
                      Due date
                    </span>

                    <input
                      type="date"
                      value={plan.dueDate}
                      onChange={(e) =>
                        updatePlan(plan.id, "dueDate", e.target.value)
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-[#2E63B8] focus:ring-2 focus:ring-[#2E63B8]/20"
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            className="mt-6 flex items-center gap-2 rounded-lg bg-[#0B3A82] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A3272]"
          >
            Next
            <ArrowIcon />
          </button>
        </div>

        {/* Illustration */}
        <div className="hidden shrink-0 md:block">
          <img
            src={step2Illustration}
            alt="Weekly plans illustration"
            className="w-full max-w-xs"
          />
        </div>
      </div>

      {/* Step Indicator */}
      <p className="pb-2 pr-4 text-right text-xs text-gray-500">Step 2/3</p>
    </div>
  );
}
