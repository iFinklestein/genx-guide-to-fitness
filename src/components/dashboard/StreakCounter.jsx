import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Flame, Trophy } from "lucide-react";

export default function StreakCounter({ currentStreak, bestStreak }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="bg-gradient-to-r from-orange-900/50 to-red-900/50 border-orange-700/50">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-600/20 rounded-full flex items-center justify-center">
              <Flame className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <p className="text-orange-300 text-sm font-medium">Current Streak</p>
              <p className="text-2xl font-bold text-orange-200">{currentStreak} days</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 border-yellow-700/50">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-600/20 rounded-full flex items-center justify-center">
              <Trophy className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-yellow-300 text-sm font-medium">Best Streak</p>
              <p className="text-2xl font-bold text-yellow-200">{bestStreak} days</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}