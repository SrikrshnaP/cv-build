import type { ResumeData } from "@/lib/resume-types"

interface ProfessionalTemplateProps {
  data: ResumeData
}

export function ProfessionalTemplate({ data }: ProfessionalTemplateProps) {
  const { personalInfo, experience, education, skills } = data

  return (
    <div className="bg-white text-black p-8 min-h-[1056px] w-full max-w-[816px] mx-auto font-sans">
      {/* Personal Info */}
      <div className="mb-6 pb-4 border-b-4 border-blue-600">
        <h1 className="text-3xl font-bold mb-1 text-blue-900">{personalInfo.fullName || "Your Name"}</h1>
        <p className="text-lg text-gray-700 mb-2">{personalInfo.title || "Your Professional Title"}</p>
        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>|</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>|</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 text-blue-900">Professional Summary</h2>
          <p className="text-sm text-gray-700 leading-relaxed">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3 text-blue-900">Professional Experience</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="pl-4 border-l-2 border-blue-600">
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-bold text-base">{exp.position}</h3>
                    <p className="text-sm text-gray-700 font-medium">{exp.company}</p>
                  </div>
                  <div className="text-right text-sm text-gray-600">
                    <p>
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </p>
                  </div>
                </div>
                {exp.description && <p className="text-sm text-gray-700 leading-relaxed mt-2">{exp.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3 text-blue-900">Education</h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="pl-4 border-l-2 border-blue-600">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-base">{edu.degree}</h3>
                    <p className="text-sm text-gray-700">
                      {edu.school}
                      {edu.field && ` - ${edu.field}`}
                    </p>
                  </div>
                  <div className="text-right text-sm text-gray-600">
                    <p>
                      {edu.startDate} - {edu.current ? "Present" : edu.endDate}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3 text-blue-900">Core Competencies</h2>
          <div className="grid grid-cols-3 gap-2">
            {skills.map((skill) => (
              <div key={skill.id} className="text-sm text-gray-700">
                • {skill.name}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
