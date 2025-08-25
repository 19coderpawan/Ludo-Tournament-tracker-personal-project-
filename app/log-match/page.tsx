"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Confetti } from "@/components/ui/confetti"
import { FloatingElements } from "@/components/ui/floating-elements"
import { Trophy, ArrowLeft, Users, CheckCircle, Sparkles, Bot, GamepadIcon } from "lucide-react"
import Link from "next/link"

export default function UpdateStatsPage() {
  const [selectedPlayer, setSelectedPlayer] = useState("")
  const [selectedTournament, setSelectedTournament] = useState("bot")
  const [totalMatches, setTotalMatches] = useState("")
  const [totalLosses, setTotalLosses] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [currentStats, setCurrentStats] = useState({
    bot: {
      monu: { matches: 30, losses: 7 },
      sudha: { matches: 35, losses: 8 },
      ashish: { matches: 40, losses: 10 },
      pawan: { matches: 40, losses: 13 },
    },
    cousins: {
      monu: { matches: 12, losses: 2 },
      sudha: { matches: 12, losses: 3 },
      ashish: { matches: 12, losses: 4 },
      pawan: { matches: 12, losses: 3 },
    },
  })

  const cousins = [
    { id: 1, name: "Monu", avatar: "🎯" },
    { id: 2, name: "Sudha", avatar: "🎲" },
    { id: 3, name: "Ashish", avatar: "🎪" },
    { id: 4, name: "Pawan", avatar: "🎨" },
  ]

  useEffect(() => {
    const savedStats = localStorage.getItem("ludoTournamentStats")
    if (savedStats) {
      try {
        const parsedStats = JSON.parse(savedStats)
        setCurrentStats(parsedStats)
      } catch (error) {
        console.log("[v0] Error parsing saved stats:", error)
      }
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedPlayer || !totalMatches || !totalLosses) return

    setIsSubmitting(true)

    const selectedCousin = cousins.find((c) => c.id.toString() === selectedPlayer)
    const playerName = selectedCousin?.name.toLowerCase()

    if (playerName) {
      const updatedStats = {
        ...currentStats,
        [selectedTournament]: {
          ...currentStats[selectedTournament as keyof typeof currentStats],
          [playerName]: {
            matches: Number.parseInt(totalMatches),
            losses: Number.parseInt(totalLosses),
          },
        },
      }

      localStorage.setItem("ludoTournamentStats", JSON.stringify(updatedStats))
      setCurrentStats(updatedStats)
    }

    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSuccess(true)
    setShowConfetti(true)

    setTimeout(() => {
      setSelectedPlayer("")
      setTotalMatches("")
      setTotalLosses("")
      setIsSuccess(false)
    }, 3000)
  }

  const getPlayerById = (id: string) => cousins.find((c) => c.id.toString() === id)

  useEffect(() => {
    const handleResizeObserverError = (e: ErrorEvent) => {
      if (e.message.includes("ResizeObserver loop")) {
        e.preventDefault()
        e.stopPropagation()
      }
    }

    window.addEventListener("error", handleResizeObserverError)
    return () => window.removeEventListener("error", handleResizeObserverError)
  }, [])

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-card to-background flex items-center justify-center relative">
        <FloatingElements />
        <Confetti active={showConfetti} onComplete={() => setShowConfetti(false)} />
        <Card className="w-full max-w-md mx-4 animate-in zoom-in-50 duration-500">
          <CardContent className="pt-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <Sparkles className="w-6 h-6 text-yellow-500 mx-auto mb-2 animate-spin" />
            <h2 className="font-serif font-bold text-2xl mb-2 animate-pulse">Stats Updated!</h2>
            <p className="text-muted-foreground mb-6">
              {getPlayerById(selectedPlayer)?.name}'s statistics have been updated successfully.
            </p>
            <div className="flex gap-3">
              <Link href="/" className="flex-1">
                <Button variant="outline" className="w-full bg-transparent transition-colors duration-300">
                  Back to Home
                </Button>
              </Link>
              <Link href="/rankings" className="flex-1">
                <Button className="w-full transition-colors duration-300">View Rankings</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background relative">
      <div className="fixed inset-0 pointer-events-none">
        <FloatingElements />
      </div>

      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="transition-colors duration-300">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="font-serif font-bold text-2xl text-foreground">Update Player Stats</h1>
                <p className="text-sm text-muted-foreground">Update total matches and losses for tournament rankings</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="font-serif flex items-center gap-2">
                <Trophy className="w-6 h-6 text-primary animate-pulse" />
                Update Statistics
              </CardTitle>
              <CardDescription>Update player matches and losses for tournament rankings</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <Tabs value={selectedTournament} onValueChange={setSelectedTournament} className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="bot" className="flex items-center gap-2">
                      <Bot className="w-4 h-4" />
                      vs Computer
                    </TabsTrigger>
                    <TabsTrigger value="cousins" className="flex items-center gap-2">
                      <GamepadIcon className="w-4 h-4" />
                      4-Player Games
                    </TabsTrigger>
                  </TabsList>
                </Tabs>

                <div className="space-y-2">
                  <Label htmlFor="player" className="text-sm font-medium">
                    Select Player
                  </Label>
                  <Select value={selectedPlayer} onValueChange={setSelectedPlayer}>
                    <SelectTrigger className="transition-colors duration-300">
                      <SelectValue placeholder="Choose a player to update" />
                    </SelectTrigger>
                    <SelectContent>
                      {cousins.map((cousin) => (
                        <SelectItem key={cousin.id} value={cousin.id.toString()}>
                          <div className="flex items-center gap-2">
                            <span>{cousin.avatar}</span>
                            <span>{cousin.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedPlayer && (
                  <div className="p-4 bg-muted/50 rounded-lg animate-in slide-in-from-top-2 duration-500">
                    <p className="text-sm font-medium mb-2">Current Stats:</p>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-primary">
                          {(() => {
                            const selectedCousin = cousins.find((c) => c.id.toString() === selectedPlayer)
                            const playerName = selectedCousin?.name.toLowerCase()
                            const playerData = playerName
                              ? currentStats[selectedTournament as keyof typeof currentStats]?.[
                                  playerName as keyof typeof currentStats.bot
                                ]
                              : null
                            return playerData?.matches || 0
                          })()}
                        </p>
                        <p className="text-xs text-muted-foreground">Total Matches</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-red-600">
                          {(() => {
                            const selectedCousin = cousins.find((c) => c.id.toString() === selectedPlayer)
                            const playerName = selectedCousin?.name.toLowerCase()
                            const playerData = playerName
                              ? currentStats[selectedTournament as keyof typeof currentStats]?.[
                                  playerName as keyof typeof currentStats.bot
                                ]
                              : null
                            return playerData?.losses || 0
                          })()}
                        </p>
                        <p className="text-xs text-muted-foreground">Total Losses</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="matches" className="text-sm font-medium">
                    Total Matches Played
                  </Label>
                  <Input
                    id="matches"
                    type="number"
                    min="0"
                    value={totalMatches}
                    onChange={(e) => setTotalMatches(e.target.value)}
                    placeholder="Enter total matches"
                    className="transition-colors duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="losses" className="text-sm font-medium">
                    Total Losses
                  </Label>
                  <Input
                    id="losses"
                    type="number"
                    min="0"
                    max={totalMatches || undefined}
                    value={totalLosses}
                    onChange={(e) => setTotalLosses(e.target.value)}
                    placeholder="Enter total losses"
                    className="transition-colors duration-300"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 transition-colors duration-300 group"
                  disabled={!selectedPlayer || !totalMatches || !totalLosses || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                      Updating Stats...
                    </>
                  ) : (
                    <>
                      <Trophy className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                      Update Statistics
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="font-serif flex items-center gap-2">
                <Users className="w-6 h-6 text-accent animate-pulse" />
                Current Tournament Stats
              </CardTitle>
              <CardDescription>Overview of all player statistics</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={selectedTournament} onValueChange={setSelectedTournament} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="bot">vs Computer</TabsTrigger>
                  <TabsTrigger value="cousins">4-Player Games</TabsTrigger>
                </TabsList>

                <TabsContent value="bot" className="space-y-4">
                  {cousins.map((cousin, index) => {
                    const playerData = currentStats.bot[cousin.name.toLowerCase() as keyof typeof currentStats.bot]
                    const matches = playerData?.matches || 0
                    const losses = playerData?.losses || 0
                    const winRate = matches > 0 ? (((matches - losses) / matches) * 100).toFixed(1) : "0.0"

                    return (
                      <div
                        key={cousin.id}
                        className="p-4 rounded-lg border bg-card hover:bg-muted/30 transition-colors duration-300"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{cousin.avatar}</span>
                            <div>
                              <p className="font-medium">{cousin.name}</p>
                              <p className="text-sm text-muted-foreground">Win Rate: {winRate}%</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold">{matches}</p>
                            <p className="text-sm text-muted-foreground">matches</p>
                            <p className="text-sm text-red-600">{losses} losses</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </TabsContent>

                <TabsContent value="cousins" className="space-y-4">
                  {cousins.map((cousin, index) => {
                    const playerData =
                      currentStats.cousins[cousin.name.toLowerCase() as keyof typeof currentStats.cousins]
                    const losses = playerData?.losses || 0
                    const matches = playerData?.matches || 12 // Default to 12 for cousins tournament
                    const winRate = matches > 0 ? (((matches - losses) / matches) * 100).toFixed(1) : "0.0"

                    return (
                      <div
                        key={cousin.id}
                        className="p-4 rounded-lg border bg-card hover:bg-muted/30 transition-colors duration-300"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{cousin.avatar}</span>
                            <div>
                              <p className="font-medium">{cousin.name}</p>
                              <p className="text-sm text-muted-foreground">Win Rate: {winRate}%</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold">{matches}</p>
                            <p className="text-sm text-muted-foreground">matches</p>
                            <p className="text-sm text-red-600">{losses} losses</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
