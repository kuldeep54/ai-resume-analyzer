import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";
import { resumes, type Resume } from "~/constants";
import ResumeCard from "~/components/ResumeCard";
import { useEffect } from "react";
import { useLocation, useNavigate, type NavigateFunction } from "react-router";
import { usePuterStore } from "~/lib/puter";


export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your dream" },
  ];
}

export default function Home() {
  const { auth } = usePuterStore();
    
     
    const  navigate:NavigateFunction=useNavigate();

  useEffect(()=>{ 
      if(!  auth.isAuthenticated) navigate('/auth?next=/ ');

    }, [auth.isAuthenticated])
  return (
    <main className="min-h-screen bg-[url('/icons/images/bg-main.svg')] bg-cover">
      <Navbar /> 
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <section className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Track Your Applications & Resume Ratings
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mt-4">
            Review your submission and check AI-powered feedback.
          </p>
        </section>

        {resumes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
