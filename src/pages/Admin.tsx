import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Edit, Trash2 } from "lucide-react";

const Admin = () => {
  const { user, isOrganizer, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [announcementTitle, setAnnouncementTitle] = useState("");
  const [announcementContent, setAnnouncementContent] = useState("");
  const [teamName, setTeamName] = useState("");
  const [teamDomain, setTeamDomain] = useState("");
  const [teams, setTeams] = useState<any[]>([]);
  const [editingTeam, setEditingTeam] = useState<any>(null);

  useEffect(() => {
    if (!loading && (!user || !isOrganizer)) {
      toast({
        title: "Access Denied",
        description: "Only organizers can access this page.",
        variant: "destructive",
      });
      navigate("/dashboard");
    }
  }, [user, isOrganizer, loading, navigate, toast]);

  useEffect(() => {
    if (isOrganizer) {
      fetchTeams();
    }
  }, [isOrganizer]);

  const fetchTeams = async () => {
    const { data } = await supabase.from("teams").select("*").order("name");
    setTeams(data || []);
  };

  const handleAddAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      const { error } = await supabase.from("announcements").insert({
        title: announcementTitle,
        content: announcementContent,
        created_by: user.id,
      });

      if (error) throw error;

      toast({ title: "Success", description: "Announcement added successfully" });
      setAnnouncementTitle("");
      setAnnouncementContent("");
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  const handleAddTeam = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const { error } = await supabase.from("teams").insert({
        name: teamName,
        domain: teamDomain,
      });

      if (error) throw error;

      toast({ title: "Success", description: "Team added successfully" });
      setTeamName("");
      setTeamDomain("");
      fetchTeams();
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  const handleUpdateScore = async (teamId: string, newScore: number) => {
    try {
      const { error } = await supabase
        .from("teams")
        .update({ score: newScore })
        .eq("id", teamId);

      if (error) throw error;

      toast({ title: "Success", description: "Score updated successfully" });
      fetchTeams();
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  const handleDeleteTeam = async (teamId: string) => {
    try {
      const { error } = await supabase.from("teams").delete().eq("id", teamId);

      if (error) throw error;

      toast({ title: "Success", description: "Team deleted successfully" });
      fetchTeams();
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar isOrganizer={isOrganizer} />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 gradient-primary bg-clip-text text-transparent">
            Admin Panel
          </h1>
          <p className="text-muted-foreground">Manage teams and announcements</p>
        </div>

        <Tabs defaultValue="announcements" className="max-w-4xl">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="announcements">Announcements</TabsTrigger>
            <TabsTrigger value="teams">Teams & Scores</TabsTrigger>
          </TabsList>

          <TabsContent value="announcements">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Add Announcement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddAnnouncement} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={announcementTitle}
                      onChange={(e) => setAnnouncementTitle(e.target.value)}
                      placeholder="Announcement title"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="content">Content</Label>
                    <Textarea
                      id="content"
                      value={announcementContent}
                      onChange={(e) => setAnnouncementContent(e.target.value)}
                      placeholder="Announcement content"
                      rows={4}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full gradient-primary">
                    Post Announcement
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="teams" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Add Team
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddTeam} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="team-name">Team Name</Label>
                    <Input
                      id="team-name"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      placeholder="Team name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="domain">Domain</Label>
                    <Select value={teamDomain} onValueChange={setTeamDomain} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select domain" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Web">Web</SelectItem>
                        <SelectItem value="ML">ML</SelectItem>
                        <SelectItem value="Design">Design</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" className="w-full gradient-primary">
                    Add Team
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Edit className="w-5 h-5" />
                  Manage Teams
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teams.map((team) => (
                    <div
                      key={team.id}
                      className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border"
                    >
                      <div className="flex-1">
                        <h3 className="font-semibold">{team.name}</h3>
                        <p className="text-sm text-muted-foreground">{team.domain}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          defaultValue={team.score}
                          className="w-20"
                          onBlur={(e) => handleUpdateScore(team.id, parseInt(e.target.value) || 0)}
                        />
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => handleDeleteTeam(team.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {teams.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">No teams added yet</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Admin;
