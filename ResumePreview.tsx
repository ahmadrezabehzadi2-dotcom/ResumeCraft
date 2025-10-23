import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";
import type { Resume } from "@shared/schema";
import { forwardRef } from "react";

interface ResumePreviewProps {
  data: Resume;
}

export const ResumePreview = forwardRef<HTMLDivElement, ResumePreviewProps>(
  ({ data }, ref) => {
    const { personalInfo, education, workExperience, skills, projects } = data;

    return (
      <div
        ref={ref}
        className="bg-white text-gray-900 font-['IBM_Plex_Sans'] p-12 w-[210mm] h-[297mm] overflow-auto"
        data-testid="resume-preview"
      >
        {/* Header - Personal Info */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-3" data-testid="text-resume-name">
            {personalInfo.name || "Your Name"}
          </h1>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
            {personalInfo.email && (
              <div className="flex items-center gap-1.5" data-testid="text-resume-email">
                <Mail className="h-4 w-4" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-1.5" data-testid="text-resume-phone">
                <Phone className="h-4 w-4" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-1.5" data-testid="text-resume-location">
                <MapPin className="h-4 w-4" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center gap-1.5" data-testid="text-resume-linkedin">
                <Linkedin className="h-4 w-4" />
                <span className="truncate">{personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>
              </div>
            )}
            {personalInfo.portfolio && (
              <div className="flex items-center gap-1.5" data-testid="text-resume-portfolio">
                <Globe className="h-4 w-4" />
                <span className="truncate">{personalInfo.portfolio.replace(/^https?:\/\//, '')}</span>
              </div>
            )}
          </div>
        </div>

        {/* Education */}
        {education.length > 0 && education.some(e => e.degree || e.school) && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider border-b-2 border-gray-300 pb-2 mb-4">
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div key={edu.id} data-testid={`education-item-${index}`}>
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex-1">
                      {edu.degree && (
                        <h3 className="font-semibold text-base">{edu.degree}</h3>
                      )}
                      {edu.school && (
                        <p className="text-gray-700">{edu.school}</p>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 text-right whitespace-nowrap ml-4">
                      {edu.startDate && (
                        <span>
                          {edu.startDate}
                          {edu.endDate && ` - ${edu.endDate}`}
                        </span>
                      )}
                    </div>
                  </div>
                  {(edu.gpa || edu.description) && (
                    <div className="text-sm text-gray-600 mt-1">
                      {edu.gpa && <span>GPA: {edu.gpa}</span>}
                      {edu.gpa && edu.description && <span className="mx-2">•</span>}
                      {edu.description && <span>{edu.description}</span>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Work Experience */}
        {workExperience.length > 0 && workExperience.some(w => w.title || w.company) && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider border-b-2 border-gray-300 pb-2 mb-4">
              Work Experience
            </h2>
            <div className="space-y-4">
              {workExperience.map((work, index) => (
                <div key={work.id} data-testid={`work-item-${index}`}>
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex-1">
                      {work.title && (
                        <h3 className="font-semibold text-base">{work.title}</h3>
                      )}
                      {work.company && (
                        <p className="text-gray-700">{work.company}</p>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 text-right whitespace-nowrap ml-4">
                      {work.startDate && (
                        <span>
                          {work.startDate}
                          {work.current ? " - Present" : work.endDate ? ` - ${work.endDate}` : ""}
                        </span>
                      )}
                    </div>
                  </div>
                  {work.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-5 mt-2 space-y-1">
                      {work.bullets.map((bullet, bulletIndex) => (
                        bullet && (
                          <li key={bulletIndex} className="text-sm text-gray-700 leading-relaxed">
                            {bullet}
                          </li>
                        )
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider border-b-2 border-gray-300 pb-2 mb-4">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="text-sm text-gray-700"
                  data-testid={`skill-item-${index}`}
                >
                  {skill}
                  {index < skills.length - 1 && <span className="ml-2">•</span>}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && projects.some(p => p.title) && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider border-b-2 border-gray-300 pb-2 mb-4">
              Projects
            </h2>
            <div className="space-y-3">
              {projects.map((project, index) => (
                project.title && (
                  <div key={project.id} data-testid={`project-item-${index}`}>
                    <div className="flex items-baseline gap-2">
                      <h3 className="font-semibold text-base">{project.title}</h3>
                      {project.techStack && (
                        <span className="text-sm text-gray-600">
                          ({project.techStack})
                        </span>
                      )}
                    </div>
                    {project.description && (
                      <p className="text-sm text-gray-700 mt-1 leading-relaxed">
                        {project.description}
                      </p>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:underline mt-1 block"
                      >
                        {project.link}
                      </a>
                    )}
                  </div>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
);

ResumePreview.displayName = "ResumePreview";
