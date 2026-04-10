export default function SignOutModal() {
  return (
    <div className="fixed inset-0 z-99 flex items-center px-4 bg-dark-custom/70 backdrop-blur-sm">
      <div className="w-full md:max-w-96 md:mx-auto flex flex-col p-4 bg-primary dark:bg-dark-custom border border-stroke dark:border-stroke/15 rounded-lg">
        <div className="flex justify-end items-center">
          <button
            className="w-4.5 h-6 flex justify-center items-center text-dark-custom dark:text-primary cursor-pointer"
            aria-label="Close sign out modal"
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
          <span className="px-2 py-2 mb-3 bg-dark-custom/10 dark:bg-stroke/20 rounded-lg text-tertiary">
            <svg
              className="size-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <path
                fill="currentColor"
                d="m377.9 105.9l122.8 122.8c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9V320H192c-17.7 0-32-14.3-32-32v-64c0-17.7 14.3-32 32-32h128v-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9M160 96H96c-17.7 0-32 14.3-32 32v256c0 17.7 14.3 32 32 32h64c17.7 0 32 14.3 32 32s-14.3 32-32 32H96c-53 0-96-43-96-96V128c0-53 43-96 96-96h64c17.7 0 32 14.3 32 32s-14.3 32-32 32"
              ></path>
            </svg>
          </span>
          <h2 className="mb-2 font-medium text-lg">Confirm Sign Out?</h2>
          <h3 className="mb-6 text-dark-custom/70 dark:text-primary/70 text-sm">
            Are you sure you want to sign out?
          </h3>
          <div className="w-full flex justify-center items-center gap-4">
            <button className="w-30 flex justify-center items-center py-1.5 bg-dark-custom dark:bg-stroke/20 hover:bg-dark-custom/80 hover:dark:bg-stroke/10 rounded-lg cursor-pointer">
              <p className="text-primary text-sm">Cancel</p>
            </button>
            <button className="w-30 flex justify-center py-1.5 bg-tertiary hover:bg-tertiary/80 rounded-lg cursor-pointer">
              <p className="text-primary text-sm">Confirm</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
