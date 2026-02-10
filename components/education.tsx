import { GraduationCap } from 'lucide-react'

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-4">Education</h2>
            <div className="h-1 w-20 bg-primary rounded-full"></div>
          </div>

          <div className="max-w-2xl">
            <div className="relative pl-8 pb-8 border-l-2 border-primary">
              <div className="absolute -left-4 top-0 h-6 w-6 bg-primary rounded-full"></div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <GraduationCap className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground">
                      B.Tech in Information and Communication Technology (ICT)
                    </h3>
                    <p className="text-lg text-primary font-medium mt-1">Adani University</p>
                    <p className="text-muted-foreground mt-2">2022 – 2026</p>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 bg-primary rounded-full"></span>
                        <span className="text-muted-foreground">CGPA: 7.37</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 bg-primary rounded-full"></span>
                        <span className="text-muted-foreground">Focus: Data Analytics & Business Intelligence</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
