import type { ResumeData } from "@/lib/resume-types"

interface ModernTemplateProps {
  data: ResumeData
}

export function ModernTemplate({ data }: ModernTemplateProps) {
  const { personalInfo, experience, education, skills } = data

  return (
    <div className="bg-white text-black min-h-[1056px] w-full max-w-[816px] mx-auto flex font-sans">
      {/* Left Sidebar */}
      <div className="w-1/3 bg-gray-900 text-white p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1 break-words">{personalInfo.fullName || "Your Name"}</h1>
          <p className="text-sm text-gray-300">{personalInfo.title || "Your Professional Title"}</p>
        </div>

        {/* Contact */}
        <div className="mb-6">
          <h2 className="text-sm font-bold mb-2 uppercase tracking-wide border-b border-gray-700 pb-1">Contact</h2>
          <div className="space-y-1 text-xs">
            {personalInfo.email && <p className="break-words">{personalInfo.email}</p>}
            {personalInfo.phone && <p>{personalInfo.phone}</p>}
            {personalInfo.location && <p>{personalInfo.location}</p>}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold mb-2 uppercase tracking-wide border-b border-gray-700 pb-1">Skills</h2>
            <div className="space-y-2">
              {skills.map((skill) => (
                <div key={skill.id} className="text-xs">
                  <p className="font-medium">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Content */}
      <div className="w-2/3 p-8">
        {/* Summary */}
        {personalInfo.summary && (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-2 text-gray-900">Profile</h2>
            <p className="text-sm text-gray-700 leading-relaxed">{personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3 text-gray-900">Experience</h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <h3 className="font-bold text-base">{exp.position}</h3>
                  <p className="text-sm text-gray-600">
                    {exp.company} | {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </p>
                  {exp.description && <p className="text-sm text-gray-700 leading-relaxed mt-1">{exp.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3 text-gray-900">Education</h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-bold text-base">{edu.degree}</h3>
                  <p className="text-sm text-gray-600">
                    {edu.school} | {edu.startDate} - {edu.current ? "Present" : edu.endDate}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
