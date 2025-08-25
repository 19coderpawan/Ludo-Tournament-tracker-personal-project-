"use client"

import { useState, useEffect } from "react"
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6 } from "lucide-react"

interface DiceAnimationProps {
  isRolling: boolean
  finalValue?: number
  onComplete?: () => void
  className?: string
}

const diceIcons = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6]

export function DiceAnimation({ isRolling, finalValue = 1, onComplete, className = "" }: DiceAnimationProps) {
  const [currentValue, setCurrentValue] = useState(1)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isRolling) {
      setIsAnimating(true)
      const interval = setInterval(() => {
        setCurrentValue(Math.floor(Math.random() * 6) + 1)
      }, 100)

      const timeout = setTimeout(() => {
        clearInterval(interval)
        setCurrentValue(finalValue)
        setIsAnimating(false)
        onComplete?.()
      }, 1500)

      return () => {
        clearInterval(interval)
        clearTimeout(timeout)
      }
    }
  }, [isRolling, finalValue, onComplete])

  const DiceIcon = diceIcons[currentValue - 1]

  return (
    <div className={`${className} ${isAnimating ? "animate-spin" : ""} transition-all duration-300`}>
      <DiceIcon className="w-full h-full" />
    </div>
  )
}
