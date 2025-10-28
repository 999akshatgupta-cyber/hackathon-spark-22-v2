import { useEffect, useState } from "react";
import { teamsAPI } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, TrendingUp } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

interface Team {
  _id: string;
  name: string;
  domain: string;
  score: number;
  members: string[];
  createdAt: string;
}

const Dashboard = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, isOrganizer } = useAuth();
  const navigate = useNavigate();

  const fetchTeams = async () => {
    try {
      const data = await teamsAPI.getTeams();
      setTeams(data);
    } catch (error) {
      console.error('Failed to fetch teams:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }

    fetchTeams();

    // Set up polling for real-time updates (every 5 seconds)
    const interval = setInterval(fetchTeams, 5000);

    return () => clearInterval(interval);
  }, [user, navigate]);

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
            Live Leaderboard
          </h1>
          <p className="text-muted-foreground">Real-time team rankings and scores</p>
        </div>

        {loading ? (
          <div className="grid gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="glass-card animate-pulse">
                <CardContent className="h-24" />
              </Card>
            ))}
          </div>
        ) : teams.length === 0 ? (
          <Card className="glass-card">
            <CardContent className="py-12 text-center">
              <Trophy className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No teams registered yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {teams.map((team, index) => (
              <Card
                key={team._id}
                className={`glass-card border-border/50 transition-all hover:scale-[1.02] ${
                  index === 0 ? "border-primary glow-primary" : ""
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${
                        index === 0
                          ? "gradient-primary text-white"
                          : index === 1
                          ? "bg-secondary text-secondary-foreground"
                          : index === 2
                          ? "bg-accent text-accent-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {index + 1}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl font-bold truncate">{team.name}</h3>
                        {index === 0 && <Trophy className="w-5 h-5 text-primary flex-shrink-0" />}
                      </div>
                      <Badge className={getDomainColor(team.domain)} variant="secondary">
                        {team.domain}
                      </Badge>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-2 justify-end mb-1">
                        <TrendingUp className="w-4 h-4 text-success" />
                        <span className="text-3xl font-bold text-primary">{team.score}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">points</p>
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

export default Dashboard;
