import Image from "next/image";
import GoogleLogo from '@/public/googlelogo.webp';
import MicrosoftLogo from '@/public/microsoft.png';
import { CiBookmark } from "react-icons/ci";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function RecentJobs() {
    return (
        <section className="max-w-screen-2xl mx-auto w-full px-4 py-4 lg:px-6">
            <div className="flex justify-between items-center w-full">
                <h2 className="text-xl font-bold">Recent Jobs</h2>
                <div className="flex justify-between items-center gap-2 cursor-pointer">
                    <p className="text-primary-purple font-bold">View All 
                    </p>
                    <FaArrowRight className="text-primary-purple"/>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                <div className="rounded-xl border border-zinc-200 p-4 transition-shadow hover:shadow-md">
                    {/* job openings */}
                    <div className="flex items-center gap-8">
                        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-zinc-100">
                            <Image
                                src={GoogleLogo}
                                alt="Google"
                                width={40}
                                height={40}
                            />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">Software Engineer</h3>
                            <p className="font-medium text-zinc-700">Google</p>
                            <p className="text-sm text-zinc-500">
                                Bangalore, India • Full Time
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                        <p className=" text-text-muted text-base">Posted 2 days ago</p>
                        <CiBookmark
                            size={24}
                            className="cursor-pointer transition-colors hover:text-primary-purple"
                        />
                    </div>
                </div>

                <div className="rounded-xl border border-zinc-200 p-4 transition-shadow hover:shadow-md">
                    {/* job openings */}
                    <div className="flex items-center gap-8">
                        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-zinc-100">
                            <Image
                                src={MicrosoftLogo}
                                alt="Google"
                                width={40}
                                height={40}
                            />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">Associate Software Engineer</h3>
                            <p className="font-medium text-zinc-700">Microsoft</p>
                            <p className="text-sm text-zinc-500">
                                Hyderabad, India • Full Time
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                        <p className=" text-text-muted text-base">Posted 2 days ago</p>
                        <CiBookmark
                            size={24}
                            className="cursor-pointer transition-colors hover:text-primary-purple"
                        />
                    </div>
                </div>
                <div className="rounded-xl border border-zinc-200 p-4 transition-shadow hover:shadow-md">
                    {/* job openings */}
                    <div className="flex items-center gap-8">
                        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-zinc-100">
                            <Image
                                src={GoogleLogo}
                                alt="Google"
                                width={40}
                                height={40}
                            />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">Software Engineer</h3>
                            <p className="font-medium text-zinc-700">Google</p>
                            <p className="text-sm text-zinc-500">
                                Bangalore, India • Full Time
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                        <p className=" text-text-muted text-base">Posted 2 days ago</p>
                        <CiBookmark
                            size={24}
                            className="cursor-pointer transition-colors hover:text-primary-purple"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}