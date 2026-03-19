'use server'

import { generateText } from 'ai'
import {openai} from '@ai-sdk/openai'

export interface StudyPlanDay {
  day: number
  focus: string
  tasks: string[]
  duration: string
}

export interface StudyPlan {
  goal: string
  totalDays: number
  hoursPerDay: number
  schedule: StudyPlanDay[]
  tips: string[]
}

export async function generateStudyPlan(
  goal: string,
  days: number,
  hoursPerDay: number,
  type:string
): Promise<StudyPlan> {
  let role = ""
  
  if(type === "study") {
    role = "너는 공부 계획 전문가야"
  } else if (type === "fitness"){
    role = "너는 운동 루틴 전문가야. 유산소와 근력운동을 균형 있게 구성하고 휴식일도 포함해"
  } else if (type === "diet") {
    role = "너는 다이어트 코치야. 식단과 운동을 함께 고려해서 현실적인 계획을 만들어"
  } else {
    role = "너는 자기계발 코치야. 목표 달성을 위한 습관과 루틴을 만들어."
  }
  const prompt = `${role}

목표: ${goal}
기간: ${days} days
하루 시간: ${hoursPerDay} hours

JSON 형식으로만 응답해(코드블럭 없이 순수 JSON):
{
  "goal": "${goal}",
  "totalDays": ${days},
  "hoursPerDay": ${hoursPerDay},
  "schedule": [
    {
      "day": 1,
      "focus": "주제",
      "tasks": ["작업1", "작업2", "작업3"],
      "duration": "${hoursPerDay} 시간 구성"
    }
  ],
  "tips": ["팁1", "팁2", "팁3", "팁4", "팁5"]
}

조건:
- 날짜별 계획 생성
- 구체적으로 작성
- 한국어로 작성

Respond ONLY in Korean.`

  const { text } = await generateText({
    model: openai('gpt-4o-mini'),
    prompt,
    maxOutputTokens: 4000,
    temperature: 0.7,
  })

  try {
    // Clean up the response - remove any markdown code blocks if present
    let cleanedText = text.trim()
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.slice(7)
    }
    if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.slice(3)
    }
    if (cleanedText.endsWith('```')) {
      cleanedText = cleanedText.slice(0, -3)
    }
    cleanedText = cleanedText.trim()

    const plan = JSON.parse(cleanedText) as StudyPlan
    return plan
  } catch {
    // Return a fallback plan if parsing fails
    return {
      goal,
      totalDays: days,
      hoursPerDay,
      schedule: Array.from({ length: days }, (_, i) => ({
        day: i + 1,
        focus: `Day ${i + 1} Study Session`,
        tasks: [
          'Review previous material',
          'Learn new concepts',
          'Practice exercises',
        ],
        duration: `${hoursPerDay} hours of focused study`,
      })),
      tips: [
        'Take regular breaks using the Pomodoro technique',
        'Review material before bed for better retention',
        'Stay hydrated and maintain good posture',
        'Test yourself regularly to identify weak areas',
        'Get enough sleep to consolidate learning',
      ],
    }
  }
}
