"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import MobileWelcomeScreen from "@/components/mobile-welcome-screen"
import MobileServicesScreen from "@/components/mobile-services-screen"

export default function MobilePage() {
  const [currentScreen, setCurrentScreen] = useState<"welcome" | "services">("welcome")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex gap-2 bg-white rounded-full p-1 shadow-lg">
          <Button
            variant={currentScreen === "welcome" ? "default" : "ghost"}
            size="sm"
            onClick={() => setCurrentScreen("welcome")}
            className="rounded-full font-sans"
            style={currentScreen === "welcome" ? { backgroundColor: "#5D4E75" } : {}}
          >
            Welcome
          </Button>
          <Button
            variant={currentScreen === "services" ? "default" : "ghost"}
            size="sm"
            onClick={() => setCurrentScreen("services")}
            className="rounded-full font-sans"
            style={currentScreen === "services" ? { backgroundColor: "#5D4E75" } : {}}
          >
            Services
          </Button>
        </div>
      </div>

      {/* Screen Content */}
      <div className="pt-16">
        {currentScreen === "welcome" && <MobileWelcomeScreen />}
        {currentScreen === "services" && <MobileServicesScreen />}
      </div>
    </div>
  )
}
