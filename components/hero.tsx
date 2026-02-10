import { ArrowRight, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-gradient-to-br from-background via-background to-blue-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="space-y-8 max-w-2xl">
          <div className="space-y-2">
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground text-balance">
              Hi, I'm <span className="text-primary">Om Patel</span>
            </h1>
            <h2 className="text-2xl sm:text-3xl text-muted-foreground">
              Aspiring Data Analyst
            </h2>
          </div>

          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            I transform raw data into actionable insights using Power BI, Python, and SQL. Passionate about Business Intelligence and Data-Driven Decision Making.
          </p>

          <div className="flex flex-wrap gap-4 pt-8">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <a href="#projects">
                View My Work <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact">Get In Touch</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="/resume.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
