import { createContext, useContext, useState } from 'react'

export const HabitContext = createContext()

const initialHabits = [
  {
    id: 1,
    name: 'Morning Exercise',
    frequency: 'daily',
    category: 'health',
    startDate: '2025-01-15',
    progress: [
      { date: '2025-01-24', completed: true },
      { date: '2025-01-23', completed: true },
      { date: '2025-01-22', completed: false },
      { date: '2025-01-21', completed: true },
      { date: '2025-01-20', completed: true },
    ],
    streak: 2,
    successRate: 80,
  },
  {
    id: 2,
    name: 'Read for 30 minutes',
    frequency: 'daily',
    category: 'learning',
    startDate: '2025-01-10',
    progress: [
      { date: '2025-01-24', completed: true },
      { date: '2025-01-23', completed: true },
      { date: '2025-01-22', completed: true },
      { date: '2025-01-21', completed: true },
      { date: '2025-01-20', completed: true },
    ],
    streak: 5,
    successRate: 95,
  },
  {
    id: 3,
    name: 'Meditation',
    frequency: 'daily',
    category: 'health',
    startDate: '2025-01-12',
    progress: [
      { date: '2025-01-24', completed: false },
      { date: '2025-01-23', completed: true },
      { date: '2025-01-22', completed: true },
      { date: '2025-01-21', completed: false },
      { date: '2025-01-20', completed: true },
    ],
    streak: 0,
    successRate: 60,
  },
  {
    id: 4,
    name: 'Weekly Team Standup',
    frequency: 'weekly',
    category: 'work',
    startDate: '2025-01-08',
    progress: [
      { date: '2025-01-20', completed: true },
      { date: '2025-01-13', completed: true },
      { date: '2025-01-06', completed: false },
    ],
    streak: 2,
    successRate: 85,
  },
  {
    id: 5,
    name: 'Journaling',
    frequency: 'daily',
    category: 'productivity',
    startDate: '2025-01-18',
    progress: [
      { date: '2025-01-24', completed: true },
      { date: '2025-01-23', completed: true },
      { date: '2025-01-22', completed: true },
      { date: '2025-01-21', completed: false },
      { date: '2025-01-20', completed: true },
    ],
    streak: 3,
    successRate: 75,
  },
]

export function HabitProvider({ children }) {
  const [habits, setHabits] = useState(initialHabits)

  const addHabit = (habit) => {
    setHabits([...habits, { ...habit, id: Date.now(), progress: [], streak: 0, successRate: 0 }])
  }

  const updateHabit = (id, updatedHabit) => {
    setHabits(habits.map((habit) => (habit.id === id ? { ...habit, ...updatedHabit } : habit)))
  }

  const deleteHabit = (id) => {
    setHabits(habits.filter((habit) => habit.id !== id))
  }

  const toggleHabitCompletion = (habitId, date) => {
    setHabits(habits.map((habit) => {
      if (habit.id !== habitId) return habit

      const existingProgress = habit.progress.find((p) => p.date === date)
      let newProgress

      if (existingProgress) {
        newProgress = habit.progress.filter((p) => p.date !== date)
      } else {
        newProgress = [...habit.progress, { date, completed: true }]
      }

      const streak = calculateStreak(newProgress)
      const successRate = calculateSuccessRate(newProgress)

      return {
        ...habit,
        progress: newProgress,
        streak,
        successRate,
      }
    }))
  }

  const addNote = (habitId, date, note) => {
    setHabits(habits.map((habit) => {
      if (habit.id !== habitId) return habit

      const existingProgress = habit.progress.find((p) => p.date === date)
      let newProgress

      if (existingProgress) {
        newProgress = habit.progress.map((p) =>
          p.date === date ? { ...p, note } : p
        )
      } else {
        newProgress = [...habit.progress, { date, note }]
      }

      return {
        ...habit,
        progress: newProgress,
      }
    }))
  }

  const calculateStreak = (progress) => {
    let streak = 0
    const sortedDates = progress
      .filter((p) => p.completed)
      .map((p) => new Date(p.date))
      .sort((a, b) => b - a)

    if (sortedDates.length === 0) return 0

    const today = new Date()
    let currentDate = new Date(sortedDates[0])

    // Check if the streak is broken
    if (
      currentDate.getDate() !== today.getDate() ||
      currentDate.getMonth() !== today.getMonth() ||
      currentDate.getFullYear() !== today.getFullYear()
    ) {
      return 0
    }

    // Calculate streak
    for (let i = 0; i < sortedDates.length; i++) {
      if (i === 0) {
        streak++
        continue
      }

      const prevDate = new Date(sortedDates[i - 1])
      const currDate = new Date(sortedDates[i])
      const diffDays = (prevDate - currDate) / (1000 * 60 * 60 * 24)

      if (diffDays === 1) {
        streak++
      } else {
        break
      }
    }

    return streak
  }

  const calculateSuccessRate = (progress) => {
    if (progress.length === 0) return 0
    const completedDays = progress.filter((p) => p.completed).length
    return Math.round((completedDays / progress.length) * 100)
  }

  return (
    <HabitContext.Provider
      value={{
        habits,
        addHabit,
        updateHabit,
        deleteHabit,
        toggleHabitCompletion,
        addNote,
      }}
    >
      {children}
    </HabitContext.Provider>
  )
}

export function useHabits() {
  return useContext(HabitContext)
}
