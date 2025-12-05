import React from 'react';
import { Link } from 'react-router';
import ScoreCircle from './ScoreCircle';

interface Resume {
  id: string;
  companyName: string;
  jobTitle: string;
  imagePath: string;
  resumePath: string;
  feedback: {
    overallScore: number;
    ATS: { score: number; tips: string[] };
    toneAndStyle: { score: number; tips: string[] };
    content: { score: number; tips: string[] };
    structure: { score: number; tips: string[] };
    skills: { score: number; tips: string[] };
  };
}

interface ResumeCardProps {
  resume: Resume;
}

const ResumeCard: React.FC<ResumeCardProps> = ({ resume }) => {
  const { id, companyName, jobTitle, feedback, imagePath } = resume;

  return (
    <Link 
      to={`/resume/${id}`} 
      className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      <div className="p-6 flex justify-between items-start">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-900 mb-1">
            {companyName}
          </h2>
          <p className="text-gray-600">
            {jobTitle}
          </p>
        </div>
        <ScoreCircle score={feedback.overallScore} />
      </div>

      <div className="relative overflow-hidden">
        <div className="w-full h-64 bg-gray-100">
          <img 
            src={imagePath} // Using the path directly from the resume object
            alt={`${companyName} resume`}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </div>
    </Link>
  );
};

export default ResumeCard;