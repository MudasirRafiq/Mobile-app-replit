import TopBar from "../TopBar";

export default function TopBarExample() {
  return (
    <div className="w-[375px]">
      <TopBar
        title="MedHire"
        initials="JD"
        onMenuClick={() => console.log("Menu clicked")}
        onNotificationClick={() => console.log("Notifications clicked")}
        onAvatarClick={() => console.log("Avatar clicked")}
      />
    </div>
  );
}
