import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Github, MessageCircle, Twitter } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="py-20" id="contact">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold cyber-text-lg mb-6">
            CONTACT
          </h2>
          <p className="text-xl text-muted-foreground">
            Ready to join our coding community? Get in touch!
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="cyber-card animate-fade-in">
            <h3 className="text-2xl font-bold cyber-text mb-6">Send us a message</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <Input 
                    className="cyber-border bg-muted/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input 
                    type="email"
                    className="cyber-border bg-muted/20"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <Input 
                  className="cyber-border bg-muted/20"
                  placeholder="What's this about?"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <Textarea 
                  className="cyber-border bg-muted/20 min-h-32"
                  placeholder="Tell us more..."
                />
              </div>
              
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground cyber-glow">
                Send Message
              </Button>
            </form>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="cyber-card">
              <h3 className="text-2xl font-bold cyber-text mb-6">Connect with us</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="cyber-border rounded-lg p-3">
                    <Mail className="w-6 h-6 cyber-text" />
                  </div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-muted-foreground">techclub@iiitdmj.ac.in</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="cyber-border rounded-lg p-3">
                    <Github className="w-6 h-6 cyber-text" />
                  </div>
                  <div>
                    <div className="font-semibold">GitHub</div>
                    <div className="text-muted-foreground">github.com/techclub-iiitdmj</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="cyber-border rounded-lg p-3">
                    <MessageCircle className="w-6 h-6 cyber-text" />
                  </div>
                  <div>
                    <div className="font-semibold">Discord</div>
                    <div className="text-muted-foreground">Join our server</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="cyber-border rounded-lg p-3">
                    <Twitter className="w-6 h-6 cyber-text" />
                  </div>
                  <div>
                    <div className="font-semibold">Twitter</div>
                    <div className="text-muted-foreground">@techclub_iiitdmj</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="cyber-card">
              <h4 className="text-xl font-bold cyber-text mb-4">Office Hours</h4>
              <div className="space-y-2 text-muted-foreground">
                <div>Monday - Friday: 6:00 PM - 8:00 PM</div>
                <div>Saturday: 2:00 PM - 6:00 PM</div>
                <div>Sunday: Closed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;