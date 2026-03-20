'use server';

import { PrismaClient } from '@prisma/client';
import { revalidatePath } from 'next/cache';

const prisma = new PrismaClient();

export type HabitWithLogs = {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
  logs: Array<{ id: string; date: Date; intensity: number }>;
  consistency: number;
  totalScore: number;
};

// --- Helper Functions ---

function calculateConsistency(logs: Array<{ date: Date; intensity: number }>): number {
  const now = new Date();
  const oneDay = 24 * 60 * 60 * 1000;
  let activeDays = 0;

  for (let i = 0; i < 7; i++) {
    const targetDate = new Date(now.getTime() - i * oneDay);
    const hasLog = logs.some(
      (log) =>
        log.date.getDate() === targetDate.getDate() &&
        log.date.getMonth() === targetDate.getMonth() &&
        log.date.getFullYear() === targetDate.getFullYear() &&
        log.intensity > 0
    );
    if (hasLog) activeDays++;
  }

  return Math.round((activeDays / 7) * 100);
}

// --- Server Actions ---

export async function createHabit(formData: FormData) {
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;

  await prisma.habit.create({
    data: {
      name,
      description,
    },
  });

  revalidatePath('/');
}

export async function logHabitProgress(habitId: string, intensity: number, dateStr: string) {
  const date = new Date(dateStr);
  const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  
  const existingLog = await prisma.habitLog.findFirst({
    where: {
      habitId,
      date: startOfDay,
    }
  });

  if (existingLog) {
    await prisma.habitLog.update({
      where: { id: existingLog.id },
      data: { intensity }
    });
  } else {
    await prisma.habitLog.create({
      data: {
        habitId,
        intensity,
        date: startOfDay,
      },
    });
  }

  revalidatePath('/');
}

export async function getDashboardData(): Promise<HabitWithLogs[]> {
  const habits = await prisma.habit.findMany({
    include: {
      logs: {
        orderBy: { date: 'asc' },
      },
    },
  });

  return habits.map((habit) => {
    const totalScore = habit.logs.reduce((sum, log) => sum + log.intensity, 0);

    return {
      ...habit,
      totalScore,
      consistency: calculateConsistency(habit.logs),
    };
  });
}
