import techxeraLogo from "@/assets/techxera-logo.png";
import logisaarLogo from "@/assets/logisaar-logo.png";

const ProjectsSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold cyber-text-lg mb-6">
            PROJECTS
          </h2>
          <p className="text-xl text-muted-foreground">
            Our featured collaborative projects and initiatives
          </p>
        </div>
        
        {/* Featured Projects */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="cyber-card animate-fade-in p-8">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold cyber-text mb-4">
                TECHXERA X LogiSaar
              </h3>
              <p className="text-lg text-muted-foreground">
                A collaborative initiative bringing together innovation and purpose-driven development
              </p>
            </div>
            
            <div className="flex justify-center items-center gap-12 mb-8">
              <div className="text-center animate-cyber-float">
                <img 
                  src={techxeraLogo} 
                  alt="TECHXERA Logo" 
                  className="w-24 h-24 mx-auto mb-4 cyber-glow"
                />
                <h4 className="text-xl font-bold cyber-text">TECHXERA</h4>
                <p className="text-sm text-muted-foreground">Innovation Hub</p>
              </div>
              
              <div className="text-4xl cyber-text animate-glow-pulse">×</div>
              
              <div className="text-center animate-cyber-float" style={{ animationDelay: '1s' }}>
                <img 
                  src={logisaarLogo} 
                  alt="LogiSaar Logo" 
                  className="w-24 h-24 mx-auto mb-4 cyber-glow"
                />
                <h4 className="text-xl font-bold cyber-text">LogiSaar</h4>
                <p className="text-sm text-muted-foreground">Code with Purpose. Logic with Soul.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Open Source Contributions",
              description: "Contributing to major open source projects and maintaining our own repositories",
              delay: "0s"
            },
            {
              title: "Competitive Programming",
              description: "Training sessions and contests to sharpen algorithmic thinking",
              delay: "0.2s"
            },
            {
              title: "Web Development",
              description: "Full-stack web applications using modern frameworks and technologies",
              delay: "0.4s"
            },
            {
              title: "Mobile App Development",
              description: "Cross-platform mobile applications for Android and iOS",
              delay: "0.6s"
            },
            {
              title: "AI/ML Projects",
              description: "Machine learning models and artificial intelligence applications",
              delay: "0.8s"
            },
            {
              title: "Game Development",
              description: "Interactive games and simulations using various game engines",
              delay: "1s"
            }
          ].map((project, index) => (
            <div
              key={project.title}
              className="cyber-card animate-fade-in-up"
              style={{ animationDelay: project.delay }}
            >
              <h4 className="text-xl font-bold cyber-text mb-3">{project.title}</h4>
              <p className="text-muted-foreground">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
