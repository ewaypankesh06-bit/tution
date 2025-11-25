import { Navigation } from "@/components/ui/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, MessageCircle, Mail } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-black text-foreground">
      <Navigation />
      
      <div className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Get In Touch
            </h1>
            <p className="text-xl text-muted-foreground">
              We're here to answer your questions and help your child succeed
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card className="p-8 bg-dark-gray border-border hover:border-secondary transition-all group">
              <Phone className="w-12 h-12 text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-2 text-foreground">Call Us</h3>
              <p className="text-muted-foreground mb-4">
                Speak directly with us to discuss your child's needs
              </p>
              <a href="tel:8120753982">
                <Button className="bg-gradient-to-r from-secondary to-accent text-black font-bold w-full">
                  8120753982
                </Button>
              </a>
            </Card>

            <Card className="p-8 bg-dark-gray border-border hover:border-secondary transition-all group">
              <MessageCircle className="w-12 h-12 text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-2 text-foreground">WhatsApp</h3>
              <p className="text-muted-foreground mb-4">
                Quick response on WhatsApp for instant queries
              </p>
              <a href="https://wa.me/918120753982" target="_blank" rel="noopener noreferrer">
                <Button className="bg-gradient-to-r from-secondary to-accent text-black font-bold w-full">
                  Message on WhatsApp
                </Button>
              </a>
            </Card>
          </div>

          <Card className="p-8 bg-dark-gray border-border shadow-[0_0_50px_rgba(212,175,55,0.15)]">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-8 h-8 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-foreground">Visit Us</h3>
                  <p className="text-lg text-muted-foreground mb-4">
                    Freeganj, Ujjain (M.P.)
                  </p>
                  <p className="text-muted-foreground">
                    Classes are conducted at students' homes in the Freeganj area and nearby localities. 
                    Contact us to check if we serve your area.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-border">
                <div className="aspect-video w-full bg-muted rounded-lg overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58899.64445194859!2d75.73698639999999!3d23.182367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39637469de84fb69%3A0x8e010d7fa2ca2087!2sFreeganj%2C%20Ujjain%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Scholars Home Tuition Location"
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-dark-gray border-border mt-6">
            <div className="text-center space-y-4">
              <Mail className="w-12 h-12 text-secondary mx-auto" />
              <h3 className="text-2xl font-bold text-foreground">Operating Hours</h3>
              <p className="text-lg text-muted-foreground">
                Monday - Saturday: 8:00 AM - 8:00 PM
              </p>
              <p className="text-muted-foreground">
                Sunday: By appointment only
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
