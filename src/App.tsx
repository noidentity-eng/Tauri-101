import { useState, useEffect } from "react"
import { getCurrentWindow } from "@tauri-apps/api/window"
import "./App.css"

function App() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: true,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      getCurrentWindow().startDragging()
    }
  }

  return (
    <div
      className="w-full h-full flex items-center justify-center bg-transparent"
      onMouseDown={handleMouseDown}
    >
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-6 text-center cursor-move">
        <div className="text-3xl font-bold text-gray-800 mb-2">
          {formatTime(time)}
        </div>
        <div className="text-sm text-gray-600">{formatDate(time)}</div>
      </div>
    </div>
  )
}

export default App
