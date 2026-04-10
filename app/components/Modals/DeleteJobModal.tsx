export default function DeleteJobModal() {
  return (
    <div className="fixed inset-0 z-99 flex items-center px-4 bg-dark-custom/70 backdrop-blur-sm">
      <div className="w-full md:max-w-96 md:mx-auto flex flex-col p-4 bg-primary dark:bg-dark-custom border border-stroke dark:border-stroke/15 rounded-lg">
        <div className="flex justify-end items-center">
          <button
            className="w-4.5 h-6 flex justify-center items-center text-dark-custom dark:text-primary cursor-pointer"
            aria-label="Close delete job modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
              <path
                fill="currentColor"
                d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7L86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256L41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3l105.4 105.3c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256z"
              ></path>
            </svg>
          </button>
        </div>
        <div className="flex flex-col justify-center items-center">
          <span className="size-8 px-2 py-1.5 mb-3 bg-dark-custom/10 dark:bg-stroke/20 rounded-lg text-red-custom">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
              <path
                fill="currentColor"
                d="M135.2 17.7C140.6 6.8 151.7 0 163.8 0h120.4c12.1 0 23.2 6.8 28.6 17.7L320 32h96c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 96 0 81.7 0 64s14.3-32 32-32h96zM32 128h384v320c0 35.3-28.7 64-64 64H96c-35.3 0-64-28.7-64-64zm96 64c-8.8 0-16 7.2-16 16v224c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16m96 0c-8.8 0-16 7.2-16 16v224c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16m96 0c-8.8 0-16 7.2-16 16v224c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16"
              ></path>
            </svg>
          </span>
          <h2 className="mb-2 font-medium text-lg">Delete Job Application?</h2>
          <h3 className="mb-6 text-dark-custom/70 dark:text-primary/70 text-sm">
            Are you sure you want to delete this job?
          </h3>
          <div className="w-full flex justify-center items-center gap-4">
            <button className="w-30 flex justify-center items-center py-1.5 bg-dark-custom dark:bg-stroke/20 hover:bg-dark-custom/80 hover:dark:bg-stroke/10 rounded-lg cursor-pointer">
              <p className="text-primary text-sm">Cancel</p>
            </button>
            <button className="w-30 flex justify-center py-1.5 bg-red-custom hover:bg-red-custom/80 rounded-lg cursor-pointer">
              <p className="text-primary text-sm">Confirm</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
