"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import GetSecureLogo from "@/public/get-secure logo.png";
import { FaRegBell } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );


  useEffect(() => {
    const getSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setLoggedIn(!!session);
    };

    getSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setLoggedIn(!!session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async ()=>{
    const { error } = await supabase.auth.signOut() 
    router.refresh();
    router.push('/')   
    
  }

  return (
    <nav className="sticky top-0 z-50 border-b-[0.5px] border-zinc-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-screen-2xl px-4 lg:px-6">
        <div className="flex h-20 items-center justify-between">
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

            <div className="hidden items-center gap-8 lg:flex">
              <Link
                href="/jobs"
                className="font-medium text-text-muted transition-colors hover:text-primary-purple"
              >
                Find Jobs
              </Link>

              <Link
                href="/companies"
                className="font-medium text-text-muted transition-colors hover:text-primary-purple"
              >
                Companies
              </Link>

              <Link
                href="/career-tips"
                className="font-medium text-text-muted transition-colors hover:text-primary-purple"
              >
                Career Tips
              </Link>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition hover:bg-zinc-100"
            >
              <FaRegBell size={20} />
            </button>

            {loggedIn ? (

<div className="relative group">
<Link
  href="/profile"
  className="flex h-11 items-center justify-center rounded-xl border border-zinc-300 px-6 font-medium transition-colors hover:bg-zinc-50"
>
  Profile
</Link>

<div
  className="
    invisible absolute right-0 top-14 z-50 w-52
    rounded-xl border border-zinc-200 bg-white
    shadow-lg opacity-0 transition-all duration-200
    group-hover:visible group-hover:opacity-100
  "
>
  <Link
    href="/profile"
    className="block px-4 py-3 text-sm hover:bg-zinc-100 rounded-t-xl"
  >
    👤 My Account
  </Link>

  <Link
    href="/dashboard"
    className="block px-4 py-3 text-sm hover:bg-zinc-100"
  >
    📊 Dashboard
  </Link>

  <hr className="border-zinc-200" />

  <button
    onClick={handleLogout}
    className="w-full rounded-b-xl px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50"
  >
    🚪 Logout
  </button>
</div>
</div>

            ) : (
              <>
                <Link
                  href="/login"
                  className="flex h-11 items-center justify-center rounded-xl border border-zinc-300 px-6 font-medium transition-colors hover:bg-zinc-50"
                >
                  Login
                </Link>

                <Link href="/sign-up">
                  <button className="h-10 cursor-pointer rounded-xl bg-primary-purple px-5 font-medium text-white shadow-sm transition hover:bg-secondary-purple hover:shadow-md">
                    Sign Up
                  </button>
                </Link>
              </>
            )}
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
          <div className="border-t border-zinc-200 py-4 lg:hidden">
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
                {loggedIn ? (
                  <Link
                    href="/profile"
                    className="flex h-11 items-center justify-center rounded-xl border border-zinc-300 px-6 font-medium transition-colors hover:bg-zinc-50"
                  >
                    Profile
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="flex h-11 items-center justify-center rounded-xl border border-zinc-300 px-6 font-medium transition-colors hover:bg-zinc-50"
                    >
                      Login
                    </Link>

                    <Link href="/sign-up">
                      <button className="h-11 rounded-xl bg-primary-purple font-medium text-white">
                        Sign Up
                      </button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}