import Link from "next/link"
import { Github, Linkedin, Twitter, Mail } from "lucide-react"
import { portfolioConfig } from "@/lib/portfolio-config"

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">{portfolioConfig.personal.name}</h3>
              <p className="text-gray-400 dark:text-gray-500 mb-4">{portfolioConfig.personal.title}</p>
              <p className="text-gray-400 dark:text-gray-500">Building digital experiences that make a difference.</p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {portfolioConfig.navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors duration-200"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4">
                <Link
                  href={portfolioConfig.social.github}
                  className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors duration-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={24} />
                </Link>
                <Link
                  href={portfolioConfig.social.linkedin}
                  className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors duration-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={24} />
                </Link>
                <Link
                  href={portfolioConfig.social.twitter}
                  className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors duration-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Twitter size={24} />
                </Link>
                <Link
                  href={`mailto:${portfolioConfig.personal.email}`}
                  className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors duration-200"
                >
                  <Mail size={24} />
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 dark:border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400 dark:text-gray-500">
              © {new Date().getFullYear()} {portfolioConfig.personal.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
