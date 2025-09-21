import { AtomIcon, GitBranch, Code, Database, Cpu, Zap, Globe, Rocket } from "lucide-react";

const WhyUsSection = () => {
  const techIcons = [
    { Icon: AtomIcon, color: "text-blue-400" },
    { Icon: GitBranch, color: "text-red-400" },
    { Icon: Code, color: "text-yellow-400" },
    { Icon: Database, color: "text-green-400" },
    { Icon: Cpu, color: "text-purple-400" },
    { Icon: Zap, color: "text-orange-400" },
    { Icon: Globe, color: "text-cyan-400" },
    { Icon: Rocket, color: "text-pink-400" }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-7xl font-bold">
                <span className="cyber-text-lg">WHY US</span>
                <br />
                <span className="cyber-text-lg">WHY US</span>
                <br />
                <span className="cyber-text-lg">WHY US</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg">
                When you need advice regarding a fellowship, who is better equipped 
                than someone who cracked it themselves?
              </p>
              
              <p className="text-lg">
                We are a team of skilled developers who have made it to GSoC, MLH and 
                other prestigious programs, and top level competitive coders who have 
                achieved ranks in ICPC, Google Hashcode, CodeJam and Facebook 
                HackerCup.
              </p>
              
              <p className="text-lg">
                A strong and supportive alumni network which will help you get a 
                career boost.
              </p>
            </div>
          </div>
          
          {/* Right side - Revolving Icons */}
          <div className="relative h-96 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="absolute inset-0 flex items-center justify-center">
              {techIcons.map((item, index) => {
                const angle = (index * 360) / techIcons.length;
                const radius = 120;
                return (
                  <div
                    key={index}
                    className="absolute w-16 h-16 rounded-full bg-card/20 backdrop-blur-sm border border-primary/20 flex items-center justify-center cyber-glow animate-icon-orbit"
                    style={{
                      transform: `rotate(${angle}deg) translateX(${radius}px) rotate(-${angle}deg)`,
                      animationDelay: `${index * 0.2}s`,
                      animationDuration: '8s'
                    }}
                  >
                    <item.Icon className={`w-8 h-8 ${item.color}`} />
                  </div>
                );
              })}
              
              {/* Center glow effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-primary/10 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;