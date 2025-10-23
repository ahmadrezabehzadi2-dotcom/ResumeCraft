import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, FileText, Sparkles, Trash2 } from "lucide-react";
import { PersonalInfoForm } from "@/components/PersonalInfoForm";
import { EducationForm } from "@/components/EducationForm";
import { WorkExperienceForm } from "@/components/WorkExperienceForm";
import { SkillsForm } from "@/components/SkillsForm";
import { ProjectsForm } from "@/components/ProjectsForm";
import { ResumePreview } from "@/components/ResumePreview";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Resume } from "@shared/schema";
import { sampleResumeData } from "@shared/schema";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const emptyResume: Resume = {
  personalInfo: {
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    portfolio: "",
  },
  education: [
    {
      id: crypto.randomUUID(),
      degree: "",
      school: "",
      startDate: "",
      endDate: "",
      gpa: "",
      description: "",
    },
  ],
  workExperience: [
    {
      id: crypto.randomUUID(),
      title: "",
      company: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
      bullets: [],
    },
  ],
  skills: [],
  projects: [
    {
      id: crypto.randomUUID(),
      title: "",
      techStack: "",
      description: "",
      link: "",
    },
  ],
};

export default function ResumeBuilder() {
  const [resumeData, setResumeData] = useState<Resume>(emptyResume);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showClearDialog, setShowClearDialog] = useState(false);
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");
  const resumeRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem("resumeData");
    if (saved) {
      try {
        setResumeData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved resume data", e);
      }
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      localStorage.setItem("resumeData", JSON.stringify(resumeData));
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [resumeData]);

  const loadSampleData = () => {
    setResumeData(sampleResumeData);
    toast({
      title: "Sample data loaded",
      description: "Example resume has been loaded. Feel free to customize it!",
    });
  };

  const clearAllData = () => {
    setResumeData(emptyResume);
    localStorage.removeItem("resumeData");
    setShowClearDialog(false);
    toast({
      title: "Data cleared",
      description: "All resume data has been cleared.",
    });
  };

  const downloadPDF = async () => {
    if (!resumeRef.current) return;

    setIsGenerating(true);
    try {
      const canvas = await html2canvas(resumeRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgData = canvas.toDataURL("image/png");
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);

      const fileName = resumeData.personalInfo.name
        ? `${resumeData.personalInfo.name.replace(/\s+/g, "_")}_Resume.pdf`
        : "Resume.pdf";

      pdf.save(fileName);

      toast({
        title: "Success!",
        description: "Your resume has been downloaded as PDF.",
      });
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast({
        title: "Error",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-6 w-6 text-primary" />
              <h1 className="text-xl md:text-2xl font-bold">Resume Builder</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={loadSampleData}
                className="hidden md:flex"
                data-testid="button-load-sample"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Load Example
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowClearDialog(true)}
                className="hidden md:flex"
                data-testid="button-clear-all"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All
              </Button>
              <ThemeToggle />
              <Button
                onClick={downloadPDF}
                disabled={isGenerating}
                data-testid="button-download-pdf"
              >
                <Download className="h-4 w-4 mr-2" />
                {isGenerating ? "Generating..." : "Download PDF"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Tab Navigation */}
      <div className="lg:hidden border-b bg-card">
        <div className="container mx-auto px-4">
          <div className="flex">
            <button
              onClick={() => setActiveTab("edit")}
              className={`flex-1 py-3 text-sm font-medium transition-colors ${
                activeTab === "edit"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-testid="tab-edit"
            >
              Edit
            </button>
            <button
              onClick={() => setActiveTab("preview")}
              className={`flex-1 py-3 text-sm font-medium transition-colors ${
                activeTab === "preview"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-testid="tab-preview"
            >
              Preview
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Section */}
          <div
            className={`lg:col-span-5 space-y-6 ${
              activeTab === "preview" ? "hidden lg:block" : ""
            }`}
          >
            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4">Personal Information</h2>
              <PersonalInfoForm
                data={resumeData.personalInfo}
                onChange={(data) =>
                  setResumeData({ ...resumeData, personalInfo: data })
                }
              />
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4">Education</h2>
              <EducationForm
                data={resumeData.education}
                onChange={(data) =>
                  setResumeData({ ...resumeData, education: data })
                }
              />
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4">Work Experience</h2>
              <WorkExperienceForm
                data={resumeData.workExperience}
                onChange={(data) =>
                  setResumeData({ ...resumeData, workExperience: data })
                }
              />
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4">Skills</h2>
              <SkillsForm
                data={resumeData.skills}
                onChange={(data) => setResumeData({ ...resumeData, skills: data })}
              />
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4">Projects</h2>
              <ProjectsForm
                data={resumeData.projects}
                onChange={(data) =>
                  setResumeData({ ...resumeData, projects: data })
                }
              />
            </Card>

            {/* Mobile Actions */}
            <div className="lg:hidden space-y-2">
              <Button
                variant="outline"
                onClick={loadSampleData}
                className="w-full"
                data-testid="button-load-sample-mobile"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Load Example
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowClearDialog(true)}
                className="w-full"
                data-testid="button-clear-all"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All
              </Button>
            </div>
          </div>

          {/* Preview Section */}
          <div
            className={`lg:col-span-7 ${
              activeTab === "edit" ? "hidden lg:block" : ""
            }`}
          >
            <div className="lg:sticky lg:top-24">
              <div className="w-full flex justify-center">
                <div className="shadow-lg rounded-lg overflow-hidden" style={{ width: "210mm" }}>
                  <ResumePreview ref={resumeRef} data={resumeData} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Clear Confirmation Dialog */}
      <AlertDialog open={showClearDialog} onOpenChange={setShowClearDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear all data?</AlertDialogTitle>
            <AlertDialogDescription>
              This will remove all your resume data. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-clear">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={clearAllData}
              data-testid="button-confirm-clear"
            >
              Clear All
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
