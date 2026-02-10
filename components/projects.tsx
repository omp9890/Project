'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Project {
  id: string
  title: string
  description: string
  tools: string[]
  keyInsights: string[]
  image: string
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Global Terrorism Data Analysis Dashboard',
    description:
      'An interactive Power BI dashboard analyzing terrorism incidents across years, attack types, weapon types, and regions. Provides trend analysis and success rate insights to support data-driven understanding of global patterns.',
    tools: ['Power BI', 'DAX', 'Data Cleaning', 'Data Visualization'],
    keyInsights: [
      'Incident trends by year',
      'Attack types and weapon analysis',
      'Target type distribution',
      'Success vs failure patterns',
    ],
    image: '/terrorism-dashboard.jpg',
  },
  {
    id: '2',
    title: 'Customer Insights Dashboard',
    description:
      'A Power BI dashboard analyzing customer purchasing behavior, sales trends, and segmentation patterns to help businesses understand their customers.',
    tools: ['Power BI', 'Excel', 'Data Modeling'],
    keyInsights: [
      'Sales by customer segment',
      'Profit by segment analysis',
      'Order frequency trends',
      'Monthly comparison insights',
    ],
    image: '/customer-dashboard.jpg',
  },
  {
    id: '3',
    title: 'Superstore Sales Performance Dashboard',
    description:
      'A business intelligence dashboard focused on sales, profit, product category performance, and regional analysis for comprehensive business insights.',
    tools: ['Power BI', 'Data Modeling', 'DAX'],
    keyInsights: [
      'Profit by region breakdown',
      'Product category performance',
      'Monthly profit trends',
      'Customer purchasing behavior analysis',
    ],
    image: '/superstore-dashboard.jpg',
  },
]

export function Projects() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null)

  return (
    <section id="projects" className="py-20 sm:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explore my data analysis projects showcasing Power BI dashboards and actionable business insights
            </p>
            <div className="h-1 w-20 bg-primary rounded-full mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-1 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg"
              >
                <div className="grid md:grid-cols-2 gap-6 p-6">
                  <div className="flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-foreground mb-3">
                          Tools Used
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-3">
                          Key Insights
                        </h4>
                        <ul className="space-y-2">
                          {project.keyInsights.map((insight, index) => (
                            <li
                              key={index}
                              className="flex gap-2 text-sm text-muted-foreground"
                            >
                              <span className="text-primary font-bold">•</span>
                              <span>{insight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-6">
                      <Button
                        onClick={() =>
                          setExpandedProject(
                            expandedProject === project.id ? null : project.id
                          )
                        }
                        className="w-full bg-primary hover:bg-primary/90 text-white"
                      >
                        {expandedProject === project.id
                          ? 'Hide Dashboard'
                          : 'View Dashboard'}
                        <ChevronDown
                          className={`ml-2 h-4 w-4 transition-transform ${
                            expandedProject === project.id ? 'rotate-180' : ''
                          }`}
                        />
                      </Button>
                    </div>
                  </div>

                  {expandedProject === project.id && (
                    <div className="flex items-center justify-center bg-background rounded-lg overflow-hidden border border-border">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
