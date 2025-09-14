import React, { useState, useEffect } from "react";
import { MicroHabit, ProgressLog, UserProfile } from "@/api/entities";
import { User } from "@/api/entities";
import { format } from "date-fns";

import HabitCard from "../components/habits/HabitCard";

export default function HabitsPage() {
  const [habits, setHabits] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const data = await MicroHabit.list();
      setHabits(data);
    } catch (error) {
      console.error("Error loading habits:", error);
    }
    setIsLoading(false);
  };

  const handleCompleteHabit = async (habit) => {
    try {
      const today = format(new Date(), 'yyyy-MM-dd');
      
      // Update habit
      await MicroHabit.update(habit.id, { 
        status: "completed",
        lastCompleted: today,
        streakCount: habit.streakCount + 1
      });

      // Update progress log
      const logs = await ProgressLog.filter({ date: today });
      let todaysLog = logs[0];
      
      if (!todaysLog) {
        await ProgressLog.create({
          date: today,
          completedHabits: [habit.id],
          completedWorkouts: []
        });
      } else {
        const updatedHabits = [...(todaysLog.completedHabits || []), habit.id];
        await ProgressLog.update(todaysLog.id, {
          completedHabits: updatedHabits
        });
      }

      // Update user profile streak
      const user = await User.me();
      const profiles = await UserProfile.filter({ created_by: user.email });
      if (profiles[0]) {
        const profile = profiles[0];
        const newCurrentStreak = profile.currentStreak + 1;
        const newBestStreak = Math.max(profile.bestStreak, newCurrentStreak);
        
        await UserProfile.update(profile.id, {
          currentStreak: newCurrentStreak,
          bestStreak: newBestStreak
        });
      }

      // Reload habits
      loadHabits();
      
    } catch (error) {
      console.error("Error completing habit:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 bg-gray-900 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-800 rounded w-48"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5].map(i => (
                <div key={i} className="h-48 bg-gray-800 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-100">Micro-Habits</h1>
          <p className="text-gray-400 mt-1">Small actions, big results. Build your streak.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onComplete={handleCompleteHabit}
            />
          ))}
        </div>

        {habits.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              No habits created yet.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Micro-habits will appear here once they're added to the system.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}