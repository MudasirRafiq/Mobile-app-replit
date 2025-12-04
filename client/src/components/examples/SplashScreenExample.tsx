import SplashScreen from "../SplashScreen";

export default function SplashScreenExample() {
  return (
    <div className="w-[375px] h-[700px] rounded-2xl overflow-hidden">
      <SplashScreen
        onGetStarted={() => console.log("Get Started clicked")}
        onSignIn={() => console.log("Sign In clicked")}
      />
    </div>
  );
}
