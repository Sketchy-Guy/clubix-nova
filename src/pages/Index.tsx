import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import WhyUsSection from "@/components/WhyUsSection";
import ProjectsSection from "@/components/ProjectsSection";
import RoadmapsSection from "@/components/RoadmapsSection";
import MembersSection from "@/components/MembersSection";
import AlumniSection from "@/components/AlumniSection";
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
        
        <section id="why-us">
          <WhyUsSection />
        </section>
        
        <section id="projects">
          <ProjectsSection />
        </section>
        
        <section id="roadmaps">
          <RoadmapsSection />
        </section>
        
        <section id="members">
          <MembersSection />
        </section>
        
        <section id="alumni">
          <AlumniSection />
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
            TECHXERA - NIT BBSR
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
