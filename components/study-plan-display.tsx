'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { StudyPlan } from '@/app/actions'
import { BookOpen, Calendar, Clock, Lightbulb, CheckCircle2 } from 'lucide-react'

interface StudyPlanDisplayProps {
  plan: StudyPlan
}

export function StudyPlanDisplay({ plan }: StudyPlanDisplayProps) {
  return (
    <div className="space-y-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
      {/* Plan Overview */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
              <BookOpen className="h-5 w-5 text-accent" />
            </div>
            <div>
              <CardTitle className="text-xl">계획</CardTitle>
              <CardDescription className="text-pretty">{plan.goal}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-4">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">기간</p>
                <p className="font-semibold">{plan.totalDays} 일</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-4">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">하루 시간</p>
                <p className="font-semibold">{plan.hoursPerDay} 시간/일</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Study Tips */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-3/20">
              <Lightbulb className="h-5 w-5 text-chart-3" />
            </div>
            <div>
              <CardTitle className="text-xl">추천 팁</CardTitle>
              <CardDescription>목표를 위한 팁!!</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {plan.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-chart-3/20 text-xs font-medium text-chart-3">
                  {index + 1}
                </span>
                <span className="text-muted-foreground">{tip}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Day-by-Day Schedule */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-1/20">
              <Calendar className="h-5 w-5 text-chart-1" />
            </div>
            <div>
              <CardTitle className="text-xl">일별 계획</CardTitle>
              <CardDescription>전체 계획 로드맵</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {plan.schedule.map((day, index) => (
              <div
                key={day.day}
                className="relative rounded-lg border border-border/50 bg-secondary/30 p-4 transition-colors hover:bg-secondary/50"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-chart-1/20 text-sm font-bold text-chart-1">
                      {day.day}
                    </span>
                    <div>
                      <h4 className="font-semibold">{day.focus}</h4>
                      <p className="text-sm text-muted-foreground">{day.duration}</p>
                    </div>
                  </div>
                </div>
                <ul className="space-y-2 pl-11">
                  {day.tasks.map((task, taskIndex) => (
                    <li key={taskIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
