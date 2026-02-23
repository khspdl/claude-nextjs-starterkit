export const siteConfig = {
  name: "Claude Next.js Starter",
  description: "Next.js 15, TailwindCSS v4, shadcn/ui로 구성된 프로덕션 레디 스타터킷.",
  url: "https://your-domain.com",
  author: "Your Name",
  keywords: ["Next.js", "React", "TypeScript", "TailwindCSS", "shadcn/ui"],
  links: {
    github: "https://github.com/your-username/claude-nextjs-starterkit",
  },
} as const;

export type SiteConfig = typeof siteConfig;
