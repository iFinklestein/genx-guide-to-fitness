import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Clock, CheckCircle } from "lucide-react";

export default function TodaysHabit({ habit, onComplete }) {
  if (!habit) {
    return (
      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6 text-center">
          <Target className="w-12 h-12 mx-auto mb-4 text-gray-500" />
          <p className="text-gray-400">No habits available. Add some micro-habits to get started!</p>
        </CardContent>
      </Card>
    );
  }

  const isCompleted = habit.status === "completed";

  return (
    <Card className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 border-green-700/50">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-green-300">Today's Micro-Habit</h3>
          <div className="flex items-center gap-2 text-green-400">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{habit.duration} min</span>
          </div>
        </div>
        
        <h4 className="text-lg font-bold text-gray-100 mb-2">{habit.name}</h4>
        <p className="text-gray-300 text-sm mb-4">{habit.description}</p>
        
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
            "Mark Complete"
          )}
        </Button>
      </CardContent>
    </Card>
  );
}