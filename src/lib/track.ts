export function track(
  kind: "chapter" | "plea" | "quiz" | "finale",
  question: string,
  answer: string
) {
  try {
    fetch("/api/answers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, question, answer }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Tracking must never break the experience.
  }
}
