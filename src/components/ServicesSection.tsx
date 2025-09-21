import { Monitor, Code, TestTube, Rocket } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Monitor,
      title: "Design",
      description: "Design is intelligence made visual",
      delay: "0s"
    },
    {
      icon: Code,
      title: "Develop",
      description: "Code can't lie, Comments can",
      delay: "0.2s"
    },
    {
      icon: TestTube,
      title: "Test",
      description: "Testing a product is a learning process",
      delay: "0.4s"
    },
    {
      icon: Rocket,
      title: "Deploy",
      description: "Deployment makes a project, product",
      delay: "0.6s"
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="cyber-card animate-fade-in-up group"
                style={{ animationDelay: service.delay }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-foreground">{service.title}</h3>
                  <Icon className="w-8 h-8 cyber-text group-hover:animate-glow-pulse" />
                </div>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;