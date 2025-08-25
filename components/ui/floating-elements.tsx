"use client"

export function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating dice */}
      <div
        className="absolute top-20 left-10 text-4xl opacity-10 animate-bounce"
        style={{ animationDelay: "0s", animationDuration: "3s" }}
      >
        🎲
      </div>
      <div
        className="absolute top-40 right-20 text-3xl opacity-10 animate-bounce"
        style={{ animationDelay: "1s", animationDuration: "4s" }}
      >
        🎯
      </div>
      <div
        className="absolute bottom-40 left-20 text-5xl opacity-10 animate-bounce"
        style={{ animationDelay: "2s", animationDuration: "3.5s" }}
      >
        🎪
      </div>
      <div
        className="absolute bottom-20 right-10 text-3xl opacity-10 animate-bounce"
        style={{ animationDelay: "0.5s", animationDuration: "4.5s" }}
      >
        🎨
      </div>

      {/* Floating game pieces */}
      <div
        className="absolute top-60 left-1/4 w-4 h-4 bg-primary/20 rounded-full animate-pulse"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="absolute top-80 right-1/3 w-3 h-3 bg-accent/20 rounded-full animate-pulse"
        style={{ animationDelay: "2.5s" }}
      />
      <div
        className="absolute bottom-60 left-1/3 w-5 h-5 bg-primary/20 rounded-full animate-pulse"
        style={{ animationDelay: "0.8s" }}
      />
    </div>
  )
}
