import HeroSection from "@/components/HeroSection";
import NewsLetter from "@/components/Newsletter";
import PopularCategories from "@/components/PopularCategories";
import RecentJobs from "@/components/RecentJobOpening";

export default function Home() {
    return (
        <>
            <HeroSection/>
            <PopularCategories/>
            <RecentJobs/>
            <NewsLetter/>
        </>
    )
}