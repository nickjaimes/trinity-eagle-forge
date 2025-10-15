import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, Eye, Shield, Lock, Zap, Code, Smartphone, CheckCircle } from "lucide-react";

const Dashboard = () => {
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
              <Link to="/builder">App Builder</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/trinity">TRINITY AI</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Build, Innovate, Protect
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            AI-Powered App Development Platform guided by TRINITY AI's intelligence and EAGLE EYE's vision,
            secured by CYBER SHIELD X, protected by SENTINEL S
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button size="lg" asChild className="shadow-glow">
              <Link to="/builder">
                <Code className="mr-2 h-5 w-5" />
                Start Building
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/trinity">
                <Cpu className="mr-2 h-5 w-5" />
                Meet TRINITY AI
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* AI Components Grid */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Powered by Advanced AI Systems</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-primary/20 hover:border-primary/50 transition-all hover:shadow-glow">
            <CardHeader>
              <Cpu className="h-12 w-12 text-primary mb-4" />
              <CardTitle>TRINITY AI</CardTitle>
              <CardDescription>Collaborative Engineer & Visionary AI Mentor</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Step-by-step guidance, auto-generated examples, and intelligent code optimization
              </p>
            </CardContent>
          </Card>

          <Card className="border-secondary/20 hover:border-secondary/50 transition-all hover:shadow-glow">
            <CardHeader>
              <Eye className="h-12 w-12 text-secondary mb-4" />
              <CardTitle>EAGLE EYE</CardTitle>
              <CardDescription>Real-time Analytics & Monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Performance metrics, security compliance, and visual analytics
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 hover:border-accent/50 transition-all hover:shadow-glow">
            <CardHeader>
              <Shield className="h-12 w-12 text-accent mb-4" />
              <CardTitle>CYBER SHIELD X</CardTitle>
              <CardDescription>Neural Defense System</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Pre-publish security scans and code integrity protection
              </p>
            </CardContent>
          </Card>

          <Card className="border-success/20 hover:border-success/50 transition-all">
            <CardHeader>
              <Lock className="h-12 w-12 text-success mb-4" />
              <CardTitle>SENTINEL S</CardTitle>
              <CardDescription>Authorization & Oversight</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Release signatures, audit logs, and version control
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { icon: Zap, title: "No-Code/Low-Code", desc: "Convert natural language to working code" },
            { icon: Code, title: "Multi-Language Support", desc: "Python, FastAPI, Flutter, HTML/CSS, Java, C++" },
            { icon: Smartphone, title: "Cross-Platform", desc: "Build for web, mobile, and desktop" },
            { icon: Shield, title: "Auto-Security Scan", desc: "Every app verified before deployment" },
            { icon: Eye, title: "Real-time Monitoring", desc: "Performance and security analytics" },
            { icon: CheckCircle, title: "One-Click Deploy", desc: "Publish directly to SG APPS BAZAAR" },
          ].map((feature, i) => (
            <Card key={i} className="hover:shadow-card transition-all">
              <CardHeader>
                <feature.icon className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <Card className="max-w-3xl mx-auto bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-primary/20">
          <CardHeader>
            <CardTitle className="text-3xl">Ready to Start Building?</CardTitle>
            <CardDescription className="text-lg">
              "Serve, Guide, Save, Protect Humanity" - The SG APP BUILDER Mission
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button size="lg" asChild className="shadow-glow">
              <Link to="/builder">
                <Code className="mr-2 h-5 w-5" />
                Launch App Builder
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Dashboard;
