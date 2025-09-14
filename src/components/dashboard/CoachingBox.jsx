import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { MessageSquare, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

const COACHING_QUOTES = [
  "Quit your whining. You survived dial-up internet, you can handle 5 pushups.",
  "Your fingers hurt? Well now your back's gonna hurt… because you've been sitting all day.",
  "Gen X didn't need participation trophies, and neither do you. Get moving.",
  "You remember when MTV actually played music? Those were the days. Now get off your butt.",
  "Less Netflix, more sweat. Your couch isn't going anywhere.",
  "You've been complaining about your back for 20 years. Time to do something about it.",
  "Remember when phones stayed on the wall? Now make your body move like it used to.",
  "Stop acting like you're too old. Madonna's still touring. You can do jumping jacks.",
  "You survived the 80s fashion trends. A little exercise won't kill you.",
  "Channel your inner Brat Pack energy. They were cool AND active."
];

export default function CoachingBox() {
  const [currentQuote, setCurrentQuote] = useState(0);

  const rotateQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % COACHING_QUOTES.length);
  };

  useEffect(() => {
    const interval = setInterval(rotateQuote, 30000); // Rotate every 30 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border-purple-700/50">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-purple-600/20 rounded-full flex items-center justify-center flex-shrink-0">
            <MessageSquare className="w-5 h-5 text-purple-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-purple-300 mb-2">Gen X Coach Says:</h3>
            <p className="text-gray-300 text-sm leading-relaxed italic">
              "{COACHING_QUOTES[currentQuote]}"
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={rotateQuote}
            className="text-purple-400 hover:text-purple-300 hover:bg-purple-900/30"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}