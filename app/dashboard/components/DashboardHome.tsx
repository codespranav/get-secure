import HomeCards from "./HomeCards";

export default function Home(){
    const userName = "Pranav";
    return (
        <main className=" bg-zinc-50 h-screen">
            <div className="p-10">
                <div className="font-bold text-4xl">
                 <h1>Welcome Back {userName}👋,</h1>
                </div>
                <HomeCards/>
            </div>
        </main>
    )
}