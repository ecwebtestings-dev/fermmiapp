
export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f9fc] px-5 py-12">
      <div className="w-full max-w-xl text-center">
        <h1 className="text-[100px] font-bold leading-none tracking-tight text-[#061426] sm:text-[140px]">
          404
        </h1>

        <h2 className="mt-5 text-2xl font-bold text-[#061426] sm:text-3xl">
          Page Not Found
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
          Sorry, the page you are looking for doesn't exist, may have been
          moved, or is temporarily unavailable.
        </p>


      </div>
    </main>
  );
}
