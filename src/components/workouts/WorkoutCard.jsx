import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, User, Dumbbell } from "lucide-react";

export default function WorkoutCard({ workout, onStart }) {
  const getTypeColor = (type) => {
    switch (type) {
      case "seated": return "bg-blue-900/50 text-blue-300 border-blue-700";
      case "mobility": return "bg-green-900/50 text-green-300 border-green-700";
      case "strength": return "bg-orange-900/50 text-orange-300 border-orange-700";
      default: return "bg-gray-900/50 text-gray-300 border-gray-700";
    }
  };

  const getDifficultyColor = (difficulty) => {
    return difficulty === "beginner" 
      ? "bg-emerald-900/50 text-emerald-300 border-emerald-700"
      : "bg-amber-900/50 text-amber-300 border-amber-700";
  };

  return (
    <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-100 mb-2">{workout.name}</h3>
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="outline" className={getTypeColor(workout.type)}>
                {workout.type}
              </Badge>
              <Badge variant="outline" className={getDifficultyColor(workout.difficulty)}>
                <User className="w-3 h-3 mr-1" />
                {workout.difficulty}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{workout.duration} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Dumbbell className="w-4 h-4" />
            <span>{workout.equipment}</span>
          </div>
        </div>

        <p className="text-gray-300 text-sm mb-4 line-clamp-3">
          {workout.instructions}
        </p>

        <Button
          onClick={() => onStart(workout)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
        >
          Start Workout
        </Button>
      </CardContent>
    </Card>
  );
}