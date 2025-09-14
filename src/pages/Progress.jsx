import React, { useState, useEffect } from "react";
import { ProgressLog, UserProfile } from "@/api/entities";
import { User } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line } from "recharts";
import { Calendar, TrendingUp, Award, Target } from "lucide-react";
import { format, subDays } from "date-fns";

export default function ProgressPage() {
  const [progressData, setProgressData] = useState([]);
  const [profile, setProfile] = useState(null);
  const [recentLogs, setRecentLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProgressData();
  }, []);

  const loadProgressData = async () => {
    try {
      const user = await User.me();
      
      // Load user profile
      const profiles = await UserProfile.filter({ created_by: user.email });
      if (profiles[0]) {
        setProfile(profiles[0]);
      }

      // Load progress logs
      const logs = await ProgressLog.list("-date");
      setRecentLogs(logs.slice(0, 10));

      // Generate chart data for last 30 days
      const chartData = [];
      for (let i = 29; i >= 0; i--) {
        const date = subDays(new Date(), i);
        const dateStr = format(date, 'yyyy-MM-dd');
        const log = logs.find(l => l.date === dateStr);
        
        chartData.push({
          date: format(date, 'M/d'),
          workouts: log?.completedWorkouts?.length || 0,
          habits: log?.completedHabits?.length || 0,
          total: (log?.completedWorkouts?.length || 0) + (log?.completedHabits?.length || 0)
        });
      }

      setProgressData(chartData);
    } catch (error) {
      console.error("Error loading progress:", error);
    }
    setIsLoading(false);
  };

  const totalWorkouts = recentLogs.reduce((sum, log) => sum + (log.completedWorkouts?.length || 0), 0);
  const totalHabits = recentLogs.reduce((sum, log) => sum + (log.completedHabits?.length || 0), 0);

  if (isLoading) {
    return (
      <div className="p-6 bg-gray-900 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-800 rounded w-48"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[1,2,3,4].map(i => (
                <div key={i} className="h-32 bg-gray-800 rounded"></div>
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
          <h1 className="text-3xl font-bold text-gray-100">Progress Tracking</h1>
          <p className="text-gray-400 mt-1">Your fitness journey, quantified</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-blue-300 text-sm font-medium">Current Streak</p>
                  <p className="text-2xl font-bold text-blue-200">{profile?.currentStreak || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-purple-300 text-sm font-medium">Best Streak</p>
                  <p className="text-2xl font-bold text-purple-200">{profile?.bestStreak || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-600/20 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-green-300 text-sm font-medium">Total Workouts</p>
                  <p className="text-2xl font-bold text-green-200">{totalWorkouts}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-900/50 to-orange-800/50 border-orange-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-600/20 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-orange-300 text-sm font-medium">Total Habits</p>
                  <p className="text-2xl font-bold text-orange-200">{totalHabits}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-100">Daily Activity (30 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={progressData}>
                    <XAxis 
                      dataKey="date" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#9CA3AF', fontSize: 12 }}
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#9CA3AF', fontSize: 12 }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="workouts" fill="#3B82F6" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="habits" fill="#10B981" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-100">Activity Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progressData}>
                    <XAxis 
                      dataKey="date" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#9CA3AF', fontSize: 12 }}
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#9CA3AF', fontSize: 12 }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="total" 
                      stroke="#8B5CF6" 
                      strokeWidth={3}
                      dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-gray-100">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentLogs.map((log) => (
                <div key={log.id} className="flex items-center justify-between p-4 bg-gray-750 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-100">
                        {format(new Date(log.date), 'MMMM d, yyyy')}
                      </p>
                      <p className="text-sm text-gray-400">
                        {log.completedWorkouts?.length || 0} workouts, {log.completedHabits?.length || 0} habits
                      </p>
                    </div>
                  </div>
                  {log.notes && (
                    <p className="text-sm text-gray-300 italic">"{log.notes}"</p>
                  )}
                </div>
              ))}
              
              {recentLogs.length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  No activity logged yet. Start your fitness journey today!
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}