"use client"
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";
export default function Home() {
    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL        !,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
      );
      
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [location, setLocation] = useState("");
    const [stipend, setStipend] = useState("");
    const [skillInput, setSkillInput] = useState("");
    const [skills, setSkills] = useState<string[]>([]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
      
        const jobData = {
          title,
          description,
          location,
          stipend,
          skills,
        };
      
        console.log(jobData);

        // Here you can send `jobData` to your backend API 
        const {data, error} = await supabase.from('jobs').insert([jobData]);
        if(error){
            console.error("Error inserting job:", error);
        }
        else{
            console.log("Job inserted successfully:", data);
        }
      };

    return (
        <div className="w-full max-w-sm border border-zinc-300 rounded-2xl p-8 mx-auto my-auto">
            <h2 className="text-xl font-bold text-zinc-800 mb-5.5">Add Job</h2>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-2.5">
                    <label className="text-base text-zinc-400">Job Title</label>
                    <input type="text" placeholder="Enter the Job Title" className="bg-zinc-50 border border-zinc-300 rounded-lg px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 outline-none focus:border-zinc-500 transition-colors" onChange={(e)=>{setTitle(e.target.value)}} />
                </div>

                <div className="flex flex-col gap-2.5">
                    <label className="text-base text-zinc-400">Description</label>
                    <textarea placeholder="Job Description." rows={4} className="bg-zinc-50 border border-zinc-300 rounded-lg px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 outline-none focus:border-zinc-500  transition-colors resize-none" onChange={(e)=>{setDescription(e.target.value)}}></textarea>
                </div>

                <div className="flex flex-col gap-2.5">
                    <label className="text-base text-zinc-400">Location</label>
                    <input type="text" placeholder="Enter the Job Location" className="bg-zinc-50 border border-zinc-300 rounded-lg px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 outline-none focus:border-zinc-500 transition-colors" onChange={(e)=>{setLocation(e.target.value)}}/>
                </div>

                <div className="flex flex-col gap-2.5">
                    <label className="text-base text-zinc-400">Stipend</label>
                    <input type="text" placeholder="Stipend" className="bg-zinc-50 border border-zinc-300 rounded-lg px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 outline-none focus:border-zinc-500 transition-colors" onChange={(e)=>{setStipend(e.target.value)}}/>
                </div>
                <div className="flex flex-col gap-2.5">
                    <input
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();

                                const skill = skillInput.trim();

                                if (skill && !skills.includes(skill)) {
                                    setSkills([...skills, skill]);
                                }

                                setSkillInput("");
                            }
                        }}
                        placeholder="Type skill and press Enter"
                    />
                </div>

                {/* show skill */}
                <div className="flex flex-wrap gap-2 mt-3">
                    {skills.map((skill) => (
                        <span
                            key={skill}
                            className="px-3 py-1 rounded-full bg-gray-100 text-sm"
                        >
                            {skill}
                            <button
                                type="button"
                                onClick={() => setSkills(skills.filter((s) => s !== skill))}
                                className="ml-2"
                            >
                                ×
                            </button>
                        </span>
                    ))}
                </div>
                <button className="bg-black hover:bg-black/90 text-white text-base py-3 rounded-lg transition-colors cursor-pointer mt-1">Send Message</button>
            </form>
        </div>
    );
}
