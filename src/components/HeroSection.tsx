import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted"></div>
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-cyber-float"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-cyber-float" style={{ animationDelay: '1s' }}></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Hero text */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-6xl md:text-8xl font-bold cyber-text-lg leading-tight">
                Talk is cheap.
              </h1>
              <h2 className="text-4xl md:text-6xl font-bold text-foreground">
                Show me the code.
              </h2>
            </div>
            
            <p className="text-xl text-muted-foreground max-w-lg">
              &lt;p&gt;An open coding community where you can explore, collaborate, and engage with friends on various coding activities and projects.&lt;/p&gt;
            </p>
            
            <div className="flex gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground cyber-glow">
                Join the Community
              </Button>
              <Button variant="outline" size="lg" className="border-primary/30 hover:border-primary">
                View Projects
              </Button>
            </div>
          </div>
          
          {/* Right side - Code block with syntax highlighting */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="code-block cyber-glow">
              <div className="space-y-2">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="space-y-1 text-sm">
                  <div>
                    <span className="text-purple-400">if</span>
                    <span className="text-white">(</span>
                    <span className="text-blue-300">youWantToLearn</span>
                    <span className="text-white"> === </span>
                    <span className="text-green-300">true</span>
                    <span className="text-white">) </span>
                    <span className="text-blue-300">click</span>
                    <span className="text-white">();</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;