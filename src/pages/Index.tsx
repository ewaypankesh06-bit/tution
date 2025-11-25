import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { CheckCircle2, BookOpen, Users, Award, Clock, MapPin, Phone } from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";

const Index = () => {
  const features = [
    { icon: BookOpen, text: "1st to 8th Class — CBSE & MP Board" },
    { icon: CheckCircle2, text: "Homework Support + Doubt Clearing" },
    { icon: Award, text: "Weekly Test & Monthly Report" },
    { icon: Users, text: "Focus: Maths, English & Science" },
    { icon: Clock, text: "Flexible Timings Available" },
  ];

  return (
    <div className="min-h-screen bg-black text-foreground">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-dark-gray to-black opacity-90" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold">
                <span className="bg-gradient-to-r from-secondary via-accent to-secondary bg-clip-text text-transparent animate-gradient">
                  SCHOLARS HOME TUITION
                </span>
              </h1>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                <span className="text-lg">Freeganj, Ujjain (M.P.)</span>
              </div>
            </div>
            
            <p className="text-2xl md:text-3xl font-light text-foreground">
              "Give Your Child the Benefit of <span className="text-secondary font-semibold">PERSONAL</span> Coaching!"
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/registration">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-secondary to-accent text-black font-bold text-lg px-8 py-6 hover:shadow-[0_0_40px_rgba(212,175,55,0.7)] transition-all transform hover:scale-105"
                >
                  Book Free Demo Class
                </Button>
              </Link>
              <a href="tel:8120753982">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-black font-bold text-lg px-8 py-6 transition-all"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  8120753982
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-black via-dark-gray to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(212,175,55,0.05),transparent_50%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-secondary via-accent to-secondary bg-clip-text text-transparent">
            Why Choose Us?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-8 bg-dark-gray/50 backdrop-blur border-border hover:border-secondary transition-all hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] group"
              >
                <feature.icon className="w-14 h-14 text-secondary mb-6 group-hover:scale-110 transition-transform" />
                <p className="text-lg text-white font-medium leading-relaxed">{feature.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-dark-gray via-black to-dark-gray relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(212,175,55,0.08),transparent_50%)]" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Ready to Transform Your Child's <span className="text-secondary">Learning Journey?</span>
            </h2>
            <p className="text-xl text-white/80">
              Join hundreds of students who have improved their grades with personalized attention
            </p>
            <Link to="/registration">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-secondary to-accent text-black font-bold text-xl px-12 py-8 hover:shadow-[0_0_50px_rgba(212,175,55,0.8)] transition-all transform hover:scale-105"
              >
                Register Now - It's Free!
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-border bg-black">
        <div className="container mx-auto px-4 text-center text-white/60">
          <p className="text-base">© 2025 Scholars Home Tuition - Ujjain. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
