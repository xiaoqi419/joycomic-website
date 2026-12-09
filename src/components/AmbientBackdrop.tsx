export function AmbientBackdrop() {
  return (
    <>
      <div id="scroll-progress" className="scroll-progress" aria-hidden="true" />
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-orb ambient-orb--a" />
        <div className="ambient-orb ambient-orb--b" />
      </div>
      <div className="grain-overlay" aria-hidden="true" />
    </>
  );
}
