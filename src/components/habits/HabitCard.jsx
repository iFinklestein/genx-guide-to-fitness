import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, Target, Flame } from "lucide-react";

export default function HabitCard({ habit, onComplete }) {
  const isCompleted = habit.status === "completed";

  return (
    <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-100 mb-2">{habit.name}</h3>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="outline" className="bg-purple-900/50 text-purple-300 border-purple-700">
                <Clock className="w-3 h-3 mr-1" />
                {habit.duration} min
              </Badge>
              {habit.streakCount > 0 && (
                <Badge variant="outline" className="bg-orange-900/50 text-orange-300 border-orange-700">
                  <Flame className="w-3 h-3 mr-1" />
                  {habit.streakCount} day streak
                </Badge>
              )}
            </div>
          </div>
        </div>

        <p className="text-gray-300 text-sm mb-4">
          {habit.description}
        </p>

        <Button
          onClick={() => onComplete(habit)}
          disabled={isCompleted}
          className={`w-full ${
            isCompleted 
              ? "bg-green-800 text-green-200 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700 text-white"
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle className="w-4 h-4 mr-2" />
              Completed Today!
            </>
          ) : (
            <>
              <Target className="w-4 h-4 mr-2" />
              Mark Complete
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}