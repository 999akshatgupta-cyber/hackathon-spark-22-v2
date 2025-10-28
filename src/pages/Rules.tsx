import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollText, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Rules = () => {
  const { user, isOrganizer } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/auth");
    }
  }, [user, navigate]);

  const rules = [
    {
      title: "Team Formation",
      description: "Teams must consist of 2-4 members. All team members must be registered participants.",
    },
    {
      title: "Project Domains",
      description: "Choose one domain for your project: Web Development, Machine Learning, or Design.",
    },
    {
      title: "Original Work",
      description: "All submissions must be original work created during the hackathon period.",
    },
    {
      title: "Code Submission",
      description: "Projects must be submitted via GitHub with a detailed README explaining the project.",
    },
    {
      title: "Presentation",
      description: "Each team will have 5 minutes to present their project to the judges.",
    },
    {
      title: "Judging Criteria",
      description: "Projects will be evaluated on innovation, technical complexity, design, and presentation.",
    },
    {
      title: "Code of Conduct",
      description: "All participants must adhere to the hackathon's code of conduct. Be respectful and collaborative.",
    },
    {
      title: "Timeline",
      description: "The hackathon runs for 24 hours. All submissions must be completed before the deadline.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar isOrganizer={isOrganizer} />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <ScrollText className="w-12 h-12 mx-auto mb-4 text-primary animate-glow" />
          <h1 className="text-4xl font-bold mb-2 gradient-primary bg-clip-text text-transparent">
            Hackathon Rules
          </h1>
          <p className="text-muted-foreground">Please read and follow these guidelines</p>
        </div>

        <div className="max-w-4xl mx-auto grid gap-4">
          {rules.map((rule, index) => (
            <Card key={index} className="glass-card border-border/50 hover:border-primary/50 transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                  <span>{rule.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/90 pl-8">{rule.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="glass-card border-primary/50 mt-8 max-w-4xl mx-auto">
          <CardContent className="py-6">
            <p className="text-center text-muted-foreground">
              Questions about the rules? Contact the organizers through the announcements page.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Rules;
