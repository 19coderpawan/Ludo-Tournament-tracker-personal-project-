"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Confetti } from "@/components/ui/confetti"
import { DiceAnimation } from "@/components/ui/dice-animation"
import { FloatingElements } from "@/components/ui/floating-elements"
import { Trophy, Crown, Users, TrendingUp, Calendar, Sparkles, Bot } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [showConfetti, setShowConfetti] = useState(false)
  const [isDiceRolling, setIsDiceRolling] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  const [tournaments, setTournaments] = useState({
    vsBot: {
      name: "vs Computer Tournament",
      players: [
        { id: 1, name: "Monu", avatar: "🎯", matches: 30, losses: 7, winRate: 76.7 },
        { id: 2, name: "Sudha", avatar: "🎲", matches: 35, losses: 8, winRate: 77.1 },
        { id: 3, name: "Ashish", avatar: "🎪", matches: 40, losses: 10, winRate: 75.0 },
        { id: 4, name: "Pawan", avatar: "🎨", matches: 40, losses: 13, winRate: 67.5 },
      ],
    },
    fourPlayer: {
      name: "4-Player Tournament",
      totalMatches: 12,
      players: [
        { id: 1, name: "Monu", avatar: "🎯", losses: 2, winRate: 83.3 },
        { id: 2, name: "Sudha", avatar: "🎲", losses: 3, winRate: 75.0 },
        { id: 3, name: "Ashish", avatar: "🎪", losses: 4, winRate: 66.7 },
        { id: 4, name: "Pawan", avatar: "🎨", losses: 3, winRate: 75.0 },
      ],
    },
  })

  const calculateOverallRankings = () => {
    const players = tournaments.vsBot.players.map((player) => {
      const fourPlayerData = tournaments.fourPlayer.players.find((p) => p.id === player.id)
      const totalLosses = player.losses + (fourPlayerData?.losses || 0)
      const totalMatches = player.matches + tournaments.fourPlayer.totalMatches
      const overallWinRate = ((totalMatches - totalLosses) / totalMatches) * 100

      return {
        ...player,
        totalLosses,
        totalMatches,
        overallWinRate,
        fourPlayerLosses: fourPlayerData?.losses || 0,
      }
    })

    // Sort by minimum losses first, then by win rate
    return players
      .sort((a, b) => {
        if (a.totalLosses !== b.totalLosses) {
          return a.totalLosses - b.totalLosses
        }
        return b.overallWinRate - a.overallWinRate
      })
      .map((player, index) => ({ ...player, rank: index + 1 }))
  }

  const rankedPlayers = calculateOverallRankings()

  const recentMatches = [
    { winner: "Monu", tournament: "vs Bot", date: "2 hours ago" },
    { winner: "Sudha", tournament: "4-Player", date: "1 day ago" },
    { winner: "Ashish", tournament: "vs Bot", date: "2 days ago" },
  ]

  useEffect(() => {
    setIsLoaded(true)

    const savedStats = localStorage.getItem("ludoTournamentStats")
    if (savedStats) {
      try {
        const parsedStats = JSON.parse(savedStats)

        const updatedTournaments = {
          vsBot: {
            name: "vs Computer Tournament",
            players: [
              {
                id: 1,
                name: "Monu",
                avatar: "🎯",
                matches: parsedStats.bot.monu?.matches || parsedStats.bot.alex?.matches || 30,
                losses: parsedStats.bot.monu?.losses || parsedStats.bot.alex?.losses || 7,
                winRate: Math.round(
                  (((parsedStats.bot.monu?.matches || parsedStats.bot.alex?.matches || 30) -
                    (parsedStats.bot.monu?.losses || parsedStats.bot.alex?.losses || 7)) /
                    (parsedStats.bot.monu?.matches || parsedStats.bot.alex?.matches || 30)) *
                    100,
                ),
              },
              {
                id: 2,
                name: "Sudha",
                avatar: "🎲",
                matches: parsedStats.bot.sudha?.matches || parsedStats.bot.sam?.matches || 35,
                losses: parsedStats.bot.sudha?.losses || parsedStats.bot.sam?.losses || 8,
                winRate: Math.round(
                  (((parsedStats.bot.sudha?.matches || parsedStats.bot.sam?.matches || 35) -
                    (parsedStats.bot.sudha?.losses || parsedStats.bot.sam?.losses || 8)) /
                    (parsedStats.bot.sudha?.matches || parsedStats.bot.sam?.matches || 35)) *
                    100,
                ),
              },
              {
                id: 3,
                name: "Ashish",
                avatar: "🎪",
                matches: parsedStats.bot.ashish?.matches || parsedStats.bot.jordan?.matches || 40,
                losses: parsedStats.bot.ashish?.losses || parsedStats.bot.jordan?.losses || 10,
                winRate: Math.round(
                  (((parsedStats.bot.ashish?.matches || parsedStats.bot.jordan?.matches || 40) -
                    (parsedStats.bot.ashish?.losses || parsedStats.bot.jordan?.losses || 10)) /
                    (parsedStats.bot.ashish?.matches || parsedStats.bot.jordan?.matches || 40)) *
                    100,
                ),
              },
              {
                id: 4,
                name: "Pawan",
                avatar: "🎨",
                matches: parsedStats.bot.pawan?.matches || parsedStats.bot.casey?.matches || 40,
                losses: parsedStats.bot.pawan?.losses || parsedStats.bot.casey?.losses || 13,
                winRate: Math.round(
                  (((parsedStats.bot.pawan?.matches || parsedStats.bot.casey?.matches || 40) -
                    (parsedStats.bot.pawan?.losses || parsedStats.bot.casey?.losses || 13)) /
                    (parsedStats.bot.pawan?.matches || parsedStats.bot.casey?.matches || 40)) *
                    100,
                ),
              },
            ],
          },
          fourPlayer: {
            name: "4-Player Tournament",
            totalMatches: parsedStats.cousins.monu?.matches || parsedStats.cousins.alex?.matches || 12,
            players: [
              {
                id: 1,
                name: "Monu",
                avatar: "🎯",
                losses: parsedStats.cousins.monu?.losses || parsedStats.cousins.alex?.losses || 2,
                winRate: Math.round(
                  (((parsedStats.cousins.monu?.matches || parsedStats.cousins.alex?.matches || 12) -
                    (parsedStats.cousins.monu?.losses || parsedStats.cousins.alex?.losses || 2)) /
                    (parsedStats.cousins.monu?.matches || parsedStats.cousins.alex?.matches || 12)) *
                    100,
                ),
              },
              {
                id: 2,
                name: "Sudha",
                avatar: "🎲",
                losses: parsedStats.cousins.sudha?.losses || parsedStats.cousins.sam?.losses || 3,
                winRate: Math.round(
                  (((parsedStats.cousins.sudha?.matches || parsedStats.cousins.sam?.matches || 12) -
                    (parsedStats.cousins.sudha?.losses || parsedStats.cousins.sam?.losses || 3)) /
                    (parsedStats.cousins.sudha?.matches || parsedStats.cousins.sam?.matches || 12)) *
                    100,
                ),
              },
              {
                id: 3,
                name: "Ashish",
                avatar: "🎪",
                losses: parsedStats.cousins.ashish?.losses || parsedStats.cousins.jordan?.losses || 4,
                winRate: Math.round(
                  (((parsedStats.cousins.ashish?.matches || parsedStats.cousins.jordan?.matches || 12) -
                    (parsedStats.cousins.ashish?.losses || parsedStats.cousins.jordan?.losses || 4)) /
                    (parsedStats.cousins.ashish?.matches || parsedStats.cousins.jordan?.matches || 12)) *
                    100,
                ),
              },
              {
                id: 4,
                name: "Pawan",
                avatar: "🎨",
                losses: parsedStats.cousins.pawan?.losses || parsedStats.cousins.casey?.losses || 3,
                winRate: Math.round(
                  (((parsedStats.cousins.pawan?.matches || parsedStats.cousins.casey?.matches || 12) -
                    (parsedStats.cousins.pawan?.losses || parsedStats.cousins.casey?.losses || 3)) /
                    (parsedStats.cousins.pawan?.matches || parsedStats.cousins.casey?.matches || 12)) *
                    100,
                ),
              },
            ],
          },
        }

        setTournaments(updatedTournaments)
      } catch (error) {
        console.log("[v0] Error parsing saved stats:", error)
      }
    }

    // Show confetti on page load to celebrate
    const timer = setTimeout(() => {
      setShowConfetti(true)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleDiceClick = () => {
    setIsDiceRolling(true)
  }

  const handleDiceComplete = () => {
    setIsDiceRolling(false)
    setShowConfetti(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background relative">
      <FloatingElements />
      <Confetti active={showConfetti} onComplete={() => setShowConfetti(false)} />

      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300"
                onClick={handleDiceClick}
              >
                <DiceAnimation
                  isRolling={isDiceRolling}
                  onComplete={handleDiceComplete}
                  className="w-6 h-6 text-primary-foreground"
                />
              </div>
              <div>
                <h1 className="font-serif font-bold text-xl text-foreground">Ludo Champions</h1>
                <p className="text-sm text-muted-foreground">Family Tournament 2025</p>
              </div>
            </div>
            <Link href="/log-match">
              <Button className="bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300 group">
                <Trophy className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                Update Stats
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 relative z-10">
        <div className="container mx-auto text-center">
          <div className="mb-8">
            <h2
              className={`font-serif font-bold text-4xl md:text-6xl text-foreground mb-4 transition-all duration-1000 ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              The Ultimate Ludo
              <span className="text-primary block relative">
                Championship
                <Sparkles className="absolute -top-2 -right-8 w-8 h-8 text-yellow-500 animate-pulse" />
              </span>
            </h2>
            <p
              className={`text-lg text-muted-foreground max-w-2xl mx-auto transition-all duration-1000 delay-300 ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              Four cousins competing in two epic tournaments: vs Computer and 4-Player battles. Track every victory and
              crown the ultimate champion!
            </p>
          </div>

          {/* Player Avatars */}
          <div
            className={`flex justify-center gap-6 mb-12 transition-all duration-1000 delay-500 ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            {rankedPlayers.map((player, index) => (
              <div key={player.id} className="relative group">
                <div
                  className={`w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl transform transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 ${player.rank === 1 ? "ring-4 ring-yellow-400 shadow-lg animate-pulse" : ""}`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {player.avatar}
                  {player.rank === 1 && (
                    <Crown className="absolute -top-2 -right-2 w-6 h-6 text-yellow-500 animate-bounce" />
                  )}
                </div>
                <p className="mt-2 font-medium text-sm transition-all duration-300 group-hover:text-primary">
                  {player.name}
                </p>
                <Badge
                  variant={player.rank === 1 ? "default" : "secondary"}
                  className={`mt-1 transition-all duration-300 group-hover:scale-110 ${player.rank === 1 ? "animate-pulse" : ""}`}
                >
                  #{player.rank}
                </Badge>
              </div>
            ))}
          </div>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-700 ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <Link href="/rankings">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300 group"
              >
                <TrendingUp className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                View Rankings
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="hover:scale-105 transition-all duration-300 group bg-transparent"
            >
              <Calendar className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Tournament History
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-12 px-4 bg-muted/30 relative z-10">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="text-center hover:scale-105 transition-all duration-300 hover:shadow-lg group">
              <CardHeader>
                <CardTitle className="font-serif text-2xl text-primary group-hover:animate-pulse">
                  {tournaments.vsBot.players.reduce((sum, p) => sum + p.matches, 0)}
                </CardTitle>
                <CardDescription>vs Computer Matches</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center hover:scale-105 transition-all duration-300 hover:shadow-lg group">
              <CardHeader>
                <CardTitle className="font-serif text-2xl text-accent group-hover:animate-pulse">
                  {tournaments.fourPlayer.totalMatches}
                </CardTitle>
                <CardDescription>4-Player Matches</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center hover:scale-105 transition-all duration-300 hover:shadow-lg group">
              <CardHeader>
                <CardTitle className="font-serif text-2xl text-primary group-hover:animate-pulse">2</CardTitle>
                <CardDescription>Active Tournaments</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center hover:scale-105 transition-all duration-300 hover:shadow-lg group">
              <CardHeader>
                <CardTitle className="font-serif text-2xl text-accent group-hover:animate-pulse">4</CardTitle>
                <CardDescription>Active Players</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Current Leaderboard Preview */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="font-serif flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary animate-pulse" />
                  Overall Rankings
                </CardTitle>
                <CardDescription>Combined tournament standings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rankedPlayers.map((player, index) => (
                    <div
                      key={player.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all duration-300 hover:scale-102 group"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-lg transition-all duration-300 group-hover:scale-110 ${index === 0 ? "bg-yellow-100 text-yellow-800 animate-pulse" : "bg-gray-100 text-gray-600"}`}
                        >
                          {player.avatar}
                        </div>
                        <div>
                          <p className="font-medium group-hover:text-primary transition-colors duration-300">
                            {player.name}
                          </p>
                          <p className="text-sm text-muted-foreground">{player.totalLosses} total losses</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge
                          variant={index === 0 ? "default" : "secondary"}
                          className="group-hover:scale-110 transition-transform duration-300"
                        >
                          #{player.rank}
                        </Badge>
                        <p className="text-sm mt-1 text-muted-foreground">
                          {player.overallWinRate.toFixed(1)}% win rate
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tournament Overview */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="font-serif flex items-center gap-2">
                  <Users className="w-5 h-5 text-accent animate-pulse" />
                  Tournament Overview
                </CardTitle>
                <CardDescription>Active competitions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all duration-300 hover:scale-102 group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Bot className="w-4 h-4 text-primary" />
                        <span className="font-medium">vs Computer</span>
                      </div>
                      <Badge variant="outline">Individual</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {tournaments.vsBot.players.reduce((sum, p) => sum + p.matches, 0)} total matches played
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-all duration-300 hover:scale-102 group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-accent" />
                        <span className="font-medium">4-Player Games</span>
                      </div>
                      <Badge variant="outline">Group</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {tournaments.fourPlayer.totalMatches} matches completed
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4 bg-transparent hover:scale-105 transition-all duration-300 group"
                >
                  <span className="group-hover:animate-pulse">View Detailed Stats</span>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-card/50 relative z-10">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground hover:text-primary transition-colors duration-300 cursor-default">
            May the best cousin win! 🎲
          </p>
        </div>
      </footer>
    </div>
  )
}
