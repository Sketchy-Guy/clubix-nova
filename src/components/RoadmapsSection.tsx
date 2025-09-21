import { ChevronRight, Star, Target, Trophy } from "lucide-react";

const RoadmapsSection = () => {
  const roadmaps = [
    {
      title: "Frontend Development",
      description: "Master modern web development with React, TypeScript, and cutting-edge tools",
      steps: ["HTML/CSS Basics", "JavaScript ES6+", "React & TypeScript", "State Management", "Testing & Deployment"],
      difficulty: "Beginner to Advanced",
      duration: "3-6 months",
      icon: Star
    },
    {
      title: "Backend Development",
      description: "Build scalable server-side applications and APIs",
      steps: ["Node.js Fundamentals", "Express.js", "Database Design", "API Development", "DevOps & Deployment"],
      difficulty: "Intermediate",
      duration: "4-8 months",
      icon: Target
    },
    {
      title: "Competitive Programming",
      description: "Develop algorithmic thinking and problem-solving skills",
      steps: ["Data Structures", "Algorithms", "Dynamic Programming", "Graph Theory", "Advanced Topics"],
      difficulty: "Beginner to Expert",
      duration: "6-12 months",
      icon: Trophy
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold cyber-text-lg mb-6">
            ROADMAPS
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Structured learning paths to guide your programming journey from beginner to expert
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {roadmaps.map((roadmap, index) => {
            const Icon = roadmap.icon;
            return (
              <div
                key={roadmap.title}
                className="cyber-card animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="w-8 h-8 cyber-text" />
                  <h3 className="text-2xl font-bold cyber-text">{roadmap.title}</h3>
                </div>
                
                <p className="text-muted-foreground mb-6">{roadmap.description}</p>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground">Difficulty:</span>
                    <span className="cyber-text">{roadmap.difficulty}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground">Duration:</span>
                    <span className="cyber-text">{roadmap.duration}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Learning Path:</h4>
                  {roadmap.steps.map((step, stepIndex) => (
                    <div key={step} className="flex items-center gap-3 text-sm">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-xs cyber-text font-bold">{stepIndex + 1}</span>
                      </div>
                      <span className="text-muted-foreground">{step}</span>
                      {stepIndex < roadmap.steps.length - 1 && (
                        <ChevronRight className="w-4 h-4 text-primary/50 ml-auto" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RoadmapsSection;