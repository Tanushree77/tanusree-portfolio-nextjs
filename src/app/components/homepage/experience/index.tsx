import React from 'react'

export default function Experience() {

  const experience = [
    {
      company: "Gakk Media Technologies",
      position: "Software Engineer",
      duration: "August 2023 - September 2024",
      link: "https://companyA.com",
      color: "from-red-600 to-violet-600"
    },
    {
      company: "10 Minute School",
      position: "Software Engineer",
      duration: "June 2021 - August 2022",
      link: "https://companyB.com",
      color: "from-green-500 to-blue-500"
    },

  ]

  return (
    <div>


      <div className="flex flex-col mt-12 space-y-8 p-6">
      <h2 className="text-2xl uppercase text-center font-medium text-white">Experience</h2>


        {experience.map((exp, index) => (
         
        

      <div className="relative group">
        {/* Glow effect container */}
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-75 animate-pulse" />
        
        {/* Card content */}
        <div className="relative px-7 py-6 bg-purple-950 rounded-lg leading-none flex items-center">
          <div className="space-y-4">
            <p className="text-slate-300">Hover over me!</p>
            <h3 className="text-xl font-semibold text-white">
            {exp.company}
            </h3>
            <p className="text-slate-300 text-sm">
              {exp.position}
            </p>
            <div>

                 <p className="text-sm text-gray-600">
                 {exp.duration}
                 </p>
                 <a
                  href={exp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                   {exp.link}
                </a>
                </div>
            <button className="px-4 py-2 text-sm text-white font-semibold rounded-lg 
                             bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 
                             hover:to-pink-500 focus:outline-none focus:ring-2 
                             focus:ring-purple-600 focus:ring-offset-2 focus:ring-offset-black">
              See Projects
            </button>
          </div>
        </div>
      </div>
        ))}


      </div>

     

    </div>
  )
}
