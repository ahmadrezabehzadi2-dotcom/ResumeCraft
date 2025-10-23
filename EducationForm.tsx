import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import type { Education } from "@shared/schema";
import { educationSchema } from "@shared/schema";
import { useState } from "react";

interface EducationFormProps {
  data: Education[];
  onChange: (data: Education[]) => void;
}

export function EducationForm({ data, onChange }: EducationFormProps) {
  const [touched, setTouched] = useState<Map<string, Set<keyof Education>>>(new Map());

  const handleBlur = (id: string, field: keyof Education) => {
    setTouched(prev => {
      const newMap = new Map(prev);
      const fieldSet = newMap.get(id) || new Set();
      fieldSet.add(field);
      newMap.set(id, fieldSet);
      return newMap;
    });
  };

  const getFieldError = (edu: Education, field: keyof Education): string | undefined => {
    const touchedFields = touched.get(edu.id);
    if (!touchedFields || !touchedFields.has(field)) return undefined;
    
    const fieldSchema = educationSchema.shape[field];
    if (!fieldSchema) return undefined;
    
    const value = edu[field];
    // Don't convert empty strings to undefined - let validation handle them
    
    try {
      fieldSchema.parse(value);
      return undefined;
    } catch (error: any) {
      return error.errors?.[0]?.message;
    }
  };
  const addEducation = () => {
    const newEducation: Education = {
      id: crypto.randomUUID(),
      degree: "",
      school: "",
      startDate: "",
      endDate: "",
      gpa: "",
      description: "",
    };
    onChange([...data, newEducation]);
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange(
      data.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    );
  };

  const removeEducation = (id: string) => {
    onChange(data.filter((edu) => edu.id !== id));
  };

  return (
    <div className="space-y-4">
      {data.map((edu, index) => (
        <Card key={edu.id} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-muted-foreground">
              Education #{index + 1}
            </h4>
            {data.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeEducation(edu.id)}
                data-testid={`button-remove-education-${index}`}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor={`degree-${edu.id}`} className="text-sm font-medium">
                Degree *
              </Label>
              <Input
                id={`degree-${edu.id}`}
                data-testid={`input-degree-${index}`}
                value={edu.degree}
                onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                onBlur={() => handleBlur(edu.id, "degree")}
                placeholder="Bachelor of Science in Computer Science"
                className="mt-1.5"
              />
              {getFieldError(edu, "degree") && (
                <p className="text-xs text-destructive mt-1">{getFieldError(edu, "degree")}</p>
              )}
            </div>

            <div>
              <Label htmlFor={`school-${edu.id}`} className="text-sm font-medium">
                School *
              </Label>
              <Input
                id={`school-${edu.id}`}
                data-testid={`input-school-${index}`}
                value={edu.school}
                onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                onBlur={() => handleBlur(edu.id, "school")}
                placeholder="University of California, Berkeley"
                className="mt-1.5"
              />
              {getFieldError(edu, "school") && (
                <p className="text-xs text-destructive mt-1">{getFieldError(edu, "school")}</p>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor={`startDate-${edu.id}`} className="text-sm font-medium">
                  Start Year *
                </Label>
                <Input
                  id={`startDate-${edu.id}`}
                  data-testid={`input-start-date-${index}`}
                  value={edu.startDate}
                  onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                  onBlur={() => handleBlur(edu.id, "startDate")}
                  placeholder="2018"
                  className="mt-1.5"
                />
                {getFieldError(edu, "startDate") && (
                  <p className="text-xs text-destructive mt-1">{getFieldError(edu, "startDate")}</p>
                )}
              </div>
              <div>
                <Label htmlFor={`endDate-${edu.id}`} className="text-sm font-medium">
                  End Year
                </Label>
                <Input
                  id={`endDate-${edu.id}`}
                  data-testid={`input-end-date-${index}`}
                  value={edu.endDate || ""}
                  onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)}
                  placeholder="2022"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor={`gpa-${edu.id}`} className="text-sm font-medium">
                  GPA
                </Label>
                <Input
                  id={`gpa-${edu.id}`}
                  data-testid={`input-gpa-${index}`}
                  value={edu.gpa || ""}
                  onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)}
                  placeholder="3.8"
                  className="mt-1.5"
                />
              </div>
            </div>

            <div>
              <Label htmlFor={`edu-description-${edu.id}`} className="text-sm font-medium">
                Description
              </Label>
              <Textarea
                id={`edu-description-${edu.id}`}
                data-testid={`textarea-education-description-${index}`}
                value={edu.description || ""}
                onChange={(e) => updateEducation(edu.id, "description", e.target.value)}
                placeholder="Graduated with honors, Dean's List all semesters"
                className="mt-1.5 min-h-20 resize-none"
              />
            </div>
          </div>
        </Card>
      ))}

      <Button
        variant="outline"
        onClick={addEducation}
        className="w-full"
        data-testid="button-add-education"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Education
      </Button>
    </div>
  );
}
