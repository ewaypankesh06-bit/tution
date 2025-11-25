import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { GraduationCap, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Registration = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    class: "",
    board: "",
    address: "",
    timing: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("registrations").insert([
        {
          student_name: formData.studentName,
          parent_name: formData.parentName,
          phone: formData.phone,
          class: formData.class,
          board: formData.board,
          address: formData.address,
          preferred_timing: formData.timing,
        },
      ]);

      if (error) throw error;

      toast({
        title: "Registration Successful! 🎉",
        description: "We'll contact you soon to schedule your free demo class.",
      });

      // Reset form
      setFormData({
        studentName: "",
        parentName: "",
        phone: "",
        class: "",
        board: "",
        address: "",
        timing: "",
      });
    } catch (error: any) {
      toast({
        title: "Registration Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-foreground">
      <Navigation />
      
      <div className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-12 relative">
            <Button
              onClick={() => navigate("/")}
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 text-foreground hover:text-secondary hover:bg-secondary/10"
            >
              <X className="w-6 h-6" />
            </Button>
            
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-br from-secondary to-accent p-4 rounded-2xl">
                <GraduationCap className="w-12 h-12 text-black" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Student Registration
            </h1>
            <p className="text-xl text-foreground">
              Book your FREE demo class today!
            </p>
          </div>

          <Card className="p-8 bg-dark-gray border-border shadow-[0_0_50px_rgba(212,175,55,0.15)] relative">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="studentName" className="text-foreground">Student Name *</Label>
                <Input
                  id="studentName"
                  required
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  className="bg-black border-border focus:border-secondary"
                  placeholder="Enter student's full name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="parentName" className="text-foreground">Parent Name *</Label>
                <Input
                  id="parentName"
                  required
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                  className="bg-black border-border focus:border-secondary"
                  placeholder="Enter parent's name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-foreground">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-black border-border focus:border-secondary"
                  placeholder="Enter 10-digit mobile number"
                  pattern="[0-9]{10}"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="class" className="text-foreground">Class *</Label>
                  <Select
                    required
                    value={formData.class}
                    onValueChange={(value) => setFormData({ ...formData, class: value })}
                  >
                    <SelectTrigger className="bg-black border-border focus:border-secondary">
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent className="bg-dark-gray border-border">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <SelectItem key={num} value={`${num}`}>
                          Class {num}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="board" className="text-foreground">Board *</Label>
                  <Select
                    required
                    value={formData.board}
                    onValueChange={(value) => setFormData({ ...formData, board: value })}
                  >
                    <SelectTrigger className="bg-black border-border focus:border-secondary">
                      <SelectValue placeholder="Select board" />
                    </SelectTrigger>
                    <SelectContent className="bg-dark-gray border-border">
                      <SelectItem value="CBSE">CBSE</SelectItem>
                      <SelectItem value="MP Board">MP Board</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timing" className="text-foreground">Preferred Timing *</Label>
                <Select
                  required
                  value={formData.timing}
                  onValueChange={(value) => setFormData({ ...formData, timing: value })}
                >
                  <SelectTrigger className="bg-black border-border focus:border-secondary">
                    <SelectValue placeholder="Select timing" />
                  </SelectTrigger>
                  <SelectContent className="bg-dark-gray border-border">
                    <SelectItem value="Morning">Morning</SelectItem>
                    <SelectItem value="Evening">Evening</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address" className="text-foreground">Address *</Label>
                <Textarea
                  id="address"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="bg-black border-border focus:border-secondary min-h-24"
                  placeholder="Enter complete address"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-secondary to-accent text-black font-bold text-lg py-6 hover:shadow-[0_0_40px_rgba(212,175,55,0.7)] transition-all"
              >
                {isSubmitting ? "Submitting..." : "Register Now"}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Registration;
