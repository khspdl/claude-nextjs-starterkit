"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center px-4">
      <p className="text-8xl font-bold text-muted-foreground/20 md:text-[12rem]">404</p>
      <div className="-mt-8 space-y-2">
        <h1 className="text-2xl font-bold sm:text-3xl">페이지를 찾을 수 없습니다</h1>
        <p className="text-muted-foreground">요청하신 페이지가 존재하지 않거나 이동되었습니다.</p>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild className="gap-2">
          <Link href="/"><Home className="h-4 w-4" /> 홈으로 돌아가기</Link>
        </Button>
        <Button variant="outline" onClick={() => history.back()} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> 이전 페이지로
        </Button>
      </div>
    </div>
  );
}
