import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Github, Linkedin, Twitter, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const MembersSection = () => {
  const members = [
    {
      name: "John Doe",
      role: "President",
      image: "/placeholder.svg",
      bio: "Full-stack developer passionate about open source and competitive programming.",
      social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        email: "john@techxera.com"
      },
      skills: ["React", "Node.js", "Python", "Competitive Programming"]
    },
    {
      name: "Jane Smith",
      role: "Vice President",
      image: "/placeholder.svg",
      bio: "ML enthusiast and hackathon winner with expertise in AI/ML projects.",
      social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        email: "jane@techxera.com"
      },
      skills: ["Machine Learning", "Python", "TensorFlow", "Data Science"]
    },
    {
      name: "Alex Johnson",
      role: "Technical Lead",
      image: "/placeholder.svg",
      bio: "Systems architect and cloud computing specialist.",
      social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        email: "alex@techxera.com"
      },
      skills: ["Cloud Computing", "DevOps", "Kubernetes", "System Design"]
    },
    {
      name: "Sarah Wilson",
      role: "Events Coordinator",
      image: "/placeholder.svg",
      bio: "Community builder and event organizer with a passion for bringing people together.",
      social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        email: "sarah@techxera.com"
      },
      skills: ["Event Management", "Community Building", "Public Speaking", "Marketing"]
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/10 to-background"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold cyber-text-lg mb-6">
            Our Team
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet the passionate individuals driving TECHXERA forward
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {members.map((member, index) => (
            <Card 
              key={member.name} 
              className="cyber-border bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <Avatar className="w-24 h-24 ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300">
                    <AvatarImage src={member.image} alt={member.name} />
                    <AvatarFallback className="text-lg font-bold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-2">{member.role}</p>
                    <p className="text-sm text-muted-foreground mb-4">{member.bio}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 justify-center mb-4">
                    {member.skills.map((skill) => (
                      <span 
                        key={skill}
                        className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full border border-primary/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-3">
                    {member.social.github && (
                      <Button variant="ghost" size="sm" className="w-10 h-10 p-0 hover:bg-primary/10">
                        <Github className="w-4 h-4" />
                      </Button>
                    )}
                    {member.social.linkedin && (
                      <Button variant="ghost" size="sm" className="w-10 h-10 p-0 hover:bg-primary/10">
                        <Linkedin className="w-4 h-4" />
                      </Button>
                    )}
                    {member.social.twitter && (
                      <Button variant="ghost" size="sm" className="w-10 h-10 p-0 hover:bg-primary/10">
                        <Twitter className="w-4 h-4" />
                      </Button>
                    )}
                    {member.social.email && (
                      <Button variant="ghost" size="sm" className="w-10 h-10 p-0 hover:bg-primary/10">
                        <Mail className="w-4 h-4" />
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

export default MembersSection;