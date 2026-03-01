import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Zap, Palette, Shield, Layers, Code2, Smartphone, Github, ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

const features = [
  { icon: <Zap className="h-6 w-6 text-yellow-500" />, title: "Next.js 15 App Router", description: "최신 App Router로 강력한 서버 컴포넌트와 스트리밍을 활용하세요." },
  { icon: <Palette className="h-6 w-6 text-purple-500" />, title: "TailwindCSS v4", description: "CSS @theme 디렉티브 기반의 차세대 TailwindCSS로 빠르고 유연한 스타일링을." },
  { icon: <Layers className="h-6 w-6 text-blue-500" />, title: "shadcn/ui 컴포넌트", description: "복사-붙여넣기 방식의 아름다운 컴포넌트 라이브러리로 빠르게 UI를 구성하세요." },
  { icon: <Shield className="h-6 w-6 text-green-500" />, title: "TypeScript 완전 지원", description: "Strict 모드 TypeScript로 타입 안정성을 보장하고 개발 생산성을 높이세요." },
  { icon: <Code2 className="h-6 w-6 text-orange-500" />, title: "다크 모드 지원", description: "next-themes를 통한 완벽한 다크/라이트 모드 전환으로 최고의 UX를 제공하세요." },
  { icon: <Smartphone className="h-6 w-6 text-pink-500" />, title: "반응형 디자인", description: "모바일 퍼스트 설계로 모든 디바이스에서 완벽하게 동작하는 레이아웃을." },
];

const techStack = [
  { name: "Next.js 15", variant: "default" as const },
  { name: "React 19", variant: "default" as const },
  { name: "TypeScript", variant: "secondary" as const },
  { name: "TailwindCSS v4", variant: "secondary" as const },
  { name: "shadcn/ui", variant: "outline" as const },
  { name: "lucide-react", variant: "outline" as const },
  { name: "next-themes", variant: "outline" as const },
  { name: "Bun", variant: "secondary" as const },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero 섹션 */}
        <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),transparent)] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.25),transparent)]" />
          <div className="container mx-auto px-4 text-center">
            <div className="mb-6 flex justify-center">
              <Badge variant="secondary" className="gap-1.5 px-4 py-1.5 text-sm">
                <Star className="h-3.5 w-3.5" /> Next.js v15 스타터킷
              </Badge>
            </div>
            <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              더 빠르게 시작하는
              <span className="block text-primary">프로덕션 레디</span>
              Next.js 스타터
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Next.js 15, TailwindCSS v4, shadcn/ui, TypeScript를 하나로. 복잡한 설정 없이 바로 개발에 집중하세요.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild className="gap-2">
                <Link href={siteConfig.links.github} target="_blank">시작하기 <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="gap-2">
                <Link href={siteConfig.links.github} target="_blank"><Github className="h-4 w-4" /> GitHub에서 보기</Link>
              </Button>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-2">
              {techStack.map((tech) => <Badge key={tech.name} variant={tech.variant}>{tech.name}</Badge>)}
            </div>
          </div>
        </section>

        <Separator />

        {/* Features 섹션 */}
        <section id="features" className="py-24 md:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">모든 것이 준비되어 있습니다</h2>
              <p className="mt-4 text-muted-foreground">프로덕션 수준의 Next.js 앱을 위한 모든 설정이 이미 완료되어 있습니다.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="group transition-all duration-200 hover:shadow-md">
                  <CardHeader>
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-muted group-hover:bg-accent transition-colors">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <Separator />

        {/* CTA 섹션 */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">지금 바로 시작하세요</h2>
              <p className="mt-4 text-muted-foreground">이 스타터킷을 클론하고 5분 안에 개발을 시작할 수 있습니다.</p>
              <div className="mt-8 rounded-lg border bg-muted/50 p-4 text-left font-mono text-sm">
                <span className="text-muted-foreground">$ </span>git clone {siteConfig.links.github}<br />
                <span className="text-muted-foreground">$ </span>cd claude-nextjs-starterkit<br />
                <span className="text-muted-foreground">$ </span>bun install<br />
                <span className="text-muted-foreground">$ </span>bun dev
              </div>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Button size="lg" asChild className="gap-2">
                  <Link href={siteConfig.links.github} target="_blank"><Github className="h-4 w-4" /> GitHub에서 클론하기</Link>
                </Button>
                <Button size="lg" variant="ghost" asChild>
                  <Link href="#features">기능 살펴보기</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
