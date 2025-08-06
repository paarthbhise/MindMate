import { useState, useEffect } from "react";
import { Route, Switch } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getUserProfile } from "@/lib/userProfile";

import Navbar from "@/components/Navbar";
import WelcomeSetup from "@/components/WelcomeSetup";
import NotificationManager from "@/components/NotificationManager";
import Home from "@/pages/Home";
import Chat from "@/pages/Chat";
import Mood from "@/pages/Mood";
import Resources from "@/pages/Resources";
import Profile from "@/pages/Profile";
import NotFound from "@/pages/not-found";

function App() {
  const [userProfile, setUserProfile] = useState(getUserProfile());
  const [showWelcome, setShowWelcome] = useState(!userProfile);

  const handleWelcomeComplete = (name: string) => {
    setUserProfile(getUserProfile());
    setShowWelcome(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 ease-in-out">
          {showWelcome && <WelcomeSetup onComplete={handleWelcomeComplete} />}
          
          <Navbar />
          <main className="transition-all duration-300 ease-in-out">
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/chat" component={Chat} />
              <Route path="/mood" component={Mood} />
              <Route path="/resources" component={Resources} />
              <Route path="/profile" component={Profile} />
              <Route component={NotFound} />
            </Switch>
          </main>
          
          <NotificationManager />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
