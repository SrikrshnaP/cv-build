"use client"

import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

interface TemplateSelectorProps {
  selected: "classic" | "modern" | "minimal" | "professional"
  onSelect: (template: "classic" | "modern" | "minimal" | "professional") => void
}

const templates = [
  {
    id: "classic" as const,
    name: "Classic",
    description: "Traditional format with centered header",
  },
  {
    id: "modern" as const,
    name: "Modern",
    description: "Two-column layout with dark sidebar",
  },
  {
    id: "minimal" as const,
    name: "Minimal",
    description: "Clean and simple design",
  },
  {
    id: "professional" as const,
    name: "Professional",
    description: "Corporate style with blue accents",
  },
]

export function TemplateSelector({ selected, onSelect }: TemplateSelectorProps) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-1">Resume Template</h3>
        <p className="text-xs text-muted-foreground">Choose a format for your resume</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {templates.map((template) => (
          <Card
            key={template.id}
            className={`p-3 cursor-pointer transition-all hover:border-primary ${
              selected === template.id ? "border-primary bg-primary/5" : "border-border"
            }`}
            onClick={() => onSelect(template.id)}
          >
            <div className="flex items-start justify-between mb-1">
              <h4 className="font-semibold text-sm">{template.name}</h4>
              {selected === template.id && <Check className="h-4 w-4 text-primary" />}
            </div>
            <p className="text-xs text-muted-foreground">{template.description}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
