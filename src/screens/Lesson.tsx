export function LessonPlaceholder({ onBack }: { onBack: () => void }) {
  return (
    <main className="screen map-screen">
      <button type="button" className="back-btn" onClick={onBack}>← Back</button>
      <div className="section-title">Lesson (Coming in Phase 3)</div>
    </main>
  );
}
