export interface PersonalInfo {
  fullName: string
  email: string
  phone: string
  location: string
  title: string
  summary: string
}

export interface Experience {
  id: string
  company: string
  position: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

export interface Education {
  id: string
  school: string
  degree: string
  field: string
  location: string
  startDate: string
  endDate: string
  current: boolean
}

export interface Skill {
  id: string
  name: string
  level: "beginner" | "intermediate" | "advanced" | "expert"
}

export interface ResumeData {
  id: string
  title: string
  template: "classic" | "modern" | "minimal" | "professional"
  personalInfo: PersonalInfo
  experience: Experience[]
  education: Education[]
  skills: Skill[]
  lastModified: Date
  status: "draft" | "complete"
}

export const emptyResumeData = (id: string): ResumeData => ({
  id,
  title: "Untitled Resume",
  template: "classic",
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    title: "",
    summary: "",
  },
  experience: [],
  education: [],
  skills: [],
  lastModified: new Date(),
  status: "draft",
})

export const migrateResumeData = (data: any, id: string): ResumeData => {
  // Ensure all required fields exist with proper defaults
  return {
    id: data.id || id,
    title: data.title || "Untitled Resume",
    template: data.template || "classic",
    personalInfo: {
      fullName: data.personalInfo?.fullName || "",
      email: data.personalInfo?.email || "",
      phone: data.personalInfo?.phone || "",
      location: data.personalInfo?.location || "",
      title: data.personalInfo?.title || "",
      summary: data.personalInfo?.summary || "",
    },
    experience: Array.isArray(data.experience) ? data.experience : [],
    education: Array.isArray(data.education) ? data.education : [],
    skills: Array.isArray(data.skills) ? data.skills : [],
    lastModified: data.lastModified ? new Date(data.lastModified) : new Date(),
    status: data.status || "draft",
  }
}
