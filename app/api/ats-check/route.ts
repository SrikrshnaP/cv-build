import { generateText } from "ai"

export async function POST(req: Request) {
  try {
    const { resume, jobDescription } = await req.json()

    const prompt = jobDescription
      ? `You are an ATS (Applicant Tracking System) expert. Analyze this resume against the job description and provide:
1. An ATS compatibility score (0-100)
2. Brief feedback on what's good and what needs improvement

Resume:
Name: ${resume.personalInfo.fullName}
Title: ${resume.personalInfo.title}
Summary: ${resume.personalInfo.summary}
Experience: ${resume.experience.map((e: any) => `${e.position} at ${e.company}`).join(", ")}
Education: ${resume.education.map((e: any) => `${e.degree} from ${e.school}`).join(", ")}
Skills: ${resume.skills.map((s: any) => s.name).join(", ")}

Job Description:
${jobDescription}

Provide your response in this format:
SCORE: [number]
FEEDBACK: [your feedback]`
      : `You are an ATS (Applicant Tracking System) expert. Analyze this resume and provide:
1. An ATS compatibility score (0-100)
2. Brief feedback on formatting, keywords, and structure

Resume:
Name: ${resume.personalInfo.fullName}
Title: ${resume.personalInfo.title}
Summary: ${resume.personalInfo.summary}
Experience: ${resume.experience.map((e: any) => `${e.position} at ${e.company}`).join(", ")}
Education: ${resume.education.map((e: any) => `${e.degree} from ${e.school}`).join(", ")}
Skills: ${resume.skills.map((s: any) => s.name).join(", ")}

Provide your response in this format:
SCORE: [number]
FEEDBACK: [your feedback]`

    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      prompt,
    })

    // Parse the response
    const scoreMatch = text.match(/SCORE:\s*(\d+)/)
    const feedbackMatch = text.match(/FEEDBACK:\s*(.+)/s)

    const score = scoreMatch ? Number.parseInt(scoreMatch[1]) : 75
    const feedback = feedbackMatch ? feedbackMatch[1].trim() : text

    return Response.json({ score, feedback })
  } catch (error) {
    console.error("[v0] ATS check error:", error)
    return Response.json({ error: "Failed to analyze resume" }, { status: 500 })
  }
}
