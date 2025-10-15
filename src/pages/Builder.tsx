import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Shield, Eye, Lock, Cpu, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

type BuildStage = "idle" | "generating" | "monitoring" | "scanning" | "ready" | "complete";

const Builder = () => {
  const [appName, setAppName] = useState("");
  const [appDescription, setAppDescription] = useState("");
  const [buildStage, setBuildStage] = useState<BuildStage>("idle");
  const { toast } = useToast();

  const handleBuild = async () => {
    if (!appName.trim()) {
      toast({
        title: "Error",
        description: "Please enter an app name",
        variant: "destructive",
      });
      return;
    }

    // Simulate build process
    setBuildStage("generating");
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setBuildStage("monitoring");
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setBuildStage("scanning");
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setBuildStage("ready");
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setBuildStage("complete");
    
    toast({
      title: "Success!",
      description: `${appName} is ready for deployment`,
    });
  };

  const getStageInfo = () => {
    switch (buildStage) {
      case "generating":
        return { icon: Cpu, text: "TRINITY AI: Generating app layout and functions...", color: "text-primary" };
      case "monitoring":
        return { icon: Eye, text: "EAGLE EYE: Monitoring resources and security", color: "text-secondary" };
      case "scanning":
        return { icon: Shield, text: "CYBER SHIELD X: Running integrity scan (100%)", color: "text-accent" };
      case "ready":
        return { icon: Lock, text: "SENTINEL S: Ready for publishing", color: "text-success" };
      case "complete":
        return { icon: CheckCircle, text: "Build Complete! Ready to deploy.", color: "text-success" };
      default:
        return null;
    }
  };

  const stageInfo = getStageInfo();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">SG APP BUILDER</h1>
          </div>
          <nav className="flex gap-4">
            <Button variant="ghost" asChild>
              <Link to="/">Dashboard</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/trinity">TRINITY AI</Link>
            </Button>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Page Header */}
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold">Visual App Builder</h1>
            <p className="text-muted-foreground">
              Create apps with AI assistance - No code required
            </p>
          </div>

          {/* Main Build Card */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Create New App</CardTitle>
              <CardDescription>
                TRINITY AI will generate your app structure, UI templates, and security configuration
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="appName">App Name</Label>
                <Input
                  id="appName"
                  placeholder="e.g., SG Emergency Alert"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  disabled={buildStage !== "idle" && buildStage !== "complete"}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="appDescription">App Description</Label>
                <Textarea
                  id="appDescription"
                  placeholder="Describe what your app should do..."
                  value={appDescription}
                  onChange={(e) => setAppDescription(e.target.value)}
                  rows={4}
                  disabled={buildStage !== "idle" && buildStage !== "complete"}
                />
              </div>

              {/* Build Status */}
              {stageInfo && (
                <Card className="bg-gradient-cyber border-primary/20">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      {buildStage === "complete" ? (
                        <stageInfo.icon className={`h-6 w-6 ${stageInfo.color}`} />
                      ) : (
                        <Loader2 className={`h-6 w-6 ${stageInfo.color} animate-spin`} />
                      )}
                      <span className={`font-medium ${stageInfo.color}`}>{stageInfo.text}</span>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button
                  onClick={handleBuild}
                  disabled={buildStage !== "idle" && buildStage !== "complete"}
                  className="flex-1"
                  size="lg"
                >
                  {buildStage !== "idle" && buildStage !== "complete" ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Building...
                    </>
                  ) : (
                    <>
                      <Cpu className="mr-2 h-5 w-5" />
                      {buildStage === "complete" ? "Build Another App" : "Build App"}
                    </>
                  )}
                </Button>
                {buildStage === "complete" && (
                  <Button variant="outline" size="lg">
                    <Shield className="mr-2 h-5 w-5" />
                    Deploy to Bazaar
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* AI Systems Status */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card className={buildStage === "generating" ? "border-primary shadow-glow" : ""}>
              <CardContent className="pt-6 text-center">
                <Cpu className={`h-8 w-8 mx-auto mb-2 ${buildStage === "generating" ? "text-primary" : "text-muted-foreground"}`} />
                <p className="text-sm font-medium">TRINITY AI</p>
                <Badge variant={buildStage === "generating" ? "default" : "secondary"} className="mt-2">
                  {buildStage === "generating" ? "Active" : "Standby"}
                </Badge>
              </CardContent>
            </Card>

            <Card className={buildStage === "monitoring" ? "border-secondary shadow-glow" : ""}>
              <CardContent className="pt-6 text-center">
                <Eye className={`h-8 w-8 mx-auto mb-2 ${buildStage === "monitoring" ? "text-secondary" : "text-muted-foreground"}`} />
                <p className="text-sm font-medium">EAGLE EYE</p>
                <Badge variant={buildStage === "monitoring" ? "default" : "secondary"} className="mt-2">
                  {buildStage === "monitoring" ? "Active" : "Standby"}
                </Badge>
              </CardContent>
            </Card>

            <Card className={buildStage === "scanning" ? "border-accent shadow-glow" : ""}>
              <CardContent className="pt-6 text-center">
                <Shield className={`h-8 w-8 mx-auto mb-2 ${buildStage === "scanning" ? "text-accent" : "text-muted-foreground"}`} />
                <p className="text-sm font-medium">CYBER SHIELD X</p>
                <Badge variant={buildStage === "scanning" ? "default" : "secondary"} className="mt-2">
                  {buildStage === "scanning" ? "Scanning" : "Standby"}
                </Badge>
              </CardContent>
            </Card>

            <Card className={buildStage === "ready" || buildStage === "complete" ? "border-success shadow-glow" : ""}>
              <CardContent className="pt-6 text-center">
                <Lock className={`h-8 w-8 mx-auto mb-2 ${buildStage === "ready" || buildStage === "complete" ? "text-success" : "text-muted-foreground"}`} />
                <p className="text-sm font-medium">SENTINEL S</p>
                <Badge variant={buildStage === "ready" || buildStage === "complete" ? "default" : "secondary"} className="mt-2">
                  {buildStage === "ready" || buildStage === "complete" ? "Ready" : "Standby"}
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* Command Reference */}
          <Card>
            <CardHeader>
              <CardTitle>Command Reference</CardTitle>
              <CardDescription>SG-COMMAND syntax for advanced users</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 font-mono text-sm">
              <div className="bg-muted p-3 rounded">
                <span className="text-primary">sgapp create</span> [AppName] - Generate full app structure
              </div>
              <div className="bg-muted p-3 rounded">
                <span className="text-secondary">sgapp assist</span> [function] - AI optimization help
              </div>
              <div className="bg-muted p-3 rounded">
                <span className="text-accent">sgapp preview</span> [device] - Open TRINITY Emulator
              </div>
              <div className="bg-muted p-3 rounded">
                <span className="text-success">sgapp publish</span> [AppName] - Deploy to SG APPS BAZAAR
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Builder;
