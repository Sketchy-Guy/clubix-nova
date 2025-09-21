import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import RoadmapsSection from "@/components/RoadmapsSection";
import EventsSection from "@/components/EventsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        <section id="home">
          <HeroSection />
        </section>
        
        <section id="about">
          <AboutSection />
        </section>
        
        <section id="services">
          <ServicesSection />
        </section>
        
        <section id="projects">
          <ProjectsSection />
        </section>
        
        <section id="roadmaps">
          <RoadmapsSection />
        </section>
        
        <section id="events">
          <EventsSection />
        </section>
        
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      
      {/* Footer */}
      <footer className="py-8 cyber-border border-b-0 border-l-0 border-r-0">
        <div className="container mx-auto px-6 text-center">
          <div className="cyber-text font-bold text-lg mb-2">
            &lt;TechClub/&gt; IIITDMJ
          </div>
          <p className="text-muted-foreground text-sm">
            Empowering minds through code. Building the future, one commit at a time.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
