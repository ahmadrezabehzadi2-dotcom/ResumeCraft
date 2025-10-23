import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2, X } from "lucide-react";
import type { WorkExperience } from "@shared/schema";
import { workExperienceSchema } from "@shared/schema";
import { useState } from "react";

interface WorkExperienceFormProps {
  data: WorkExperience[];
  onChange: (data: WorkExperience[]) => void;
}

export function WorkExperienceForm({ data, onChange }: WorkExperienceFormProps) {
  const [touched, setTouched] = useState<Map<string, Set<keyof WorkExperience>>>(new Map());

  const handleBlur = (id: string, field: keyof WorkExperience) => {
    setTouched(prev => {
      const newMap = new Map(prev);
      const fieldSet = newMap.get(id) || new Set();
      fieldSet.add(field);
      newMap.set(id, fieldSet);
      return newMap;
    });
  };

  const getFieldError = (exp: WorkExperience, field: keyof WorkExperience): string | undefined => {
    const touchedFields = touched.get(exp.id);
    if (!touchedFields || !touchedFields.has(field)) return undefined;
    
    const fieldSchema = workExperienceSchema.shape[field];
    if (!fieldSchema) return undefined;
    
    const value = exp[field];
    // Don't convert empty strings to undefined - let validation handle them
    
    try {
      fieldSchema.parse(value);
      return undefined;
    } catch (error: any) {
      return error.errors?.[0]?.message;
    }
  };
  const addWorkExperience = () => {
    const newExperience: WorkExperience = {
      id: crypto.randomUUID(),
      title: "",
      company: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
      bullets: [],
    };
    onChange([...data, newExperience]);
  };

  const updateExperience = (id: string, field: keyof WorkExperience, value: any) => {
    onChange(
      data.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    );
  };

  const removeExperience = (id: string) => {
    onChange(data.filter((exp) => exp.id !== id));
  };

  const addBullet = (id: string) => {
    const experience = data.find((exp) => exp.id === id);
    if (experience) {
      updateExperience(id, "bullets", [...experience.bullets, ""]);
    }
  };

  const updateBullet = (id: string, bulletIndex: number, value: string) => {
    const experience = data.find((exp) => exp.id === id);
    if (experience) {
      const newBullets = [...experience.bullets];
      newBullets[bulletIndex] = value;
      updateExperience(id, "bullets", newBullets);
    }
  };

  const removeBullet = (id: string, bulletIndex: number) => {
    const experience = data.find((exp) => exp.id === id);
    if (experience) {
      const newBullets = experience.bullets.filter((_, i) => i !== bulletIndex);
      updateExperience(id, "bullets", newBullets);
    }
  };

  return (
    <div className="space-y-4">
      {data.map((exp, index) => (
        <Card key={exp.id} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-muted-foreground">
              Experience #{index + 1}
            </h4>
            {data.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeExperience(exp.id)}
                data-testid={`button-remove-experience-${index}`}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            )}
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor={`title-${exp.id}`} className="text-sm font-medium">
                  Job Title *
                </Label>
                <Input
                  id={`title-${exp.id}`}
                  data-testid={`input-job-title-${index}`}
                  value={exp.title}
                  onChange={(e) => updateExperience(exp.id, "title", e.target.value)}
                  onBlur={() => handleBlur(exp.id, "title")}
                  placeholder="Senior Software Engineer"
                  className="mt-1.5"
                />
                {getFieldError(exp, "title") && (
                  <p className="text-xs text-destructive mt-1">{getFieldError(exp, "title")}</p>
                )}
              </div>
              <div>
                <Label htmlFor={`company-${exp.id}`} className="text-sm font-medium">
                  Company *
                </Label>
                <Input
                  id={`company-${exp.id}`}
                  data-testid={`input-company-${index}`}
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                  onBlur={() => handleBlur(exp.id, "company")}
                  placeholder="Tech Company Inc."
                  className="mt-1.5"
                />
                {getFieldError(exp, "company") && (
                  <p className="text-xs text-destructive mt-1">{getFieldError(exp, "company")}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor={`work-startDate-${exp.id}`} className="text-sm font-medium">
                  Start Date *
                </Label>
                <Input
                  id={`work-startDate-${exp.id}`}
                  data-testid={`input-work-start-date-${index}`}
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                  onBlur={() => handleBlur(exp.id, "startDate")}
                  placeholder="Jan 2022"
                  className="mt-1.5"
                />
                {getFieldError(exp, "startDate") && (
                  <p className="text-xs text-destructive mt-1">{getFieldError(exp, "startDate")}</p>
                )}
              </div>
              <div>
                <Label htmlFor={`work-endDate-${exp.id}`} className="text-sm font-medium">
                  End Date
                </Label>
                <Input
                  id={`work-endDate-${exp.id}`}
                  data-testid={`input-work-end-date-${index}`}
                  value={exp.endDate || ""}
                  onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                  placeholder="Dec 2023"
                  disabled={exp.current}
                  className="mt-1.5"
                />
              </div>
              <div className="flex items-end pb-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id={`current-${exp.id}`}
                    data-testid={`checkbox-current-${index}`}
                    checked={exp.current}
                    onCheckedChange={(checked) =>
                      updateExperience(exp.id, "current", checked)
                    }
                  />
                  <Label
                    htmlFor={`current-${exp.id}`}
                    className="text-sm font-medium cursor-pointer"
                  >
                    Current
                  </Label>
                </div>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">
                Key Achievements & Responsibilities
              </Label>
              {exp.bullets.map((bullet, bulletIndex) => (
                <div key={bulletIndex} className="flex gap-2 mb-2">
                  <Textarea
                    data-testid={`textarea-bullet-${index}-${bulletIndex}`}
                    value={bullet}
                    onChange={(e) => updateBullet(exp.id, bulletIndex, e.target.value)}
                    placeholder="Led development of core features serving 1M+ users"
                    className="flex-1 min-h-16 resize-none"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeBullet(exp.id, bulletIndex)}
                    data-testid={`button-remove-bullet-${index}-${bulletIndex}`}
                  >
                    <X className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => addBullet(exp.id)}
                data-testid={`button-add-bullet-${index}`}
              >
                <Plus className="h-3 w-3 mr-1" />
                Add Point
              </Button>
            </div>
          </div>
        </Card>
      ))}

      <Button
        variant="outline"
        onClick={addWorkExperience}
        className="w-full"
        data-testid="button-add-experience"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Work Experience
      </Button>
    </div>
  );
}
