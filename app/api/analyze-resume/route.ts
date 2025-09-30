import { generateText } from "ai"
import type { ResumeData } from "@/lib/resume-types"

export const maxDuration = 30

interface AnalysisRequest {
  resumeData: ResumeData
  jobDescription?: string
}

export async function POST(req: Request) {
  try {
    const { resumeData, jobDescription }: AnalysisRequest = await req.json()

    // Build a comprehensive prompt for AI analysis
    const resumeText = `
Name: ${resumeData.personalInfo.fullName}
Title: ${resumeData.personalInfo.title}
Email: ${resumeData.personalInfo.email}
Phone: ${resumeData.personalInfo.phone}
Location: ${resumeData.personalInfo.location}

Summary:
${resumeData.personalInfo.summary}

Experience:
${resumeData.experience
  .map(
    (exp) => `
- ${exp.position} at ${exp.company} (${exp.startDate} - ${exp.current ? "Present" : exp.endDate})
  Location: ${exp.location}
  ${exp.description}
`,
  )
  .join("\n")}

Education:
${resumeData.education
  .map(
    (edu) => `
- ${edu.degree} in ${edu.field} from ${edu.school} (${edu.startDate} - ${edu.current ? "Present" : edu.endDate})
  Location: ${edu.location}
`,
  )
  .join("\n")}

Skills:
${resumeData.skills.map((skill) => skill.name).join(", ")}
`

    const prompt = jobDescription
      ? `You are an expert resume reviewer and career coach. Analyze the following resume in the context of this job description and provide detailed, actionable feedback.

Job Description:
${jobDescription}

Resume:
${resumeText}

Provide a comprehensive analysis covering:
1. ATS Compatibility Score (0-100) - How well will this resume pass Applicant Tracking Systems?
2. Job Match Score (0-100) - How well does this resume match the job description?
3. Key Strengths - What are the strongest aspects of this resume?
4. Areas for Improvement - What specific changes would make this resume better?
5. Missing Keywords - What important keywords from the job description are missing?
6. Specific Recommendations - Provide 5-7 concrete, actionable suggestions to improve this resume.

Format your response as a structured analysis with clear sections.`
      : `You are an expert resume reviewer and career coach. Analyze the following resume and provide detailed, actionable feedback.

Resume:
${resumeText}

Provide a comprehensive analysis covering:
1. ATS Compatibility Score (0-100) - How well will this resume pass Applicant Tracking Systems?
2. Overall Quality Score (0-100) - Overall resume quality assessment
3. Key Strengths - What are the strongest aspects of this resume?
4. Areas for Improvement - What specific changes would make this resume better?
5. Content Quality - Assess the quality of descriptions, achievements, and language used
6. Structure & Formatting - Evaluate the organization and presentation
7. Specific Recommendations - Provide 5-7 concrete, actionable suggestions to improve this resume.

Format your response as a structured analysis with clear sections.`

    const { text } = await generateText({
      model: "openai/gpt-5",
      prompt,
      maxOutputTokens: 2000,
      temperature: 0.7,
    })

    return Response.json({ analysis: text })
  } catch (error) {
    console.error("[v0] Resume analysis error:", error)
    return Response.json({ error: "Failed to analyze resume" }, { status: 500 })
  }
}
