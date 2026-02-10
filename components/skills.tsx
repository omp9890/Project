import React from "react"
import { Code2, Database, BarChart3, Zap } from 'lucide-react'

interface SkillCategory {
  title: string
  icon: React.ReactNode
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Programming',
    icon: <Code2 className="h-6 w-6" />,
    skills: ['Python (Basic)', 'C'],
  },
  {
    title: 'Database',
    icon: <Database className="h-6 w-6" />,
    skills: ['MySQL (Intermediate)'],
  },
  {
    title: 'Libraries & Visualization',
    icon: <BarChart3 className="h-6 w-6" />,
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    title: 'Tools & Platforms',
    icon: <Zap className="h-6 w-6" />,
    skills: ['Power BI', 'Tableau', 'Google Looker Studio', 'Microsoft Excel', 'VS Code'],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-4">Skills & Expertise</h2>
            <div className="h-1 w-20 bg-primary rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="p-6 bg-card border border-border rounded-lg hover:border-primary/50 transition-all hover:shadow-md"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-primary">{category.icon}</div>
                  <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
                </div>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="text-muted-foreground flex items-center">
                      <span className="h-2 w-2 bg-primary rounded-full mr-3"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
