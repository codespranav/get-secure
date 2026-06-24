import { FaBriefcase } from "react-icons/fa";

export default function PopularCategories() {
  return (
    <section className="max-w-screen-2xl mx-auto w-full px-4 py-4 lg:px-6">
      <h2 className="text-xl font-bold">Popular Categories</h2>

      <div className="mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="flex items-center gap-4 rounded-xl border border-zinc-200 p-4 transition-shadow hover:shadow-md sm:mb-4 md:mb-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-purple-100">
            <FaBriefcase size={28} className="text-primary-purple" />
          </div>

          <div>
            <h3 className="text-lg font-bold">Web Development</h3>
            <p className="text-base font-semibold text-text-muted">
              1200+ Jobs
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 rounded-xl border border-zinc-200 p-4 transition-shadow hover:shadow-md sm:mb-4 md:mb-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-purple-100">
            <FaBriefcase size={28} className="text-primary-purple" />
          </div>

          <div>
            <h3 className="text-lg font-bold">Web Development</h3>
            <p className="text-base font-semibold text-text-muted">
              1200+ Jobs
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 rounded-xl border border-zinc-200 p-4 transition-shadow hover:shadow-md sm:mb-4 md:mb-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-purple-100">
            <FaBriefcase size={28} className="text-primary-purple" />
          </div>

          <div>
            <h3 className="text-lg font-bold">Web Development</h3>
            <p className="text-base font-semibold text-text-muted">
              1200+ Jobs
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 rounded-xl border border-zinc-200 p-4 transition-shadow hover:shadow-md sm:mb-4 md:mb-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-purple-100">
            <FaBriefcase size={28} className="text-primary-purple" />
          </div>

          <div>
            <h3 className="text-lg font-bold">Web Development</h3>
            <p className="text-base font-semibold text-text-muted">
              1200+ Jobs
            </p>
          </div>
        </div>
        
        </div>
      </div>
    </section>
  );
}