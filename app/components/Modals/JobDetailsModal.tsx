export default function JobDetailsModal() {
  return (
    <div className="fixed inset-0 z-99 flex items-center px-4 bg-dark-custom/70 backdrop-blur-sm">
      <div className="w-full md:max-w-lg md:mx-auto flex flex-col p-4 md:p-6 bg-primary dark:bg-dark-custom border border-stroke dark:border-stroke/15 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-dark-custom/70 dark:text-primary/70 text-sm">
            Amazon
          </h2>
          <button
            className="w-4.5 h-6 text-dark-custom dark:text-primary cursor-pointer"
            aria-label="Close job details modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
              <path
                fill="currentColor"
                d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7L86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256L41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3l105.4 105.3c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256z"
              ></path>
            </svg>
          </button>
        </div>
        <div className="flex flex-col justify-start space-y-2 mb-4">
          <h3 className="font-medium text-lg">Junior Software Developer</h3>
          <div className="flex items-center gap-2 text-dark-custom/70 dark:text-primary/70">
            <p className="text-sm">BGC, Taguig</p>
            <p className="text-sm">Full-time</p>
            <p className="text-sm">Hybrid</p>
          </div>
          <p className="text-dark-custom/70 dark:text-primary/70 text-sm">
            ₱20,000 - ₱40,000
          </p>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-blue-custom rounded-lg">
              <p className="text-primary text-sm">Applied</p>
            </span>
            <p className="text-dark-custom/70 dark:text-primary/70 text-sm">
              Jan. 12, 2026
            </p>
            <span className="flex items-center gap-1 text-dark-custom/70 dark:text-primary/70">
              <svg
                className="w-4.5 h-3.5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="m9 15l6-6m-4-3l.463-.536a5 5 0 0 1 7.071 7.072L18 13m-5 5l-.397.534a5.07 5.07 0 0 1-7.127 0a4.97 4.97 0 0 1 0-7.071L6 11"
                ></path>
              </svg>
              <a
                href="#"
                target="_blank"
                className="hover:text-purple-500 text-sm"
              >
                Link
              </a>
            </span>
          </div>
        </div>
        <div className="mb-4 h-40 overflow-auto">
          <p className="text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce
            finibus orci et malesuada aliquam. Mauris felis nulla, viverra
            placerat scelerisque vel, varius sit amet eros. Pellentesque laoreet
            elementum risus id malesuada. Phasellus non enim accumsan, posuere
            nisi ac, facilisis mauris. Vestibulum ante ipsum primis in faucibus
            orci luctus et ultrices posuere cubilia curae; Orci varius natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
          </p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <button className="w-full flex justify-center items-center bg-tertiary hover:bg-tertiary/80 rounded-lg cursor-pointer">
            <p className="py-1.5 text-primary text-sm">Edit Job Details</p>
          </button>
          <button className="w-full flex justify-center items-center bg-red-custom hover:bg-red-custom/80 rounded-lg cursor-pointer">
            <p className="py-1.5 text-primary text-sm">
              Delete Job Application
            </p>
          </button>
          <button className="w-full flex justify-center items-center bg-transparent hover:bg-dark-custom/20 dark:hover:bg-primary/15 rounded-lg cursor-pointer">
            <p className="py-1.5 text-dark-custom/70 dark:text-primary/70 text-sm">
              Cancel
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
