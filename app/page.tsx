import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import NewsLetter from "@/components/Newsletter";
import PopularCategories from "@/components/PopularCategories";
import RecentJobs from "@/components/RecentJobOpening";

export default function Home() {
    return (
        <>
            <Navbar/>
            <HeroSection/>
            <PopularCategories/>
            <RecentJobs/>
            <NewsLetter/>
        </>
    )
}