import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Github, Linkedin, Twitter, Mail, Building } from "lucide-react";
import { Button } from "@/components/ui/button";

const AlumniSection = () => {
  const alumni = [
    {
      name: "Dr. Rajesh Kumar",
      role: "Software Engineer",
      company: "Google",
      year: "2020",
      image: "/placeholder.svg",
      bio: "Working on distributed systems and cloud infrastructure at Google.",
      social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        email: "rajesh@gmail.com"
      },
      achievements: ["GSoC Winner", "ICPC Regionalist", "Published Researcher"]
    },
    {
      name: "Priya Sharma",
      role: "ML Engineer",
      company: "Microsoft",
      year: "2019",
      image: "/placeholder.svg",
      bio: "Leading AI research initiatives and machine learning projects at Microsoft.",
      social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        email: "priya@microsoft.com"
      },
      achievements: ["MLH Fellow", "Kaggle Expert", "Tech Speaker"]
    },
    {
      name: "Amit Patel",
      role: "Senior Developer",
      company: "Amazon",
      year: "2021",
      image: "/placeholder.svg",
      bio: "Building scalable e-commerce solutions and mentoring junior developers.",
      social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        email: "amit@amazon.com"
      },
      achievements: ["Hackathon Winner", "Open Source Contributor", "Team Lead"]
    },
    {
      name: "Sneha Reddy",
      role: "Startup Founder",
      company: "TechStart Inc.",
      year: "2018",
      image: "/placeholder.svg",
      bio: "Founded successful edtech startup focusing on coding education.",
      social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        email: "sneha@techstart.com"
      },
      achievements: ["Entrepreneur", "Forbes 30 Under 30", "Angel Investor"]
    },
    {
      name: "Vikash Singh",
      role: "Data Scientist",
      company: "Meta",
      year: "2022",
      image: "/placeholder.svg",
      bio: "Working on recommendation systems and user behavior analytics.",
      social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        email: "vikash@meta.com"
      },
      achievements: ["Research Publications", "Data Science Competitions", "Mentor"]
    },
    {
      name: "Ananya Das",
      role: "DevOps Engineer",
      company: "Netflix",
      year: "2020",
      image: "/placeholder.svg",
      bio: "Managing cloud infrastructure and deployment pipelines at scale.",
      social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        email: "ananya@netflix.com"
      },
      achievements: ["Cloud Certifications", "Conference Speaker", "Open Source Maintainer"]
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-muted/10 via-background to-muted/10"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold cyber-text-lg mb-6">
            Our Alumni
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Success stories from TECHXERA graduates now making their mark in the tech industry
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {alumni.map((alumnus, index) => (
            <Card 
              key={alumnus.name} 
              className="cyber-border bg-card/30 backdrop-blur-sm hover:bg-card/50 transition-all duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <Avatar className="w-20 h-20 ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300">
                    <AvatarImage src={alumnus.image} alt={alumnus.name} />
                    <AvatarFallback className="text-lg font-bold">
                      {alumnus.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-1">{alumnus.name}</h3>
                    <p className="text-primary font-medium text-sm mb-1">{alumnus.role}</p>
                    <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm mb-2">
                      <Building className="w-4 h-4" />
                      <span>{alumnus.company}</span>
                      <span>•</span>
                      <span>Class of {alumnus.year}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{alumnus.bio}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 justify-center mb-4">
                    {alumnus.achievements.map((achievement) => (
                      <span 
                        key={achievement}
                        className="px-2 py-1 text-xs bg-accent/20 text-accent-foreground rounded-full border border-accent/30"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-2">
                    {alumnus.social.github && (
                      <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-primary/10">
                        <Github className="w-3 h-3" />
                      </Button>
                    )}
                    {alumnus.social.linkedin && (
                      <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-primary/10">
                        <Linkedin className="w-3 h-3" />
                      </Button>
                    )}
                    {alumnus.social.twitter && (
                      <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-primary/10">
                        <Twitter className="w-3 h-3" />
                      </Button>
                    )}
                    {alumnus.social.email && (
                      <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-primary/10">
                        <Mail className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AlumniSection;