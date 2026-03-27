import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PhoneFrame from "@/components/PhoneFrame";
import OnboardingScreen from "@/components/screens/OnboardingScreen";
import MuseumSelectScreen from "@/components/screens/MuseumSelectScreen";
import RouteScreen from "@/components/screens/RouteScreen";
import PlayerScreen from "@/components/screens/PlayerScreen";
import ProfileScreen from "@/components/screens/ProfileScreen";

export type Screen = "onboarding" | "museums" | "route" | "player" | "profile";

const Index = () => {
  const [screen, setScreen] = useState<Screen>("onboarding");
  const [userData, setUserData] = useState({
    age: "",
    level: "beginner",
    prompt: "",
    museum: "",
    tiredMode: false,
  });

  return (
    <PhoneFrame>
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
          className="h-full"
        >
          {screen === "onboarding" && (
            <OnboardingScreen
              userData={userData}
              setUserData={setUserData}
              onNext={() => setScreen("museums")}
            />
          )}
          {screen === "museums" && (
            <MuseumSelectScreen
              onSelect={(museum) => {
                setUserData((p) => ({ ...p, museum }));
                setScreen("route");
              }}
              onBack={() => setScreen("onboarding")}
            />
          )}
          {screen === "route" && (
            <RouteScreen
              museum={userData.museum}
              onStart={() => setScreen("player")}
              onBack={() => setScreen("museums")}
            />
          )}
          {screen === "player" && (
            <PlayerScreen
              tiredMode={userData.tiredMode}
              onTired={() => setUserData((p) => ({ ...p, tiredMode: true }))}
              onFinish={() => setScreen("profile")}
              onBack={() => setScreen("route")}
            />
          )}
          {screen === "profile" && (
            <ProfileScreen onRestart={() => setScreen("onboarding")} />
          )}
        </motion.div>
      </AnimatePresence>
    </PhoneFrame>
  );
};

export default Index;
