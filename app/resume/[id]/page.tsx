"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ResumeForm } from "@/components/resume-form"
import { ResumePreview } from "@/components/resume-preview"
import { TemplateSelector } from "@/components/template-selector"
import { ArrowLeft, Download, Sparkles } from "lucide-react"
import Link from "next/link"
import type { ResumeData } from "@/lib/resume-types"
import { emptyResumeData, migrateResumeData } from "@/lib/resume-types"
import { exportToPDF } from "@/lib/pdf-export"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"

export default function ResumeEditorPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const { toast } = useToast()

  const [resumeData, setResumeData] = useState<ResumeData>(emptyResumeData(id))
  const [isSaving, setIsSaving] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [atsScore, setAtsScore] = useState<number | null>(null)
  const [atsFeedback, setAtsFeedback] = useState<string>("")
  const [jobDescription, setJobDescription] = useState("")
  const [showAtsDialog, setShowAtsDialog] = useState(false)

  useEffect(() => {
    // Load resume data from localStorage
    const savedResumes = localStorage.getItem("resumes")
    if (savedResumes) {
      const resumes = JSON.parse(savedResumes)
      const resume = resumes.find((r: any) => r.id === id)
      if (resume) {
        const migratedResume = migrateResumeData(resume, id)
        setResumeData(migratedResume)
        // Save the migrated data back to localStorage
        saveResume(migratedResume)
      } else {
        // Create new resume
        const newResume = emptyResumeData(id)
        setResumeData(newResume)
        saveResume(newResume)
      }
    } else {
      // Create new resume
      const newResume = emptyResumeData(id)
      setResumeData(newResume)
      saveResume(newResume)
    }
  }, [id])

  const saveResume = (data: ResumeData) => {
    const savedResumes = localStorage.getItem("resumes")
    const resumes = savedResumes ? JSON.parse(savedResumes) : []
    const index = resumes.findIndex((r: any) => r.id === id)

    const updatedData = {
      ...data,
      lastModified: new Date(),
    }

    if (index >= 0) {
      resumes[index] = updatedData
    } else {
      resumes.push(updatedData)
    }

    localStorage.setItem("resumes", JSON.stringify(resumes))
    setIsSaving(true)
    setTimeout(() => setIsSaving(false), 1000)
  }

  const handleChange = (data: ResumeData) => {
    setResumeData(data)
    saveResume(data)
  }

  const handleTemplateChange = (template: "classic" | "modern" | "minimal" | "professional") => {
    const updatedData = { ...resumeData, template }
    handleChange(updatedData)
  }

  const handleExportPDF = async () => {
    setIsExporting(true)
    try {
      const filename = `${resumeData.personalInfo.fullName || "resume"}_${new Date().toISOString().split("T")[0]}.pdf`
      await exportToPDF("resume-preview", filename)
      toast({
        title: "Success",
        description: "Your resume has been downloaded as PDF",
      })
    } catch (error) {
      console.error("[v0] PDF export error:", error)
      toast({
        title: "Error",
        description: "Failed to export PDF. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsExporting(false)
    }
  }

  const handleAtsAnalysis = async () => {
    setIsAnalyzing(true)
    try {
      const response = await fetch("/api/ats-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume: resumeData,
          jobDescription: jobDescription || undefined,
        }),
      })

      const data = await response.json()
      setAtsScore(data.score)
      setAtsFeedback(data.feedback)
    } catch (error) {
      console.error("[v0] ATS analysis error:", error)
      toast({
        title: "Error",
        description: "Failed to analyze resume. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Link>
            </Button>
            <div>
              <h1 className="font-semibold text-foreground">{resumeData.title}</h1>
              <p className="text-xs text-muted-foreground">{isSaving ? "Saving..." : "All changes saved"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Dialog open={showAtsDialog} onOpenChange={setShowAtsDialog}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                  <Sparkles className="h-4 w-4 mr-2" />
                  ATS Check
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>ATS Compatibility Check</DialogTitle>
                  <DialogDescription>
                    Check how well your resume performs with Applicant Tracking Systems
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Job Description (Optional)</label>
                    <Textarea
                      placeholder="Paste the job description here for a more tailored analysis..."
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      rows={4}
                    />
                  </div>
                  <Button onClick={handleAtsAnalysis} disabled={isAnalyzing} className="w-full">
                    {isAnalyzing ? "Analyzing..." : "Analyze Resume"}
                  </Button>
                  {atsScore !== null && (
                    <div className="space-y-3 p-4 bg-muted rounded-lg">
                      <div>
                        <h3 className="font-semibold mb-1">ATS Score</h3>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-background rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full transition-all"
                              style={{ width: `${atsScore}%` }}
                            />
                          </div>
                          <span className="font-bold">{atsScore}/100</span>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Feedback</h3>
                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{atsFeedback}</p>
                      </div>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
            <Button size="sm" onClick={handleExportPDF} disabled={isExporting}>
              <Download className="h-4 w-4 mr-2" />
              {isExporting ? "Exporting..." : "Download PDF"}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            <TemplateSelector selected={resumeData.template} onSelect={handleTemplateChange} />
            <ResumeForm data={resumeData} onChange={handleChange} />
          </div>

          {/* Preview Section */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-foreground">Preview</h2>
              <p className="text-sm text-muted-foreground">See how your resume looks</p>
            </div>
            <div className="border border-border rounded-lg overflow-hidden bg-white shadow-lg">
              <div className="overflow-auto max-h-[calc(100vh-200px)]">
                <ResumePreview data={resumeData} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
