import { portfolioConfig } from "@/lib/portfolio-config"
import InteractiveCard from "./InteractiveCard"
import InteractiveSkillTag from "./interactive-skill-tag"

export default function Skills() {
  const skillCategories = [
    { title: "Frontend", skills: portfolioConfig.skills.frontend, color: "blue" },
    { title: "Backend", skills: portfolioConfig.skills.backend, color: "green" },
    { title: "Tools & Others", skills: portfolioConfig.skills.tools, color: "purple" },
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-100 text-blue-800 border-blue-200",
      green: "bg-green-100 text-green-800 border-green-200",
      purple: "bg-purple-100 text-purple-800 border-purple-200",
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Skills & Technologies</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Here are the technologies and tools I work with to bring ideas to life
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <InteractiveCard
                key={index}
                className="bg-white dark:bg-gray-700 rounded-lg p-8 shadow-sm border border-gray-100 dark:border-gray-600 interactive overflow-visible"
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <InteractiveSkillTag
                      key={skillIndex}
                      skill={skill}
                      colorClasses={getColorClasses(category.color)}
                      index={skillIndex}
                    />
                  ))}
                </div>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
