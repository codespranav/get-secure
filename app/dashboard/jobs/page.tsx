"use client";
import { BiPencil, BiPlus, BiSearch } from "react-icons/bi";
import { BsTrash2 } from "react-icons/bs";

export default function JobsPage() {
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Google",
      location: "Bangalore",
      type: "Full Time",
      salary: "₹12 LPA",
      status: "Active",
    },
    {
      id: 2,
      title: "React Developer",
      company: "Amazon",
      location: "Delhi",
      type: "Remote",
      salary: "₹10 LPA",
      status: "Active",
    },
    {
      id: 3,
      title: "UI/UX Designer",
      company: "Infosys",
      location: "Jaipur",
      type: "Internship",
      salary: "₹25K/Month",
      status: "Closed",
    },
  ];

  return (
    <div className="p-8">
      {/* Heading */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Jobs</h1>
          <p className="text-zinc-500">
            Manage all jobs from here.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-primary-purple px-5 py-3 text-white transition hover:opacity-90">
          <BiPlus size={20} />
          Add Job
        </button>
      </div>

      {/* Search */}
      <div className="mb-6 flex items-center rounded-xl border border-zinc-200 bg-white px-4 py-3">
        <BiSearch size={18} className="text-zinc-400" />
        <input
          type="text"
          placeholder="Search jobs..."
          className="ml-3 w-full outline-none"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <table className="w-full">
          <thead className="bg-zinc-100">
            <tr className="text-left">
              <th className="px-6 py-4">Job Title</th>
              <th className="px-6 py-4">Company</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Salary</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job) => (
              <tr
                key={job.id}
                className="border-t border-zinc-200 hover:bg-zinc-50"
              >
                <td className="px-6 py-5 font-medium">{job.title}</td>

                <td className="px-6 py-5">{job.company}</td>

                <td className="px-6 py-5">{job.location}</td>

                <td className="px-6 py-5">{job.type}</td>

                <td className="px-6 py-5">{job.salary}</td>

                <td className="px-6 py-5">
                  <span
                    className={`rounded-full px-3 py-1 text-sm ${
                      job.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {job.status}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <div className="flex justify-center gap-3">
                    <button className="rounded-lg p-2 hover:bg-zinc-100">
                      <BiPencil size={18} />
                    </button>

                    <button className="rounded-lg p-2 text-red-600 hover:bg-red-50">
                      <BsTrash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}