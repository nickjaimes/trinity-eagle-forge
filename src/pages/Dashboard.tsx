import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, Eye, Shield, Lock, Zap, Code, Smartphone, CheckCircle, TrendingUp, Activity, AlertCircle } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* KPI Cards */}
      <section className="container mx-auto px-6 py-8">
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="border-primary/20 bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Projects</CardTitle>
              <Code className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-success flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +2 this week
              </p>
            </CardContent>
          </Card>

          <Card className="border-secondary/20 bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Build Success Rate</CardTitle>
              <Activity className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">98.5%</div>
              <p className="text-xs text-success flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +1.2% improvement
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Security Scans</CardTitle>
              <Shield className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">247</div>
              <p className="text-xs text-muted-foreground">All passed</p>
            </CardContent>
          </Card>

          <Card className="border-warning/20 bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Deployments</CardTitle>
              <Zap className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">34</div>
              <p className="text-xs text-muted-foreground">Last 30 days</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            SG APP WORKSTATION
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Corporate AI-Powered Development Platform guided by TRINITY AI's intelligence, 
            monitored by EAGLE EYE, secured by CYBER SHIELD X, and protected by SENTINEL S
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button size="lg" asChild>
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
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-8">Advanced AI Systems</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-primary/20 hover:border-primary transition-all bg-card">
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

          <Card className="border-secondary/20 hover:border-secondary transition-all bg-card">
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

          <Card className="border-accent/20 hover:border-accent transition-all bg-card">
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

          <Card className="border-success/20 hover:border-success transition-all bg-card">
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
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-8">Key Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: "No-Code/Low-Code", desc: "Convert natural language to working code" },
            { icon: Code, title: "Multi-Language Support", desc: "Python, FastAPI, Flutter, HTML/CSS, Java, C++" },
            { icon: Smartphone, title: "Cross-Platform", desc: "Build for web, mobile, and desktop" },
            { icon: Shield, title: "Auto-Security Scan", desc: "Every app verified before deployment" },
            { icon: Eye, title: "Real-time Monitoring", desc: "Performance and security analytics" },
            { icon: CheckCircle, title: "One-Click Deploy", desc: "Publish directly to SG APPS BAZAAR" },
          ].map((feature, i) => (
            <Card key={i} className="hover:border-primary transition-all bg-card">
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
      <section className="container mx-auto px-6 py-12 text-center">
        <Card className="max-w-3xl mx-auto bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl">Ready to Start Building?</CardTitle>
            <CardDescription className="text-base">
              "Serve, Guide, Save, Protect Humanity" - The SG APP BUILDER Mission
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button size="lg" asChild>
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
