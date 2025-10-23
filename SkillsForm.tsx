import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X, Plus } from "lucide-react";
import { useState } from "react";

interface SkillsFormProps {
  data: string[];
  onChange: (data: string[]) => void;
}

export function SkillsForm({ data, onChange }: SkillsFormProps) {
  const [inputValue, setInputValue] = useState("");

  const addSkill = () => {
    if (inputValue.trim() && !data.includes(inputValue.trim())) {
      onChange([...data, inputValue.trim()]);
      setInputValue("");
    }
  };

  const removeSkill = (skill: string) => {
    onChange(data.filter((s) => s !== skill));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="skill-input" className="text-sm font-medium">
          Add Skills
        </Label>
        <div className="flex gap-2 mt-1.5">
          <Input
            id="skill-input"
            data-testid="input-skill"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g., JavaScript, React, Python"
          />
          <Button
            onClick={addSkill}
            variant="outline"
            data-testid="button-add-skill"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {data.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {data.map((skill, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="px-3 py-1.5 gap-1.5"
              data-testid={`badge-skill-${index}`}
            >
              {skill}
              <button
                onClick={() => removeSkill(skill)}
                className="ml-1 hover:text-destructive transition-colors"
                data-testid={`button-remove-skill-${index}`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
