'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldLabel, FieldGroup } from '@/components/ui/field'
import { Spinner } from '@/components/ui/spinner'
import { generateStudyPlan, type StudyPlan } from '@/app/actions'
import { StudyPlanDisplay } from './study-plan-display'
import { BookOpen, Calendar, Clock, Sparkles } from 'lucide-react'

export function StudyPlannerForm() {
  const [planType, setPlanType] = useState("study");
  const [goal, setGoal] = useState('')
  const [days, setDays] = useState('')
  const [hoursPerDay, setHoursPerDay] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [studyPlan, setStudyPlan] = useState<StudyPlan | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setStudyPlan(null)
    setIsLoading(true)

    try {
      const plan = await generateStudyPlan(
        goal,
        parseInt(days),
        parseInt(hoursPerDay),
        planType
      )
      setStudyPlan(plan)
    } catch {
      setError('Failed to generate study plan. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const isFormValid = goal.trim() && days && hoursPerDay && parseInt(days) > 0 && parseInt(hoursPerDay) > 0

  return (
    <div className="space-y-8">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
              <Sparkles className="h-5 w-5 text-accent" />
            </div>
            <div>
              <CardTitle className="text-xl">AI로 계획을 생성해보세요</CardTitle>
              <CardDescription>목표와 조건을 입력하세요.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <FieldGroup>
              <Field>
                <FieldLabel>계획 유형</FieldLabel>
                <select
                  value={planType}
                  onChange={(e) => setPlanType(e.target.value)}
                  className="w-full rounded-md border p-2 bg-input/50 border-border/50"
                >
                  <option value="study">공부</option>
                  <option value="fitness">운동</option>
                  <option value="diet">다이어트</option>
                  <option value="self">자기계발</option>
                </select>
              </Field>
              <Field>
                <FieldLabel className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                  목표
                </FieldLabel>
                <Input
                  placeholder={
                    planType === "study"
                    ? "예: 자격증 준비"
                    : planType === "fitness"
                    ? "예: 벌크업, 체지방 감량"
                    : planType === "diet"
                    ? "예: 5kg 감량, 식단 관리"
                    : "예: 독서 습관 만들기"
                  }
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="bg-input/50 border-border/50 focus:border-accent"
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    기간 (일)
                  </FieldLabel>
                  <Input
                    type="number"
                    min="1"
                    max="365"
                    placeholder="예: 15"
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    className="bg-input/50 border-border/50 focus:border-accent"
                  />
                </Field>

                <Field>
                  <FieldLabel className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    하루 시간
                  </FieldLabel>
                  <Input
                    type="number"
                    min="1"
                    max="24"
                    placeholder="예: 2"
                    value={hoursPerDay}
                    onChange={(e) => setHoursPerDay(e.target.value)}
                    className="bg-input/50 border-border/50 focus:border-accent"
                  />
                </Field>
              </div>
            </FieldGroup>

            <Button
              type="submit"
              disabled={!isFormValid || isLoading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Spinner className="mr-2" />
                  계획 생성중...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  계획 생성
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && (
        <Card className="border-destructive/50 bg-destructive/10">
          <CardContent className="p-4">
            <p className="text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {studyPlan && <StudyPlanDisplay plan={studyPlan} />}
    </div>
  )
}
