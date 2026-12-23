"use client"

import { useLanguage } from "@/contexts/language-context"

interface StackItem {
  name: string
  icon?: string
  mark?: string
}

export function TechStack() {
  const { t } = useLanguage()
  const groups = [
    {
      title: t("techStack.frontend"),
      items: [
        { name: "React", icon: "skills_webp/react.webp" },
        { name: "Next.js", icon: "skills_webp/nextjs-icon-svgrepo-com.svg" },
        { name: "TypeScript", icon: "skills_webp/typescript.webp" },
        { name: "JavaScript", icon: "skills_webp/javascript.webp" },
        { name: "Tailwind CSS", icon: "skills_webp/tailwild.webp" },
        { name: "Vite", icon: "skills_webp/vitejs-svgrepo-com.svg" },
      ],
    },
    {
      title: t("techStack.backend"),
      items: [
        { name: "Java", icon: "skills_webp/java.webp" },
        { name: "Spring Boot", icon: "skills_webp/spring-boot.svg" },
        { name: "Node.js", icon: "skills_webp/nodejs-icon-svgrepo-com.svg" },
        { name: "NestJS", icon: "skills_webp/nestjs.svg" },
        { name: "Express", mark: "E" },
        { name: "Python", icon: "skills_webp/python.webp" },
        { name: "FastAPI", icon: "skills_webp/FastAPI.svg" },
        { name: "Kafka", icon: "skills_webp/kafka.svg" },
      ],
    },
    {
      title: t("techStack.data"),
      items: [
        { name: "PostgreSQL", icon: "skills_webp/postgresql-logo-svgrepo-com.svg" },
        { name: "Oracle Database", icon: "skills_webp/oracle.svg" },
        { name: "Supabase", icon: "skills_webp/supabase.webp" },
        { name: "SQL", icon: "skills_webp/sql.webp" },
      ],
    },
    {
      title: t("techStack.tools"),
      items: [
        { name: "Git", icon: "skills_webp/git.webp" },
        { name: "GitHub", icon: "skills_webp/github.webp" },
        { name: "Docker Compose", icon: "skills_webp/docker.png" },
        { name: "Flyway", mark: "F" },
      ],
    },
  ] satisfies { title: string; items: StackItem[] }[]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {groups.map((group) => (
        <section key={group.title} className="rounded-lg border border-accent-500/25 bg-cyber-dark/70 p-4 sm:p-5">
          <h3 className="mb-4 font-mono text-sm font-bold text-accent-500">{group.title}</h3>
          <ul className="flex flex-wrap gap-3">
            {group.items.map((item) => (
              <li key={item.name} className="inline-flex items-center gap-2 rounded-md border border-accent-500/15 bg-drcv-600/30 px-3 py-2 text-sm text-white/90">
                {item.icon ? (
                  <img src={`/${item.icon}`} alt="" aria-hidden="true" className="h-5 w-5 object-contain" />
                ) : (
                  <span aria-hidden="true" className="flex h-5 min-w-5 items-center justify-center rounded bg-accent-500/15 px-1 text-[9px] font-bold text-accent-500">
                    {item.mark}
                  </span>
                )}
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}