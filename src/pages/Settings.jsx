import React, { useState, useEffect } from "react";
import { User } from "@/api/entities";
import { UserProfile } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { User2, Bell, Save } from "lucide-react";

export default function SettingsPage() {
  const [profile, setProfile] = useState(null);
  const [displayName, setDisplayName] = useState("");
  const [dailyReminders, setDailyReminders] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const user = await User.me();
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
      setDisplayName(userProfile.displayName);
      setDailyReminders(userProfile.preferences?.dailyHabitReminders || true);
      
    } catch (error) {
      console.error("Error loading profile:", error);
    }
    setIsLoading(false);
  };

  const handleSave = async () => {
    if (!profile) return;
    
    setIsSaving(true);
    try {
      await UserProfile.update(profile.id, {
        displayName,
        preferences: {
          dailyHabitReminders: dailyReminders
        }
      });
      
      setProfile({
        ...profile,
        displayName,
        preferences: { dailyHabitReminders: dailyReminders }
      });
      
      alert("Settings saved successfully!");
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Error saving settings. Please try again.");
    }
    setIsSaving(false);
  };

  if (isLoading) {
    return (
      <div className="p-6 bg-gray-900 min-h-screen">
        <div className="max-w-3xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-800 rounded w-48"></div>
            <div className="h-64 bg-gray-800 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-100">Settings</h1>
          <p className="text-gray-400 mt-1">Customize your Gen X Fitness experience</p>
        </div>

        <div className="grid gap-6">
          {/* Profile Settings */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-100">
                <User2 className="w-5 h-5" />
                Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="displayName" className="text-gray-300">Display Name</Label>
                <Input
                  id="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="mt-1 bg-gray-700 border-gray-600 text-gray-100"
                  placeholder="Enter your display name"
                />
                <p className="text-xs text-gray-500 mt-1">
                  This is how you'll be addressed throughout the app
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-100">
                <Bell className="w-5 h-5" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-gray-300">Daily Habit Reminders</Label>
                  <p className="text-sm text-gray-500">
                    Get reminded to complete your daily micro-habits (Coming Soon)
                  </p>
                </div>
                <Switch
                  checked={dailyReminders}
                  onCheckedChange={setDailyReminders}
                />
              </div>
            </CardContent>
          </Card>

          {/* Stats Summary */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-100">Your Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gray-750 rounded-lg">
                  <p className="text-2xl font-bold text-blue-400">{profile?.currentStreak || 0}</p>
                  <p className="text-sm text-gray-400">Current Streak</p>
                </div>
                <div className="text-center p-4 bg-gray-750 rounded-lg">
                  <p className="text-2xl font-bold text-purple-400">{profile?.bestStreak || 0}</p>
                  <p className="text-sm text-gray-400">Best Streak</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? "Saving..." : "Save Settings"}
          </Button>
        </div>
      </div>
    </div>
  );
}