export default function SavedJobs() {
  return (
    <div className="w-full md:max-w-65 relative flex flex-col p-4 bg-primary dark:bg-dark-custom border border-stroke dark:border-stroke/15 rounded-lg">
      <div className="absolute right-4 p-4.5 bg-yellow-custom rounded-lg text-primary">
        <svg
          className="w-4.5 h-6"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 384 512"
        >
          <path
            fill="currentColor"
            d="M0 48v439.7C0 501.1 10.9 512 24.3 512c5 0 9.9-1.5 14-4.4L192 400l153.7 107.6c4.1 2.9 9 4.4 14 4.4c13.4 0 24.3-10.9 24.3-24.3V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48"
          ></path>
        </svg>
      </div>
      <h2 className="mb-4 text-dark-custom/70 dark:text-primary/70 font-medium text-base">
        Saved Jobs
      </h2>
      <p className="mb-4 font-semibold text-3xl">69</p>
      <span className="flex items-center gap-2 text-green-custom">
        <svg
          className="size-6"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 576 512"
        >
          <path
            fill="currentColor"
            d="M384 160c-17.7 0-32-14.3-32-32s14.3-32 32-32h160c17.7 0 32 14.3 32 32v160c0 17.7-14.3 32-32 32s-32-14.3-32-32v-82.7L342.6 374.6c-12.5 12.5-32.8 12.5-45.3 0L192 269.3L54.6 406.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l160-160c12.5-12.5 32.8-12.5 45.3 0L320 306.7L466.7 160z"
          ></path>
        </svg>
        <p className="text-base">8.5%</p>
      </span>
    </div>
  );
}
