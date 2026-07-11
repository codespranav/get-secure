
import { BiBriefcase } from "react-icons/bi";
import { FiFileText } from "react-icons/fi";
import { LuBuilding2, LuUsers,  } from "react-icons/lu";

export default function HomeCards() {
  return (
    <div className="py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">

        {/* Card 1 */}
        <div className="flex items-center gap-5 border-r border-zinc-200 p-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <LuUsers className="text-green-600" size={36} />
          </div>

          <div>
            <p className="text-sm text-zinc-500">Total Users</p>

            <h2 className="mt-1 text-4xl font-bold">1,245</h2>

            <p className="mt-2 text-sm text-green-600 font-medium">
              +12% this month
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex items-center gap-5 border-r border-zinc-200 p-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">
            <BiBriefcase className="text-blue-600" size={36} />
          </div>

          <div>
            <p className="text-sm text-zinc-500">Total Jobs</p>

            <h2 className="mt-1 text-4xl font-bold">325</h2>

            <p className="mt-2 text-sm text-blue-600 font-medium">
              +8% this month
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="flex items-center gap-5 border-r border-zinc-200 p-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-yellow-100">
            <LuBuilding2 className="text-yellow-600" size={36} />
          </div>

          <div>
            <p className="text-sm text-zinc-500">Companies</p>

            <h2 className="mt-1 text-4xl font-bold">98</h2>

            <p className="mt-2 text-sm text-yellow-600 font-medium">
              +4% this month
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="flex items-center gap-5 p-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-purple-100">
            <FiFileText className="text-purple-600" size={36} />
          </div>

          <div>
            <p className="text-sm text-zinc-500">Applications</p>

            <h2 className="mt-1 text-4xl font-bold">512</h2>

            <p className="mt-2 text-sm text-purple-600 font-medium">
              +21% this month
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}