"use client";

import Image from "next/image";
import Link from "next/link";
import GetSecureLogo from "@/public/get-secure logo.png";

import {
  LuBriefcaseBusiness,
  LuBuilding2,
  LuLayoutDashboard,
  LuUsers,
} from "react-icons/lu";

import { FiFileText } from "react-icons/fi";
import { CiSettings } from "react-icons/ci";
import { BiLogOut } from "react-icons/bi";
import { usePathname, useRouter } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );

  const handleLogout = async () => {
    await supabase.auth.signOut();

    router.push("/login");
    router.refresh();
  };

  const navLinks = [
    {
      menu: "Dashboard",
      link: "/dashboard",
      icon: <LuLayoutDashboard size={20} />,
    },
    {
      menu: "Jobs",
      link: "/dashboard/jobs",
      icon: <LuBriefcaseBusiness size={20} />,
    },
    {
      menu: "Companies",
      link: "/dashboard/companies",
      icon: <LuBuilding2 size={20} />,
    },
    {
      menu: "Users",
      link: "/dashboard/users",
      icon: <LuUsers size={20} />,
    },
    {
      menu: "Applications",
      link: "/dashboard/applications",
      icon: <FiFileText size={20} />,
    },
    {
      menu: "Settings",
      link: "/dashboard/settings",
      icon: <CiSettings size={20} />,
    },
  ];

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-zinc-200 bg-white">
      {/* Logo */}
      <div className="flex items-center gap-3 border-b border-zinc-200 px-5 py-8">
        <Image
          src={GetSecureLogo}
          alt="Get Secure"
          width={60}
          height={60}
          priority
        />

        <div>
          <h1 className="text-lg font-bold">Get Secure</h1>
          <p className="text-sm text-zinc-500">Admin Panel</p>
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 p-4">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Menu
        </p>

        <nav className="space-y-2">
          {navLinks.map((navLink) => {
            const isActive = pathname === navLink.link;

            return (
              <Link
                key={navLink.link}
                href={navLink.link}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition ${
                  isActive
                    ? "bg-primary-purple text-white"
                    : "text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                {navLink.icon}
                <span>{navLink.menu}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Logout */}
      <div className="border-t border-zinc-200 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 font-medium text-red-600 transition hover:bg-red-50"
        >
          <BiLogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}