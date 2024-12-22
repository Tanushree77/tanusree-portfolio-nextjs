'use client';
import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Code2, Database,  Icon,  Layout, Server, Settings, SettingsIcon, Smartphone } from 'lucide-react';

const SkillCard = ({ title,  skills, isActive }: { title: string;  skills: string[]; isActive: boolean }) => (
  <div className={`min-w-full transition-all duration-500 ${isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-50'}`}>
    <div className="bg-purple-600/30 rounded-xl p-8 mx-4 h-[400px] backdrop-blur-sm border border-purple-500/20">
      <div className="flex items-center space-x-4 mb-6">
        <div className="p-3 bg-purple-500/50 rounded-lg">
          <SettingsIcon className="w-8 h-8 text-green-300" />
        </div>
        <h3 className="text-2xl font-bold text-pink-400">{title}</h3>
      </div>
      
      <div className="flex flex-wrap gap-3">
        {skills.map((skill: string, index: number) => (
          <div
            key={skill}
            className="animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <span className="bg-purple-500/50 px-4 py-2 rounded-full text-gray-200 hover:bg-pink-500/50 transition-all duration-300 hover:scale-105 inline-block">
              {skill}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Skills = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [startX, setStartX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const skillCategories = [
    {
      icon: Layout,
      title: 'Frontend Development',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript', 'Redux', 'Material UI', 'Responsive Design']
    },
    {
      icon: Server,
      title: 'Backend Development',
      skills: ['Node.js', 'Express', 'Python', 'REST APIs', 'Authentication']
    },
    {
      icon: Database,
      title: 'Database Technologies',
      skills: ['MongoDB', 'MySQL', 'Database Design']
    },
    {
      icon: Code2,
      title: 'Programming Languages',
      skills: ['JavaScript', 'Python', 'Java', 'C++', 'SQL', 'TypeScript']
    },
    {
      icon: Settings,
      title: 'DevOps & Tools',
      skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'Linux', 'Webpack', 'Jenkins', 'Kubernetes', 'Terraform', 'Monitoring']
    }
  ];

  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    
    const currentX = e.touches[0].clientX;
    const diff = startX - currentX;
    
    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentIndex < skillCategories.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setIsDragging(false);
      } else if (diff < 0 && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1);
        setIsDragging(false);
      }
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const nextSlide = () => {
    if (currentIndex < skillCategories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isDragging) {
        setCurrentIndex((current) => 
          current === skillCategories.length - 1 ? 0 : current + 1
        );
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isDragging, skillCategories.length]);

  return (
    <section id="skills" className="py-16 px-6 md:px-12 lg:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 text-green-300">
          Skills & Technologies
        </h2>
        <p className="text-gray-300 text-center mb-12 text-lg">
          Swipe to explore my technical expertise
        </p>

        <div className="relative">
          <div
            ref={containerRef}
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {skillCategories.map((category, index) => (
                <SkillCard
                  key={category.title}
                  {...category}
                  isActive={index === currentIndex}
                />
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className={`absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-purple-900/50 hover:bg-purple-800 transition-all ${
              currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'opacity-100'
            }`}
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={nextSlide}
            className={`absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-purple-900/50 hover:bg-purple-800 transition-all ${
              currentIndex === skillCategories.length - 1 ? 'opacity-50 cursor-not-allowed' : 'opacity-100'
            }`}
            disabled={currentIndex === skillCategories.length - 1}
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="flex justify-center space-x-2 mt-6">
          {skillCategories.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-green-300 w-4' : 'bg-purple-500'
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;