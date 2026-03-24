import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign In – iSuivi",
  description: "Sign in to your account",
};

export default function SignIn() {
  return (
    <section className="h-screen flex flex-col justify-center items-center p-4">
      <h2 className="mb-6 text-dark-custom font-semibold text-2xl">Sign In</h2>
      <div className="w-full sm:max-w-96 flex flex-col justify-center items-center p-6 bg-primary border border-stroke rounded-lg">
        <div className="flex flex-col justify-center items-center mb-15 space-y-1 font-medium">
          <p className="font-medium text-2xl">Welcome back</p>
          <p className="text-dark-custom/70 font-medium text-base">
            Pick up where you left off.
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
            <span className="flex justify-end">
              <Link href="" className="text-dark-custom/70 text-sm">
                Forgot password?
              </Link>
            </span>
          </div>
          <button
            className="w-full flex justify-center items-center p-2 mb-6 bg-tertiary hover:bg-tertiary/80 rounded-lg text-primary text-sm cursor-pointer"
            type="submit"
          >
            Sign In
          </button>
        </form>
        <div className="w-full flex items-center mb-6">
          <div className="w-full h-px bg-dark-custom/70"></div>
          <p className="font-medium text-dark-custom/70 mx-1 whitespace-nowrap text-sm">
            OR CONTINUE WITH
          </p>
          <div className="w-full h-px bg-dark-custom/70"></div>
        </div>
        <button className="w-35 flex justify-center items-center py-1 mb-2 border border-stroke rounded-lg text-dark-custom hover:bg-dark-custom/10 cursor-pointer">
          <span className="flex items-center gap-1 font-medium text-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={16}
              height={16}
              viewBox="0 0 16 16"
            >
              <g fill="none" fillRule="evenodd" clipRule="evenodd">
                <path
                  fill="#f44336"
                  d="M7.209 1.061c.725-.081 1.154-.081 1.933 0a6.57 6.57 0 0 1 3.65 1.82a100 100 0 0 0-1.986 1.93q-1.876-1.59-4.188-.734q-1.696.78-2.362 2.528a78 78 0 0 1-2.148-1.658a.26.26 0 0 0-.16-.027q1.683-3.245 5.26-3.86"
                  opacity={0.987}
                ></path>
                <path
                  fill="#ffc107"
                  d="M1.946 4.92q.085-.013.161.027a78 78 0 0 0 2.148 1.658A7.6 7.6 0 0 0 4.04 7.99q.037.678.215 1.331L2 11.116Q.527 8.038 1.946 4.92"
                  opacity={0.997}
                ></path>
                <path
                  fill="#448aff"
                  d="M12.685 13.29a26 26 0 0 0-2.202-1.74q1.15-.812 1.396-2.228H8.122V6.713q3.25-.027 6.497.055q.616 3.345-1.423 6.032a7 7 0 0 1-.51.49"
                  opacity={0.999}
                ></path>
                <path
                  fill="#43a047"
                  d="M4.255 9.322q1.23 3.057 4.51 2.854a3.94 3.94 0 0 0 1.718-.626q1.148.812 2.202 1.74a6.62 6.62 0 0 1-4.027 1.684a6.4 6.4 0 0 1-1.02 0Q3.82 14.524 2 11.116z"
                  opacity={0.993}
                ></path>
              </g>
            </svg>
            Google
          </span>
        </button>
        <p className="text-dark-custom/70 text-sm">
          Don't have an account?{" "}
          <span>
            <Link href="sign-up" className="text-tertiary">
              Sign up
            </Link>
          </span>
        </p>
      </div>
    </section>
  );
}
