"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Sparkles, Loader2 } from "lucide-react"
import type { ResumeData } from "@/lib/resume-types"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface AIAnalysisDialogProps {
  resumeData: ResumeData
}

export function AIAnalysisDialog({ resumeData }: AIAnalysisDialogProps) {
  const [open, setOpen] = useState(false)
  const [jobDescription, setJobDescription] = useState("")
  const [analysis, setAnalysis] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async (withJobDescription: boolean) => {
    setIsAnalyzing(true)
    setError(null)
    setAnalysis(null)

    try {
      const response = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resumeData,
          jobDescription: withJobDescription ? jobDescription : undefined,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to analyze resume")
      }

      const data = await response.json()
      setAnalysis(data.analysis)
    } catch (err) {
      console.error("[v0] Analysis error:", err)
      setError("Failed to analyze resume. Please try again.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Sparkles className="h-4 w-4 mr-2" />
          AI Analyze
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>AI Resume Analysis</DialogTitle>
          <DialogDescription>Get AI-powered insights and recommendations to improve your resume</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="general">General Analysis</TabsTrigger>
            <TabsTrigger value="job-specific">Job-Specific Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-4">
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Get a comprehensive analysis of your resume including ATS compatibility, content quality, and specific
                recommendations for improvement.
              </p>
              <Button onClick={() => handleAnalyze(false)} disabled={isAnalyzing} className="w-full">
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Analyze Resume
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="job-specific" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="job-description">Job Description</Label>
                <Textarea
                  id="job-description"
                  placeholder="Paste the job description here to get tailored recommendations..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={6}
                  className="resize-none"
                />
              </div>
              <Button
                onClick={() => handleAnalyze(true)}
                disabled={isAnalyzing || !jobDescription.trim()}
                className="w-full"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Analyze Against Job Description
                  </>
                )}
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {error && (
          <div className="p-4 bg-destructive/10 text-destructive rounded-lg text-sm">
            <p className="font-semibold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {analysis && (
          <div className="space-y-4 mt-6">
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold mb-4 text-foreground">Analysis Results</h3>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <div className="whitespace-pre-wrap text-sm text-foreground leading-relaxed">{analysis}</div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
