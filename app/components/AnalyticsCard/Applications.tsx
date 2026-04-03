export default function Applications() {
  return (
    <div className="w-full md:max-w-65 relative flex flex-col p-4 bg-primary dark:bg-dark-custom border border-stroke dark:border-stroke/15 rounded-lg">
      <div className="absolute right-4 p-4.5 bg-blue-custom rounded-lg text-primary">
        <svg
          className="size-6"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
        >
          <path
            fill="currentColor"
            d="M184 48h144c4.4 0 8 3.6 8 8v40H176V56c0-4.4 3.6-8 8-8m-56 8v40H64c-35.3 0-64 28.7-64 64v96h512v-96c0-35.3-28.7-64-64-64h-64V56c0-30.9-25.1-56-56-56H184c-30.9 0-56 25.1-56 56m384 232H320v32c0 17.7-14.3 32-32 32h-64c-17.7 0-32-14.3-32-32v-32H0v128c0 35.3 28.7 64 64 64h384c35.3 0 64-28.7 64-64z"
          ></path>
        </svg>
      </div>
      <h2 className="mb-4 text-dark-custom/70 dark:text-primary/70 font-medium text-base">
        Applications
      </h2>
      <p className="mb-4 font-semibold text-3xl">420</p>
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
