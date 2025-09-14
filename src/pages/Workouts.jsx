
import React, { useState, useEffect, useCallback } from "react";
import { Workout, ProgressLog } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Plus, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";

import WorkoutCard from "../components/workouts/WorkoutCard";

export default function WorkoutsPage() {
  const [workouts, setWorkouts] = useState([]);
  const [filteredWorkouts, setFilteredWorkouts] = useState([]);
  const [typeFilter, setTypeFilter] = useState("all");
  const [equipmentFilter, setEquipmentFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  // Memoize filterWorkouts using useCallback to prevent it from being recreated on every render
  // and to provide a stable reference for the useEffect dependency array.
  const filterWorkouts = useCallback(() => {
    let filtered = workouts;
    
    if (typeFilter !== "all") {
      filtered = filtered.filter(w => w.type === typeFilter);
    }
    
    if (equipmentFilter !== "all") {
      filtered = filtered.filter(w => w.equipment === equipmentFilter);
    }
    
    setFilteredWorkouts(filtered);
  }, [workouts, typeFilter, equipmentFilter]); // Dependencies for useCallback

  useEffect(() => {
    loadWorkouts();
  }, []);

  // Now, the useEffect only depends on the memoized filterWorkouts function.
  // When any of filterWorkouts' dependencies (workouts, typeFilter, equipmentFilter) change,
  // filterWorkouts itself will be recreated, triggering this useEffect.
  useEffect(() => {
    filterWorkouts();
  }, [filterWorkouts]);

  const loadWorkouts = async () => {
    try {
      const data = await Workout.list();
      setWorkouts(data);
    } catch (error) {
      console.error("Error loading workouts:", error);
    }
    setIsLoading(false);
  };

  const handleStartWorkout = async (workout) => {
    try {
      const today = format(new Date(), 'yyyy-MM-dd');
      
      // Update progress log
      const logs = await ProgressLog.filter({ date: today });
      let todaysLog = logs[0];
      
      if (!todaysLog) {
        await ProgressLog.create({
          date: today,
          completedWorkouts: [workout.id],
          completedHabits: []
        });
      } else {
        const updatedWorkouts = [...(todaysLog.completedWorkouts || []), workout.id];
        await ProgressLog.update(todaysLog.id, {
          completedWorkouts: updatedWorkouts
        });
      }
      
      alert(`Great job! You completed "${workout.name}". Keep it up!`);
    } catch (error) {
      console.error("Error starting workout:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 bg-gray-900 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-800 rounded w-48"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="h-64 bg-gray-800 rounded"></div>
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-100">Workouts</h1>
            <p className="text-gray-400 mt-1">Chair-friendly routines for the working warrior</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-40 bg-gray-800 border-gray-700 text-gray-100">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="seated">Seated</SelectItem>
                <SelectItem value="mobility">Mobility</SelectItem>
                <SelectItem value="strength">Strength</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Select value={equipmentFilter} onValueChange={setEquipmentFilter}>
            <SelectTrigger className="w-40 bg-gray-800 border-gray-700 text-gray-100">
              <SelectValue placeholder="All Equipment" />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 border-gray-700">
              <SelectItem value="all">All Equipment</SelectItem>
              <SelectItem value="chair">Chair</SelectItem>
              <SelectItem value="bodyweight">Bodyweight</SelectItem>
              <SelectItem value="bands">Bands</SelectItem>
              <SelectItem value="dumbbells">Dumbbells</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Workouts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkouts.map((workout) => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              onStart={handleStartWorkout}
            />
          ))}
        </div>

        {filteredWorkouts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              No workouts found matching your filters.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Try adjusting your filter criteria or check back later.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
