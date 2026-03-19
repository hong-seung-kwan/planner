import { StudyPlannerForm } from '@/components/study-planner-form'
import { GraduationCap } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="border-b border-border/50 bg-gradient-to-b from-background to-secondary/20">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/50 bg-card/50 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-sm">
              <GraduationCap className="h-4 w-4" />
              <span>AI-Powered Learning</span>
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              AI Planner
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-muted-foreground">
              목표를 기반으로 실행 가능한 하루 단위 계획을 생성합니다.<br/>
              AI를 활용해 개인 맞춤형 스케줄을 제공합니다.
            </p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <StudyPlannerForm />
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 py-6">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-sm text-muted-foreground">
            Built with AI to help you achieve your learning goals
          </p>
        </div>
      </footer>
    </main>
  )
}
