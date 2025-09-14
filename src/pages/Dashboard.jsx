
import React, { useState, useEffect, useCallback } from "react";
import { User } from "@/api/entities";
import { Workout, MicroHabit, UserProfile, ProgressLog } from "@/api/entities";
import { format, subDays, parseISO } from "date-fns";

import CoachingBox from "../components/dashboard/CoachingBox";
import StreakCounter from "../components/dashboard/StreakCounter";
import TodaysHabit from "../components/dashboard/TodaysHabit";
import QuickWorkout from "../components/dashboard/QuickWorkout";
import ProgressChart from "../components/dashboard/ProgressChart";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [todaysHabit, setTodaysHabit] = useState(null);
  const [quickWorkout, setQuickWorkout] = useState(null);
  const [progressData, setProgressData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const generateProgressData = useCallback(async () => {
    const logs = await ProgressLog.list();
    const data = [];

    for (let i = 13; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const dateStr = format(date, 'yyyy-MM-dd');
      const log = logs.find(l => l.date === dateStr);
      
      data.push({
        date: format(date, 'M/d'),
        workouts: log?.completedWorkouts?.length || 0,
        habits: log?.completedHabits?.length || 0
      });
    }

    setProgressData(data);
  }, []); // No external dependencies

  const loadDashboardData = useCallback(async () => {
    try {
      const user = await User.me();
      
      // Load or create user profile
      const profiles = await UserProfile.filter({ created_by: user.email });
      let userProfile = profiles[0];
      
      if (!userProfile) {
        userProfile = await UserProfile.create({
          displayName: user.full_name || "Gen X Warrior",
          currentStreak: 0,
          bestStreak: 0,
          preferences: { dailyHabitReminders: true }
        });
      }
      
      setProfile(userProfile);

      // Load today's habit (first pending habit)
      const habits = await MicroHabit.filter({ status: "pending" });
      if (habits.length > 0) {
        setTodaysHabit(habits[0]);
      }

      // Load quick workout (first available workout)
      const workouts = await Workout.list();
      if (workouts.length > 0) {
        setQuickWorkout(workouts[0]);
      }

      // Generate progress data for last 14 days
      await generateProgressData();
      
    } catch (error) {
      console.error("Error loading dashboard:", error);
    }
    setIsLoading(false);
  }, [generateProgressData]); // Depends on generateProgressData

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]); // Depends on loadDashboardData

  const handleCompleteHabit = async (habit) => {
    try {
      const today = format(new Date(), 'yyyy-MM-dd');
      
      // Update habit status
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
      // Accessing 'profile' here directly. If 'profile' could change independently,
      // this function might need to be wrapped in useCallback and 'profile' added to its dependencies.
      // For now, given profile is loaded once and then updated by this function, it's acceptable.
      const newCurrentStreak = profile.currentStreak + 1;
      const newBestStreak = Math.max(profile.bestStreak, newCurrentStreak);
      
      await UserProfile.update(profile.id, {
        currentStreak: newCurrentStreak,
        bestStreak: newBestStreak
      });

      // Reload dashboard
      loadDashboardData();
      
    } catch (error) {
      console.error("Error completing habit:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 bg-gray-900 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-800 rounded w-64"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="h-40 bg-gray-800 rounded"></div>
              <div className="h-40 bg-gray-800 rounded"></div>
              <div className="h-40 bg-gray-800 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-100">
              Welcome back, {profile?.displayName || "Gen X Warrior"}
            </h1>
            <p className="text-gray-400 mt-1">Time to get moving. No excuses.</p>
          </div>
        </div>

        {/* Coaching Box */}
        <CoachingBox />

        {/* Streak Counters */}
        <StreakCounter 
          currentStreak={profile?.currentStreak || 0}
          bestStreak={profile?.bestStreak || 0}
        />

        {/* Main Actions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TodaysHabit 
            habit={todaysHabit}
            onComplete={handleCompleteHabit}
          />
          <QuickWorkout workout={quickWorkout} />
        </div>

        {/* Progress Chart */}
        <ProgressChart progressData={progressData} />
      </div>
    </div>
  );
}
