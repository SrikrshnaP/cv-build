import type { ResumeData } from "@/lib/resume-types"
import { ClassicTemplate } from "./resume-templates/classic-template"
import { ModernTemplate } from "./resume-templates/modern-template"
import { MinimalTemplate } from "./resume-templates/minimal-template"
import { ProfessionalTemplate } from "./resume-templates/professional-template"

interface ResumePreviewProps {
  data: ResumeData
}

export function ResumePreview({ data }: ResumePreviewProps) {
  const renderTemplate = () => {
    switch (data.template) {
      case "modern":
        return <ModernTemplate data={data} />
      case "minimal":
        return <MinimalTemplate data={data} />
      case "professional":
        return <ProfessionalTemplate data={data} />
      case "classic":
      default:
        return <ClassicTemplate data={data} />
    }
  }

  return <div id="resume-preview">{renderTemplate()}</div>
}
