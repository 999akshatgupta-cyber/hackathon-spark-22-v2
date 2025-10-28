import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

interface Team {
  id: string;
  name: string;
  domain: string;
  score: number;
}

const Teams = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [filteredTeams, setFilteredTeams] = useState<Team[]>([]);
  const [selectedDomain, setSelectedDomain] = useState<string>("All");
  const [loading, setLoading] = useState(true);
  const { user, isOrganizer } = useAuth();
  const navigate = useNavigate();

  const domains = ["All", "Web", "ML", "Design"];

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }

    fetchTeams();
  }, [user, navigate]);

  useEffect(() => {
    if (selectedDomain === "All") {
      setFilteredTeams(teams);
    } else {
      setFilteredTeams(teams.filter((team) => team.domain === selectedDomain));
    }
  }, [selectedDomain, teams]);

  const fetchTeams = async () => {
    try {
      const { data, error } = await supabase
        .from("teams")
        .select("*")
        .order("name", { ascending: true });

      if (error) throw error;
      setTeams(data || []);
      setFilteredTeams(data || []);
    } catch (error) {
      console.error("Error fetching teams:", error);
    } finally {
      setLoading(false);
    }
  };

  const getDomainColor = (domain: string) => {
    switch (domain) {
      case "Web":
        return "bg-secondary text-secondary-foreground";
      case "ML":
        return "bg-primary text-primary-foreground";
      case "Design":
        return "bg-accent text-accent-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar isOrganizer={isOrganizer} />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 gradient-primary bg-clip-text text-transparent">
            Teams
          </h1>
          <p className="text-muted-foreground">Browse all participating teams</p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {domains.map((domain) => (
            <Button
              key={domain}
              variant={selectedDomain === domain ? "default" : "outline"}
              onClick={() => setSelectedDomain(domain)}
              className={selectedDomain === domain ? "gradient-primary" : ""}
            >
              {domain}
            </Button>
          ))}
        </div>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="glass-card animate-pulse">
                <CardContent className="h-32" />
              </Card>
            ))}
          </div>
        ) : filteredTeams.length === 0 ? (
          <Card className="glass-card">
            <CardContent className="py-12 text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                {selectedDomain === "All" ? "No teams registered yet" : `No teams in ${selectedDomain} domain`}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTeams.map((team) => (
              <Card key={team.id} className="glass-card border-border/50 hover:border-primary/50 transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Users className="w-5 h-5 text-primary" />
                    {team.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge className={getDomainColor(team.domain)} variant="secondary">
                      {team.domain}
                    </Badge>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-primary">{team.score}</span>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Teams;
