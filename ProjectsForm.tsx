import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import type { Project } from "@shared/schema";
import { projectSchema } from "@shared/schema";
import { useState } from "react";

interface ProjectsFormProps {
  data: Project[];
  onChange: (data: Project[]) => void;
}

export function ProjectsForm({ data, onChange }: ProjectsFormProps) {
  const [touched, setTouched] = useState<Map<string, Set<keyof Project>>>(new Map());

  const handleBlur = (id: string, field: keyof Project) => {
    setTouched(prev => {
      const newMap = new Map(prev);
      const fieldSet = newMap.get(id) || new Set();
      fieldSet.add(field);
      newMap.set(id, fieldSet);
      return newMap;
    });
  };

  const getFieldError = (proj: Project, field: keyof Project): string | undefined => {
    const touchedFields = touched.get(proj.id);
    if (!touchedFields || !touchedFields.has(field)) return undefined;
    
    const fieldSchema = projectSchema.shape[field];
    if (!fieldSchema) return undefined;
    
    const value = proj[field];
    // Only convert empty string to undefined for optional link field
    const parsedValue = field === 'link' && value === "" ? undefined : value;
    
    try {
      fieldSchema.parse(parsedValue);
      return undefined;
    } catch (error: any) {
      return error.errors?.[0]?.message;
    }
  };
  const addProject = () => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      title: "",
      techStack: "",
      description: "",
      link: "",
    };
    onChange([...data, newProject]);
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    onChange(
      data.map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    );
  };

  const removeProject = (id: string) => {
    onChange(data.filter((proj) => proj.id !== id));
  };

  return (
    <div className="space-y-4">
      {data.map((project, index) => (
        <Card key={project.id} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-muted-foreground">
              Project #{index + 1}
            </h4>
            {data.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeProject(project.id)}
                data-testid={`button-remove-project-${index}`}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor={`project-title-${project.id}`} className="text-sm font-medium">
                Project Title *
              </Label>
              <Input
                id={`project-title-${project.id}`}
                data-testid={`input-project-title-${index}`}
                value={project.title}
                onChange={(e) => updateProject(project.id, "title", e.target.value)}
                onBlur={() => handleBlur(project.id, "title")}
                placeholder="E-commerce Platform"
                className="mt-1.5"
              />
              {getFieldError(project, "title") && (
                <p className="text-xs text-destructive mt-1">{getFieldError(project, "title")}</p>
              )}
            </div>

            <div>
              <Label htmlFor={`tech-stack-${project.id}`} className="text-sm font-medium">
                Tech Stack
              </Label>
              <Input
                id={`tech-stack-${project.id}`}
                data-testid={`input-tech-stack-${index}`}
                value={project.techStack || ""}
                onChange={(e) => updateProject(project.id, "techStack", e.target.value)}
                placeholder="React, Node.js, PostgreSQL, Stripe"
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor={`project-description-${project.id}`} className="text-sm font-medium">
                Description
              </Label>
              <Textarea
                id={`project-description-${project.id}`}
                data-testid={`textarea-project-description-${index}`}
                value={project.description || ""}
                onChange={(e) => updateProject(project.id, "description", e.target.value)}
                placeholder="Full-stack e-commerce platform with payment processing..."
                className="mt-1.5 min-h-24 resize-none"
              />
            </div>

            <div>
              <Label htmlFor={`project-link-${project.id}`} className="text-sm font-medium">
                Project Link
              </Label>
              <Input
                id={`project-link-${project.id}`}
                data-testid={`input-project-link-${index}`}
                type="url"
                value={project.link || ""}
                onChange={(e) => updateProject(project.id, "link", e.target.value)}
                onBlur={() => handleBlur(project.id, "link")}
                placeholder="https://github.com/username/project"
                className="mt-1.5"
              />
              {getFieldError(project, "link") && (
                <p className="text-xs text-destructive mt-1">{getFieldError(project, "link")}</p>
              )}
            </div>
          </div>
        </Card>
      ))}

      <Button
        variant="outline"
        onClick={addProject}
        className="w-full"
        data-testid="button-add-project"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Project
      </Button>
    </div>
  );
}
