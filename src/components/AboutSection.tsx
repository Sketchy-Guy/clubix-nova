const AboutSection = () => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Large ABOUT text background */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-10">
            <div className="text-9xl md:text-[12rem] font-bold cyber-text whitespace-nowrap">
              ABOUT ABOUT ABOUT
            </div>
          </div>
          
          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto animate-fade-in">
            <div className="text-center mb-12">
              <h2 className="text-5xl md:text-6xl font-bold cyber-text-lg mb-6">
                ABOUT
              </h2>
            </div>
            
            <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
              <p>
                <strong className="cyber-text">Bitbyte-TPC</strong> is a peer-learning community filled with tech-enthusiasts just like YOU!
              </p>
              
              <p>
                We intend to keep your interest kindled with regular thought-provoking sessions on Competitive coding, web, app, and game development, open source contributions, AI and ML (basically anything and everything that involves coding). We aim to help students and as a community we want to grow as much as possible in many domains of coding and development, be it Competitive Programming, Android, Web, Open Source, AI/ML, Ethical Hacking.
              </p>
              
              <p>
                You also get a chance to exhibit your skills and win prizes in events like Jamboree, Newbie, Commix and many more organised every now and then.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;