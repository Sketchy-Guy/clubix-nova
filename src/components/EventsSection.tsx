import { Calendar, Users, Award, Code2 } from "lucide-react";

const EventsSection = () => {
  const events = [
    {
      title: "Jamboree",
      description: "Annual coding festival with multiple competitions and workshops",
      type: "Competition",
      participants: "500+",
      icon: Award
    },
    {
      title: "Newbie",
      description: "Beginner-friendly programming contests to welcome newcomers",
      type: "Contest",
      participants: "200+",
      icon: Code2
    },
    {
      title: "Commix",
      description: "Community mixer events for networking and collaboration",
      type: "Networking",
      participants: "150+",
      icon: Users
    },
    {
      title: "Tech Talks",
      description: "Weekly sessions on latest technologies and industry trends",
      type: "Workshop",
      participants: "100+",
      icon: Calendar
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold cyber-text-lg mb-6">
            EVENTS
          </h2>
          <p className="text-xl text-muted-foreground">
            Join our exciting events and competitions to showcase your skills
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, index) => {
            const Icon = event.icon;
            return (
              <div
                key={event.title}
                className="cyber-card animate-fade-in-up group"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="cyber-border rounded-lg p-3 group-hover:cyber-glow transition-all duration-300">
                    <Icon className="w-8 h-8 cyber-text" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold cyber-text">{event.title}</h3>
                      <span className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full">
                        {event.type}
                      </span>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{event.description}</p>
                    
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 cyber-text" />
                      <span className="text-foreground">{event.participants} participants</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;