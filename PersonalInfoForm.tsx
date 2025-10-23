import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PersonalInfo } from "@shared/schema";
import { personalInfoSchema } from "@shared/schema";
import { useState } from "react";

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
}

export function PersonalInfoForm({ data, onChange }: PersonalInfoFormProps) {
  const [touched, setTouched] = useState<Set<keyof PersonalInfo>>(new Set());

  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const handleBlur = (field: keyof PersonalInfo) => {
    setTouched(prev => new Set(prev).add(field));
  };

  const getFieldError = (field: keyof PersonalInfo): string | undefined => {
    if (!touched.has(field)) return undefined;
    
    const fieldSchema = personalInfoSchema.shape[field];
    if (!fieldSchema) return undefined;
    
    const value = data[field];
    // Only convert empty string to undefined for optional URL fields
    const isOptionalUrl = field === 'linkedin' || field === 'portfolio';
    const parsedValue = isOptionalUrl && value === "" ? undefined : value;
    
    try {
      fieldSchema.parse(parsedValue);
      return undefined;
    } catch (error: any) {
      return error.errors?.[0]?.message;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="name" className="text-sm font-medium">
          Full Name *
        </Label>
        <Input
          id="name"
          data-testid="input-name"
          value={data.name}
          onChange={(e) => handleChange("name", e.target.value)}
          onBlur={() => handleBlur("name")}
          placeholder="Jane Doe"
          className="mt-1.5"
        />
        {getFieldError("name") && (
          <p className="text-xs text-destructive mt-1">{getFieldError("name")}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="email" className="text-sm font-medium">
            Email *
          </Label>
          <Input
            id="email"
            data-testid="input-email"
            type="email"
            value={data.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            placeholder="jane.doe@email.com"
            className="mt-1.5"
          />
          {getFieldError("email") && (
            <p className="text-xs text-destructive mt-1">{getFieldError("email")}</p>
          )}
        </div>
        <div>
          <Label htmlFor="phone" className="text-sm font-medium">
            Phone
          </Label>
          <Input
            id="phone"
            data-testid="input-phone"
            type="tel"
            value={data.phone || ""}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="(555) 123-4567"
            className="mt-1.5"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="location" className="text-sm font-medium">
          Location
        </Label>
        <Input
          id="location"
          data-testid="input-location"
          value={data.location || ""}
          onChange={(e) => handleChange("location", e.target.value)}
          placeholder="San Francisco, CA"
          className="mt-1.5"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="linkedin" className="text-sm font-medium">
            LinkedIn URL
          </Label>
          <Input
            id="linkedin"
            data-testid="input-linkedin"
            type="url"
            value={data.linkedin || ""}
            onChange={(e) => handleChange("linkedin", e.target.value)}
            onBlur={() => handleBlur("linkedin")}
            placeholder="https://linkedin.com/in/janedoe"
            className="mt-1.5"
          />
          {getFieldError("linkedin") && (
            <p className="text-xs text-destructive mt-1">{getFieldError("linkedin")}</p>
          )}
        </div>
        <div>
          <Label htmlFor="portfolio" className="text-sm font-medium">
            Portfolio URL
          </Label>
          <Input
            id="portfolio"
            data-testid="input-portfolio"
            type="url"
            value={data.portfolio || ""}
            onChange={(e) => handleChange("portfolio", e.target.value)}
            onBlur={() => handleBlur("portfolio")}
            placeholder="https://janedoe.com"
            className="mt-1.5"
          />
          {getFieldError("portfolio") && (
            <p className="text-xs text-destructive mt-1">{getFieldError("portfolio")}</p>
          )}
        </div>
      </div>
    </div>
  );
}
