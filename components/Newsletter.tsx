import { CiLocationArrow1 } from "react-icons/ci";

export default function Newsletter() {
  return (
    <section className="max-w-screen-2xl mx-auto w-full px-4 py-12 lg:px-6">
      <div className="flex flex-col gap-6 rounded-2xl bg-zinc-100 p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between">
        
        {/* Content */}
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-purple sm:h-16 sm:w-16">
            <CiLocationArrow1 size={28} className="text-white" />
          </div>

          <div>
            <h3 className="text-lg font-bold sm:text-xl">
              Don't miss out on new opportunities
            </h3>

            <p className="mt-1 text-sm text-zinc-600 sm:text-base">
              Get the latest jobs and internships delivered to your inbox.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-3 outline-none transition-colors focus:border-primary-purple"
          />

          <button className="rounded-lg bg-primary-purple px-5 py-3 font-medium text-white transition-opacity hover:opacity-90">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}