import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Applications – iSuivi",
  description: "Manage and monitor your job applications data.",
};

export default function MyApplications() {
  return (
    <>
      <section className="mt-2">
        <div className="flex flex-col p-4 space-y-4 bg-primary dark:bg-dark-custom border border-stroke dark:border-stroke/15 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg">My Applications</h2>
            <div className="flex justify-center items-center gap-2">
              <button className="p-2 bg-transparent border border-stroke dark:border-stroke/40 rounded-lg cursor-pointer">
                <span className="flex items-center gap-2 text-dark-custom/70 dark:text-primary/70">
                  <p className="text-xs">Filter</p>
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
              <button className="bg-tertiary hover:bg-tertiary/80 text-primary p-2 rounded-lg cursor-pointer">
                <span className="flex items-center gap-4">
                  <p className="hidden md:block text-xs">Export</p>
                  <svg
                    className="size-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="currentColor"
                      d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm4 18H6V4h7v5h5z"
                    ></path>
                  </svg>
                </span>
              </button>
              <button className="bg-tertiary hover:bg-tertiary/80 text-primary p-2 rounded-lg cursor-pointer">
                <span className="flex items-center gap-4">
                  <p className="hidden md:block text-xs">Add Job</p>
                  <svg
                    className="size-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="currentColor"
                      fillRule="evenodd"
                      clipRule="evenodd"
                    >
                      <path d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12m10-8a8 8 0 1 0 0 16a8 8 0 0 0 0-16"></path>
                      <path d="M13 7a1 1 0 1 0-2 0v4H7a1 1 0 1 0 0 2h4v4a1 1 0 1 0 2 0v-4h4a1 1 0 1 0 0-2h-4z"></path>
                    </g>
                  </svg>
                </span>
              </button>
            </div>
          </div>
          <div className="w-full overflow-x-auto rounded-t-lg">
            <table className="w-full overflow-hidden">
              <thead className="bg-stroke/40 dark:bg-dark-custom-secondary">
                <tr>
                  <th className="p-4 rounded-bl-lg text-left font-medium text-base">
                    Company
                  </th>
                  <th className="p-4 text-left font-medium text-base">
                    Position
                  </th>
                  <th className="hidden md:table-cell p-4 text-left font-medium text-base">
                    Salary
                  </th>
                  <th className="hidden md:table-cell p-4 text-left font-medium text-base">
                    Setup
                  </th>
                  <th className="hidden md:table-cell p-4 text-left font-medium text-base">
                    Date Applied
                  </th>
                  <th className="p-4 text-left font-medium text-base">
                    Status
                  </th>
                  <th className="p-4 rounded-br-lg text-left font-medium text-base">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stroke dark:border-stroke/40 dark:text-primary/80 font-normal text-sm">
                  <td className="p-4">Google</td>
                  <td className="p-4">Junior Software Engineer</td>
                  <td className="hidden md:table-cell p-4">
                    ₱20,000 - ₱40,000
                  </td>
                  <td className="hidden md:table-cell p-4">Hybrid</td>
                  <td className="hidden md:table-cell p-4">1/12/2026</td>
                  <td className="p-4">
                    <span className="px-4 py-1 bg-tertiary rounded-lg text-primary">
                      Interview
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      className="size-6 cursor-pointer hover:bg-dark-custom/30 dark:hover:bg-primary/20 rounded-lg"
                      aria-label="Toggle actions"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fill="none"
                          stroke="currentColor"
                          strokeLinejoin="round"
                          strokeWidth={3.75}
                          d="M12.01 12v.01H12V12zm7 0v.01H19V12zm-14 0v.01H5V12z"
                        ></path>
                      </svg>
                    </button>
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td>
                    <div className="flex items-center gap-1 pt-4 text-dark-custom/70 dark:text-primary">
                      <button className="size-6 rotate-90 cursor-pointer">
                        <svg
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
                      </button>
                      <p className="font-medium text-sm">Page 1</p>
                      <button className="size-6 -rotate-90 cursor-pointer">
                        <svg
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
                      </button>
                    </div>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
