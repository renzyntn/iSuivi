export default function AddJobModal() {
  return (
    <div className="fixed inset-0 z-99 flex items-center px-4 bg-dark-custom/70 backdrop-blur-sm">
      <div className="w-full md:max-w-lg md:mx-auto flex flex-col p-4 md:p-6 bg-primary dark:bg-dark-custom border border-stroke dark:border-stroke/15 rounded-lg">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-semibold text-xl">Add Job</h2>
          <button
            className="w-4.5 h-6 text-dark-custom dark:text-primary cursor-pointer"
            aria-label="Close add job modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
              <path
                fill="currentColor"
                d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7L86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256L41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3l105.4 105.3c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256z"
              ></path>
            </svg>
          </button>
        </div>
        <form className="w-full flex flex-col space-y-4">
          <div className="space-y-2">
            <label className="block font-medium text-base" htmlFor="url">
              Job Link
            </label>
            <input
              className="w-full px-4 py-2 border border-stroke dark:border-stroke/15 rounded-lg focus:outline-dark-custom/50 text-sm"
              type="url"
              id="url"
              placeholder="Paste job link here"
              required
            />
          </div>
          <div className="grid grid-cols-2 space-y-4 gap-x-6">
            <div className="space-y-2">
              <label className="block font-medium text-base" htmlFor="text">
                Job Title
              </label>
              <input
                className="w-full px-4 py-2 border border-stroke dark:border-stroke/15 rounded-lg focus:outline-dark-custom/50 text-sm"
                type="text"
                id="title"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block font-medium text-base">Company</label>
              <input
                className="w-full px-4 py-2 border border-stroke dark:border-stroke/15 rounded-lg focus:outline-dark-custom/50 text-sm"
                type="text"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block font-medium text-base">
                Job Location
              </label>
              <input
                className="w-full px-4 py-2 border border-stroke dark:border-stroke/15 rounded-lg focus:outline-dark-custom/50 text-sm"
                type="text"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block font-medium text-base">
                Salary Range
              </label>
              <div className="w-full flex justify-between items-center px-4 py-2 border border-stroke dark:border-stroke/15 rounded-lg focus:outline-dark-custom/50 text-dark-custom/70 dark:text-primary/70">
                <p className="text-sm">0 - 10,000</p>
                <svg
                  className="size-6"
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
              </div>
            </div>
            <div className="space-y-2">
              <label className="block font-medium text-base">Job Type</label>
              <div className="flex flex-wrap gap-1 accent-tertiary">
                <label className="flex items-center gap-1 text-xs">
                  <input type="radio" name="job-type" value="full-time" />
                  Full-time
                </label>
                <label className="flex items-center gap-1 text-xs">
                  <input type="radio" name="job-type" value="part-time" />
                  Part-time
                </label>
                <label className="flex items-center gap-1 text-xs">
                  <input type="radio" name="job-type" value="contract-time" />
                  Contract
                </label>
              </div>
            </div>
            <div className="space-y-2">
              <label className="block font-medium text-base">
                Date Applied
              </label>
              <input
                className="w-full px-4 py-2 border border-stroke dark:border-stroke/15 rounded-lg focus:outline-dark-custom/50 text-dark-custom/70 dark:text-primary/70 text-sm"
                type="date"
                placeholder="MM/DD/YY"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block font-medium text-base">Job Setup</label>
              <div className="flex flex-wrap gap-1 accent-tertiary">
                <label className="flex items-center gap-1 text-xs">
                  <input type="radio" name="job-setup" value="onsite" />
                  Onsite
                </label>
                <label className="flex items-center gap-1 text-xs">
                  <input type="radio" name="job-setup" value="remote" />
                  Remote
                </label>
                <label className="flex items-center gap-1 text-xs">
                  <input type="radio" name="job-setup" value="hybrid" />
                  Hybrid
                </label>
              </div>
            </div>
            <div className="space-y-2">
              <label className="block font-medium text-base">Status</label>
              <div className="w-full flex justify-between items-center px-4 py-2 border border-stroke dark:border-stroke/15 rounded-lg focus:outline-dark-custom/50 text-dark-custom/70">
                <p className="text-sm">Applied</p>
                <svg
                  className="size-6"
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
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <label className="block font-medium text-base">Job Title</label>
            <textarea
              className="w-full min-h-15 px-2 py-2 border border-stroke dark:border-stroke/15 rounded-lg focus:outline-dark-custom/50 text-sm resize-none"
              required
            />
          </div>
          <div className="flex justify-end items-center gap-2">
            <button className="bg-dark-custom dark:bg-stroke/25 hover:bg-dark-custom/80 hover:dark:bg-stroke/10 rounded-lg px-4 py-2 cursor-pointer">
              <p className="text-primary font-medium text-sm">Cancel</p>
            </button>
            <button
              className="bg-tertiary hover:bg-tertiary/80 rounded-lg px-6 py-2 cursor-pointer"
              type="submit"
            >
              <p className="text-primary font-medium text-sm">Save</p>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
