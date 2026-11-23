"use client"

import Link from "next/link"
import { Github, Linkedin } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-accent-500/30 py-6 bg-drcv-primary/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-muted-foreground font-mono">
              &copy; {new Date().getFullYear()} DRCV - {t("footer.allRightsReserved")}
            </p>
          </div>
          <div className="flex space-x-4">
            <Link
              href="https://portafolio.drcv.work/"
              className="text-sm text-muted-foreground hover:text-accent-500 transition-colors font-mono"
              target="_blank"
              rel="noopener noreferrer"
            >
              portafolio.drcv.work
            </Link>
            <Link
              href="https://github.com/drcvmx"
              className="text-muted-foreground hover:text-accent-500 transition-colors group"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={20} className="group-hover:drop-shadow-[0_0_8px_rgba(255,0,255,0.6)]" />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link
              href="https://www.linkedin.com/in/dante-ricardo-chavez-verdeja-501388361/"
              className="text-muted-foreground hover:text-accent-500 transition-colors group"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={20} className="group-hover:drop-shadow-[0_0_8px_rgba(0,255,255,0.6)]" />
              <span className="sr-only">LinkedIn</span>
            </Link>
          </div>
        </div>
 
      </div>
    </footer>
  )
}
