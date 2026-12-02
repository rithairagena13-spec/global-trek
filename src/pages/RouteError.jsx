import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";
import { Compass, ArrowLeft, Home } from "lucide-react";

export function RouteError() {
  const error = useRouteError();

  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "An unexpected error occurred.";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F6F2] px-6">
      <div className="max-w-lg text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123B35] text-white">
          <Compass size={32} />
        </span>

        <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-[#C58B45]">
          Something went wrong
        </p>

        <h1 className="mt-3 text-4xl font-extrabold text-[#123B35]">
          We hit an unexpected issue.
        </h1>

        <p className="mt-4 leading-7 text-[#75817B]">
          The page could not be displayed. You can return home and try again.
        </p>

        <p className="mt-4 break-words rounded-xl bg-white p-3 text-sm text-[#75817B]">
          {message}
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#123B35] px-6 py-3 font-bold text-white hover:bg-[#1D5148]"
        >
          <Home size={18} />
          Return home
        </Link>
      </div>
    </main>
  );
}

export function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F6F2] px-6">
      <div className="text-center">
        <p className="text-7xl font-extrabold text-[#C58B45]">404</p>
        <h1 className="mt-4 text-3xl font-extrabold text-[#123B35]">
          Destination not found
        </h1>
        <p className="mt-3 text-[#75817B]">
          This page doesn't exist or may have moved.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#123B35] px-6 py-3 font-bold text-white hover:bg-[#1D5148]"
        >
          <ArrowLeft size={18} />
          Back to home
        </Link>
      </div>
    </main>
  );
}