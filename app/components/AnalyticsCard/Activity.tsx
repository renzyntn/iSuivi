"use client";
import Chart from "./Chart/Chart";

export default function Activity() {
  return (
    <div className="w-full flex flex-col p-4 bg-primary dark:bg-dark-custom border border-stroke dark:border-stroke/15 rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-lg">Activity</h2>
        <button className="p-2 bg-transparent border border-stroke dark:border-stroke/40 rounded-lg cursor-pointer">
          <span className="flex items-center gap-2 text-dark-custom/70 dark:text-primary/70">
            <p className="text-xs">October</p>
            <svg
              className="size-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="m7 10l5 5m0 0l5-5"
              ></path>
            </svg>
          </span>
        </button>
      </div>
      <Chart />
    </div>
  );
}
