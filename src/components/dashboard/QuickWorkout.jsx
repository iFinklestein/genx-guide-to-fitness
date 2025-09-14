import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Clock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function QuickWorkout({ workout }) {
  if (!workout) {
    return (
      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6 text-center">
          <Dumbbell className="w-12 h-12 mx-auto mb-4 text-gray-500" />
          <p className="text-gray-400">No workouts available. Add some workouts to get started!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 border-blue-700/50">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-blue-300">Quick Workout</h3>
          <div className="flex items-center gap-2 text-blue-400">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{workout.duration} min</span>
          </div>
        </div>
        
        <h4 className="text-lg font-bold text-gray-100 mb-2">{workout.name}</h4>
        <p className="text-gray-300 text-sm mb-2">
          {workout.type} • {workout.equipment} • {workout.difficulty}
        </p>
        
        <Link to={createPageUrl("Workouts")}>
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
            Start Workout
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}