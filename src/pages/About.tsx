import { Navigation } from "@/components/ui/navigation";
import { Card } from "@/components/ui/card";
import { Award, Target, Heart, Code } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-black text-foreground">
      <Navigation />
      
      <div className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              About Our Founder
            </h1>
          </div>

          <Card className="p-8 md:p-12 bg-dark-gray border-border shadow-[0_0_50px_rgba(212,175,55,0.15)] mb-12">
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center">
                    <span className="text-5xl font-bold text-black">PM</span>
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl font-bold text-secondary mb-2">Pankesh Meena</h2>
                  <p className="text-xl text-muted-foreground">Software Engineer & Founder</p>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-lg text-foreground/90 leading-relaxed">
                  With a unique blend of technology and education expertise, Pankesh Meena founded Scholars Home Tuition 
                  to revolutionize personalized learning in Ujjain. As a professional software engineer, he brings 
                  innovative teaching methodologies and a deep understanding of how students learn best.
                </p>
                <p className="text-lg text-foreground/90 leading-relaxed">
                  His vision is to provide every student with personalized attention and quality education that goes 
                  beyond textbooks, fostering critical thinking and problem-solving skills that prepare them for 
                  future challenges.
                </p>
              </div>
            </div>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 bg-dark-gray border-border hover:border-secondary transition-all group">
              <Target className="w-12 h-12 text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2 text-foreground">Our Mission</h3>
              <p className="text-muted-foreground">
                To provide quality education with personalized attention, ensuring every student reaches their full potential.
              </p>
            </Card>

            <Card className="p-6 bg-dark-gray border-border hover:border-secondary transition-all group">
              <Heart className="w-12 h-12 text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2 text-foreground">Our Approach</h3>
              <p className="text-muted-foreground">
                Individual attention, regular assessments, and a nurturing environment that builds confidence.
              </p>
            </Card>

            <Card className="p-6 bg-dark-gray border-border hover:border-secondary transition-all group">
              <Award className="w-12 h-12 text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2 text-foreground">Experience</h3>
              <p className="text-muted-foreground">
                Years of teaching experience combined with modern educational techniques and technology integration.
              </p>
            </Card>

            <Card className="p-6 bg-dark-gray border-border hover:border-secondary transition-all group">
              <Code className="w-12 h-12 text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2 text-foreground">Tech-Enabled</h3>
              <p className="text-muted-foreground">
                Optional coding and computer basics to prepare students for the digital age.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
