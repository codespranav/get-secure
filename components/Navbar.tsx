"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import GetSecureLogo from "@/public/get-secure logo.png";
import { FaRegBell } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b-[0.5px] border-zinc-200">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-6">
        <div className="h-20 flex items-center justify-between">
          
          {/* Left Section */}
          <div className="flex items-center gap-12">
            <Link href="/">
              <Image
                src={GetSecureLogo}
                alt="Get Secure"
                width={100}
                height={50}
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <Link
                href="/jobs"
                className="font-medium text-text-muted hover:text-primary-purple transition-colors"
              >
                Find Jobs
              </Link>

              <Link
                href="/companies"
                className="font-medium text-text-muted hover:text-primary-purple transition-colors"
              >
                Companies
              </Link>

              <Link
                href="/career-tips"
                className="font-medium text-text-muted hover:text-primary-purple transition-colors"
              >
                Career Tips
              </Link>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              className="
              h-10 w-10
              rounded-full
              hover:bg-zinc-100
              transition
              flex items-center justify-center
              cursor-pointer
            "
            >
              <FaRegBell size={20} />
            </button>

            <button
              className="
              h-10
              px-5
              border
              border-zinc-300
              rounded-xl
              font-medium
              text-text-dark
              hover:bg-zinc-50
              transition
              cursor-pointer
            "
            >
              Login
            </button>

            <button
              className="
              h-10
              px-5
              rounded-xl
              bg-primary-purple
              text-white
              font-medium
              shadow-sm
              hover:bg-secondary-purple
              hover:shadow-md
              transition
              cursor-pointer
            "
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-zinc-200">
            <div className="flex flex-col gap-4">
              <Link
                href="/jobs"
                className="font-medium text-text-muted hover:text-primary-purple"
              >
                Find Jobs
              </Link>

              <Link
                href="/companies"
                className="font-medium text-text-muted hover:text-primary-purple"
              >
                Companies
              </Link>

              <Link
                href="/career-tips"
                className="font-medium text-text-muted hover:text-primary-purple"
              >
                Career Tips
              </Link>

              <div className="flex flex-col gap-3 pt-3">
                <button className="h-11 border border-zinc-300 rounded-xl font-medium">
                  Login
                </button>

                <button className="h-11 rounded-xl bg-primary-purple text-white font-medium">
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}