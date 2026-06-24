import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import PopularCategories from "@/components/PopularCategories";

export default function Home() {
    return (
        <>
            <Navbar/>
            <HeroSection/>
            <PopularCategories/>
        </>
    )
}