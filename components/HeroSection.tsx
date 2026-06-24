import Image from "next/image";
import HeroImage from "@/public/student.png";
import { FaBriefcase, FaBuilding, FaUsers } from "react-icons/fa";
import { FiSearch, FiMapPin } from "react-icons/fi";

export default function HeroSection() {
  return (
    <section className="bg-background py-12 lg:py-20">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 text-primary-purple text-sm font-medium">
              For Freshers, By Freshers 💜
            </div>

            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-text-dark">
              Find Your First Job.
              <br />
              Start Your{" "}
              <span className="text-primary-purple">
                Career.
              </span>
            </h1>

            <p className="mt-6 text-lg text-text-muted max-w-xl">
              Discover the best job opportunities, internships and
              entry-level roles from top companies and kickstart
              your career today.
            </p>

            {/* Search Box */}
            <div className="mt-8 bg-white rounded-2xl shadow-lg p-4">
              <div className="flex flex-col lg:flex-row gap-3">

                <div className="flex items-center gap-3 border rounded-xl px-4 py-3 flex-1">
                  <FiSearch />
                  <input
                    type="text"
                    placeholder="Job title, role or keyword"
                    className="outline-none w-full"
                  />
                </div>

                <div className="flex items-center gap-3 border rounded-xl px-4 py-3 flex-1">
                  <FiMapPin />
                  <input
                    type="text"
                    placeholder="Location"
                    className="outline-none w-full"
                  />
                </div>

                <select className="border rounded-xl px-4 py-3 min-w-[160px]">
                  <option>Job Type</option>
                  <option>Full Time</option>
                  <option>Part Time</option>
                  <option>Internship</option>
                </select>

                <button className="bg-primary-purple hover:bg-secondary-purple text-white px-8 py-3 rounded-xl font-medium transition">
                  Search
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <FaBriefcase className="text-primary-purple" />
                </div>
                <div>
                  <h3 className="font-bold">10,000+</h3>
                  <p className="text-sm text-text-muted">
                    Jobs Available
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <FaBuilding className="text-primary-purple" />
                </div>
                <div>
                  <h3 className="font-bold">2,000+</h3>
                  <p className="text-sm text-text-muted">
                    Companies
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <FaUsers className="text-primary-purple" />
                </div>
                <div>
                  <h3 className="font-bold">50,000+</h3>
                  <p className="text-sm text-text-muted">
                    Students Hired
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="relative flex justify-center">

            {/* Background Circle */}
            <div className="absolute w-[500px] h-[500px] rounded-full bg-purple-100 blur-3xl opacity-70" />

            <Image
              src={HeroImage}
              alt="Student"
              className="relative z-10 w-full max-w-md"
              priority
            />

          </div>
        </div>
      </div>
    </section>
  );
}