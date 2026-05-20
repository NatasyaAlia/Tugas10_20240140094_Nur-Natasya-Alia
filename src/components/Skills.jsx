import { useEffect, useRef, useState } from "react";

const skills = [
  { name: "React.js", level: 85, color: "sky" },
  { name: "JavaScript", level: 80, color: "yellow" },
  { name: "Tailwind CSS", level: 90, color: "teal" },
  { name: "HTML & CSS", level: 92, color: "orange" },
  { name: "Node.js", level: 65, color: "green" },
  { name: "Git & GitHub", level: 75, color: "purple" },
];

const techStack = [
  { name: "React", icon: "⚛️" },
  { name: "Vite", icon: "⚡" },
  { name: "Tailwind", icon: "🎨" },
  { name: "JavaScript", icon: "🟨" },
  { name: "TypeScript", icon: "🔷" },
  { name: "Node.js", icon: "🟩" },
  { name: "Git", icon: "🔀" },
  { name: "Figma", icon: "🖼️" },
  { name: "MySQL", icon: "🗄️" },
  { name: "REST API", icon: "🔗" },
];

const colorMap = {
  sky: "bg-sky-500",
  yellow: "bg-yellow-400",
  teal: "bg-teal-400",
  orange: "bg-orange-400",
  green: "bg-green-400",
  purple: "bg-violet-400",
};

const Skills = () => {
  const [animated, setAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-24 bg-slate-950" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-mono-custom text-sky-400 text-sm tracking-[0.3em] uppercase mb-3">
            What I Know
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-sky-500 rounded-full mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Skill bars */}
          <div>
            <h3 className="text-white font-bold text-lg mb-8">Technical Proficiency</h3>
            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-300 font-medium">{skill.name}</span>
                    <span className="font-mono-custom text-sky-400 text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${colorMap[skill.color]} skill-bar transition-all`}
                      style={{ width: animated ? `${skill.level}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack grid */}
          <div>
            <h3 className="text-white font-bold text-lg mb-8">Tech Stack</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="card-hover bg-slate-800/60 border border-slate-700/50 hover:border-sky-500/40 rounded-2xl p-4 flex items-center gap-3 cursor-default"
                >
                  <span className="text-2xl">{tech.icon}</span>
                  <span className="text-slate-300 font-medium text-sm">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
