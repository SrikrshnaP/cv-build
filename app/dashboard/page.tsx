"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, FileText, Clock, Sparkles } from "lucide-react"
import Link from "next/link"

interface Resume {
  id: string
  title: string
  lastModified: Date
  status: "draft" | "complete"
}

export default function DashboardPage() {
  const [resumes, setResumes] = useState<Resume[]>([])

  useEffect(() => {
    // Load resumes from localStorage
    const savedResumes = localStorage.getItem("resumes")
    if (savedResumes) {
      const parsed = JSON.parse(savedResumes)
      setResumes(
        parsed.map((r: any) => ({
          ...r,
          lastModified: new Date(r.lastModified),
        })),
      )
    }
  }, [])

  const createNewResume = () => {
    const newResume: Resume = {
      id: crypto.randomUUID(),
      title: "Untitled Resume",
      lastModified: new Date(),
      status: "draft",
    }
    const updatedResumes = [...resumes, newResume]
    setResumes(updatedResumes)
    localStorage.setItem("resumes", JSON.stringify(updatedResumes))
    window.location.href = `/resume/${newResume.id}`
  }

  const formatDate = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (days === 0) return "Today"
    if (days === 1) return "Yesterday"
    if (days < 7) return `${days} days ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">My Resumes</h1>
          <p className="text-muted-foreground">Create and manage your professional resumes</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="cursor-pointer hover:border-primary transition-colors" onClick={createNewResume}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Plus className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">New Resume</h3>
                  <p className="text-sm text-muted-foreground">Start from scratch</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:border-primary transition-colors opacity-60">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                  <FileText className="h-6 w-6 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Use Template</h3>
                  <p className="text-sm text-muted-foreground">Coming soon</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:border-primary transition-colors opacity-60">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">AI Generate</h3>
                  <p className="text-sm text-muted-foreground">Coming soon</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Resumes List */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">Recent Resumes</h2>
          {resumes.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No resumes yet</h3>
                <p className="text-muted-foreground mb-6">Create your first resume to get started</p>
                <Button onClick={createNewResume}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create New Resume
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {resumes.map((resume) => (
                <Link key={resume.id} href={`/resume/${resume.id}`}>
                  <Card className="cursor-pointer hover:border-primary transition-colors h-full">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <FileText className="h-8 w-8 text-primary" />
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            resume.status === "complete"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                          }`}
                        >
                          {resume.status === "complete" ? "Complete" : "Draft"}
                        </span>
                      </div>
                      <CardTitle className="mt-4">{resume.title}</CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDate(resume.lastModified)}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
