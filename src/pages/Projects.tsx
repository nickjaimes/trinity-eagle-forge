import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, FolderOpen, Clock } from "lucide-react";

const projects = [
  {
    id: 1,
    name: "E-Commerce Platform",
    description: "Full-stack online store with payment integration",
    updatedAt: "2 hours ago",
    status: "active",
  },
  {
    id: 2,
    name: "Task Manager",
    description: "Collaborative task management application",
    updatedAt: "1 day ago",
    status: "active",
  },
  {
    id: 3,
    name: "Weather Dashboard",
    description: "Real-time weather tracking and forecasting",
    updatedAt: "3 days ago",
    status: "archived",
  },
];

const Projects = () => {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Your Projects</h1>
          <p className="text-muted-foreground mt-2">
            Manage and access all your applications
          </p>
        </div>
        <Button size="lg" asChild>
          <Link to="/builder">
            <Plus className="mr-2 h-5 w-5" />
            New Project
          </Link>
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="hover:border-primary/50 transition-all cursor-pointer group"
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <FolderOpen className="h-10 w-10 text-primary mb-2" />
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    project.status === "active"
                      ? "bg-success/10 text-success"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <CardTitle className="group-hover:text-primary transition-colors">
                {project.name}
              </CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-sm text-muted-foreground">
                <Clock className="h-4 w-4 mr-1" />
                Updated {project.updatedAt}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Projects;
