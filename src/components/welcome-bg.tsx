

export function WelcomeBg() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <video
        className="w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/BG_for_site_1.webm" type="video/webm" />
      </video>
    </div>
  );
}