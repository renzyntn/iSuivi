import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign Up – iSuivi",
  description: "Sign up to iSuivi today",
};

export default function SignUp() {
  return (
    <section className="h-screen flex flex-col justify-center items-center p-4">
      <h2 className="mb-6 text-dark-custom font-semibold text-2xl">
        Create your Account
      </h2>
      <div className="w-full sm:max-w-96 flex flex-col justify-center items-center p-6 bg-primary border border-stroke rounded-lg">
        <div className="flex flex-col justify-center items-center mb-15 space-y-1 font-medium">
          <p className="font-medium text-2xl">Apply. Track. Land.</p>
          <p className="text-dark-custom/70 font-medium text-base">
            Get started with{" "}
            <span className="font-bold">
              <span className="text-tertiary">i</span>Suivi
            </span>{" "}
            today.
          </p>
        </div>
        <form className="w-full flex flex-col space-y-6 text-dark-custom">
          <div className="space-y-2">
            <label className="block text-sm" htmlFor="email">
              Email
            </label>
            <input
              className="w-full px-4 py-2 border border-stroke rounded-lg focus:outline-dark-custom/50 text-sm"
              type="email"
              id="email"
              placeholder="johndoe@example.com"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm" htmlFor="password">
              Password
            </label>
            <div className="relative flex items-center">
              <input
                className="w-full px-4 py-2 border border-stroke rounded-lg focus:outline-dark-custom/50 text-sm"
                type="password"
                id="password"
                placeholder="Enter password"
              />
              <button className="absolute right-4 cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1.25em"
                  height="1em"
                  viewBox="0 0 640 512"
                >
                  <path
                    fill="currentColor"
                    opacity="70%"
                    d="M38.8 5.1C28.4-3.1 13.3-1.2 5.1 9.2s-6.3 25.5 4.1 33.7l592 464c10.4 8.2 25.5 6.3 33.7-4.1s6.3-25.5-4.1-33.7l-105.2-82.4c39.6-40.6 66.4-86.1 79.9-118.4c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C465.5 68.8 400.8 32 320 32c-68.2 0-125 26.3-169.3 60.8zm184.3 144.4c25.5-23.3 59.6-37.5 96.9-37.5c79.5 0 144 64.5 144 144c0 24.9-6.3 48.3-17.4 68.7L408 294.5c8.4-19.3 10.6-41.4 4.8-63.3c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3c0 10.2-2.4 19.8-6.6 28.3l-90.3-70.8zM373 389.9c-16.4 6.5-34.3 10.1-53 10.1c-79.5 0-144-64.5-144-144c0-6.9.5-13.6 1.4-20.2l-94.3-74.3c-22.8 29.7-39.1 59.3-48.6 82.2c-3.3 7.9-3.3 16.7 0 24.6c14.9 35.7 46.2 87.7 93 131.1c47 43.8 111.7 80.6 192.5 80.6c47.8 0 89.9-12.9 126.2-32.5z"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <label className="block text-sm" htmlFor="password">
              Confirm Password
            </label>
            <div className="relative flex items-center">
              <input
                className="w-full px-4 py-2 border border-stroke rounded-lg focus:outline-dark-custom/50 text-sm"
                type="password"
                id="password"
                placeholder="Enter password"
              />
              <button className="absolute right-4 cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1.25em"
                  height="1em"
                  viewBox="0 0 640 512"
                >
                  <path
                    fill="currentColor"
                    opacity="70%"
                    d="M38.8 5.1C28.4-3.1 13.3-1.2 5.1 9.2s-6.3 25.5 4.1 33.7l592 464c10.4 8.2 25.5 6.3 33.7-4.1s6.3-25.5-4.1-33.7l-105.2-82.4c39.6-40.6 66.4-86.1 79.9-118.4c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C465.5 68.8 400.8 32 320 32c-68.2 0-125 26.3-169.3 60.8zm184.3 144.4c25.5-23.3 59.6-37.5 96.9-37.5c79.5 0 144 64.5 144 144c0 24.9-6.3 48.3-17.4 68.7L408 294.5c8.4-19.3 10.6-41.4 4.8-63.3c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3c0 10.2-2.4 19.8-6.6 28.3l-90.3-70.8zM373 389.9c-16.4 6.5-34.3 10.1-53 10.1c-79.5 0-144-64.5-144-144c0-6.9.5-13.6 1.4-20.2l-94.3-74.3c-22.8 29.7-39.1 59.3-48.6 82.2c-3.3 7.9-3.3 16.7 0 24.6c14.9 35.7 46.2 87.7 93 131.1c47 43.8 111.7 80.6 192.5 80.6c47.8 0 89.9-12.9 126.2-32.5z"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
          <button
            className="w-full flex justify-center items-center p-2 mt-9 mb-2 bg-tertiary hover:bg-tertiary/80 rounded-lg text-primary text-sm cursor-pointer"
            type="submit"
          >
            Sign Up
          </button>
        </form>
        <p className="text-dark-custom/70 text-sm">
          Already have an account?{" "}
          <span>
            <Link href="/sign-in" className="text-tertiary">
              Sign in
            </Link>
          </span>
        </p>
      </div>
    </section>
  );
}
