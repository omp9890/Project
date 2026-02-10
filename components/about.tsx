export function About() {
  return (
    <section id="about" className="py-20 sm:py-32 bg-card">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-4">About Me</h2>
            <div className="h-1 w-20 bg-primary rounded-full"></div>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="text-lg leading-relaxed">
              I am an undergraduate student pursuing B.Tech in ICT at Adani University with a strong interest in Data Analytics, Business Intelligence, and Data-Driven Decision Making. I have hands-on experience in Power BI, Python, SQL, and Excel, and I enjoy transforming raw data into actionable insights that drive meaningful business outcomes.
            </p>

            <p className="text-lg leading-relaxed mt-6">
              Currently, I'm focused on developing advanced data visualization and analytical skills. My experience includes building interactive dashboards, performing statistical analysis, and implementing data solutions that help organizations make better decisions. I'm passionate about leveraging data to solve real-world problems and drive business growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
