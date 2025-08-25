"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FloatingElements } from "@/components/ui/floating-elements"
import { Trophy, Crown, ArrowLeft, Medal, Target, Sparkles, Bot, Users } from "lucide-react"
import Link from "next/link"
import sudha from '../avatars/sudha.jpeg'

export default function RankingsPage() {
  const [vsBotTournament, setVsBotTournament] = useState([
    {
      id: 1,
      name: "Monu",
      avatar:sudha,
      matches: 30,
      losses: 7,
      wins: 23,
      rank: 1,
      winRate: 77,
    },
    {
      id: 2,
      name: "Sudha",
      avatar: "🎲",
      matches: 35,
      losses: 8,
      wins: 27,
      rank: 2,
      winRate: 77,
    },
    {
      id: 3,
      name: "Ashish",
      avatar: "🎪",
      matches: 40,
      losses: 10,
      wins: 30,
      rank: 3,
      winRate: 75,
    },
    {
      id: 4,
      name: "Pawan",
      avatar: "🎨",
      matches: 40,
      losses: 13,
      wins: 27,
      rank: 4,
      winRate: 68,
    },
  ])

  const [fourPlayerTournament, setFourPlayerTournament] = useState([
    {
      id: 1,
      name: "Monu",
      avatar: "🎯",
      matches: 12,
      losses: 2,
      wins: 10,
      rank: 1,
      winRate: 83,
    },
    {
      id: 2,
      name: "Sudha",
      avatar: "🎲",
      matches: 12,
      losses: 3,
      wins: 9,
      rank: 2,
      winRate: 75,
    },
    {
      id: 3,
      name: "Ashish",
      avatar: "🎪",
      matches: 12,
      losses: 4,
      wins: 8,
      rank: 3,
      winRate: 67,
    },
    {
      id: 4,
      name: "Pawan",
      avatar: "🎨",
      matches: 12,
      losses: 3,
      wins: 9,
      rank: 4,
      winRate: 75,
    },
  ])

  const [overallChampion, setOverallChampion] = useState({
    name: "Monu",
    avatar: "🎯",
    totalLosses: 9,
    totalMatches: 42,
    overallWinRate: 79,
  })

  const [tournamentStats, setTournamentStats] = useState({
    vsBotTotalMatches: 145,
    fourPlayerTotalMatches: 12,
  })

  useEffect(() => {
    const loadStats = () => {
      console.log("[v0] Loading stats from localStorage...")
      const savedStats = localStorage.getItem("ludoTournamentStats")
      console.log("[v0] Raw localStorage data:", savedStats)

      if (savedStats) {
        try {
          const parsedStats = JSON.parse(savedStats)
          console.log("[v0] Parsed stats:", parsedStats)

          // Update vs Bot tournament
          const updatedVsBotTournament = [
            {
              id: 1,
              name: "Monu",
              avatar: "🎯",
              matches: parsedStats.bot.monu?.matches || parsedStats.bot.alex?.matches || 30,
              losses: parsedStats.bot.monu?.losses || parsedStats.bot.alex?.losses || 7,
              wins:
                (parsedStats.bot.monu?.matches || parsedStats.bot.alex?.matches || 30) -
                (parsedStats.bot.monu?.losses || parsedStats.bot.alex?.losses || 7),
              rank: 1,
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
              wins:
                (parsedStats.bot.sudha?.matches || parsedStats.bot.sam?.matches || 35) -
                (parsedStats.bot.sudha?.losses || parsedStats.bot.sam?.losses || 8),
              rank: 2,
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
              wins:
                (parsedStats.bot.ashish?.matches || parsedStats.bot.jordan?.matches || 40) -
                (parsedStats.bot.ashish?.losses || parsedStats.bot.jordan?.losses || 10),
              rank: 3,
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
              wins:
                (parsedStats.bot.pawan?.matches || parsedStats.bot.casey?.matches || 40) -
                (parsedStats.bot.pawan?.losses || parsedStats.bot.casey?.losses || 13),
              rank: 4,
              winRate: Math.round(
                (((parsedStats.bot.pawan?.matches || parsedStats.bot.casey?.matches || 40) -
                  (parsedStats.bot.pawan?.losses || parsedStats.bot.casey?.losses || 13)) /
                  (parsedStats.bot.pawan?.matches || parsedStats.bot.casey?.matches || 40)) *
                  100,
              ),
            },
          ]

          // Sort by fewest losses, then by most matches played
          updatedVsBotTournament.sort((a, b) => {
            if (a.losses !== b.losses) return a.losses - b.losses
            return b.matches - a.matches
          })

          // Update ranks
          updatedVsBotTournament.forEach((player, index) => {
            player.rank = index + 1
          })

          console.log("[v0] Updated vs Bot tournament:", updatedVsBotTournament)
          setVsBotTournament(updatedVsBotTournament)

          // Update 4-player tournament
          const updatedFourPlayerTournament = [
            {
              id: 1,
              name: "Monu",
              avatar: "🎯",
              matches: parsedStats.cousins.monu?.matches || parsedStats.cousins.alex?.matches || 12,
              losses: parsedStats.cousins.monu?.losses || parsedStats.cousins.alex?.losses || 2,
              wins:
                (parsedStats.cousins.monu?.matches || parsedStats.cousins.alex?.matches || 12) -
                (parsedStats.cousins.monu?.losses || parsedStats.cousins.alex?.losses || 2),
              rank: 1,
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
              matches: parsedStats.cousins.sudha?.matches || parsedStats.cousins.sam?.matches || 12,
              losses: parsedStats.cousins.sudha?.losses || parsedStats.cousins.sam?.losses || 3,
              wins:
                (parsedStats.cousins.sudha?.matches || parsedStats.cousins.sam?.matches || 12) -
                (parsedStats.cousins.sudha?.losses || parsedStats.cousins.sam?.losses || 3),
              rank: 2,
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
              matches: parsedStats.cousins.ashish?.matches || parsedStats.cousins.jordan?.matches || 12,
              losses: parsedStats.cousins.ashish?.losses || parsedStats.cousins.jordan?.losses || 4,
              wins:
                (parsedStats.cousins.ashish?.matches || parsedStats.cousins.jordan?.matches || 12) -
                (parsedStats.cousins.ashish?.losses || parsedStats.cousins.jordan?.losses || 4),
              rank: 3,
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
              matches: parsedStats.cousins.pawan?.matches || parsedStats.cousins.casey?.matches || 12,
              losses: parsedStats.cousins.pawan?.losses || parsedStats.cousins.casey?.losses || 3,
              wins:
                (parsedStats.cousins.pawan?.matches || parsedStats.cousins.casey?.matches || 12) -
                (parsedStats.cousins.pawan?.losses || parsedStats.cousins.casey?.losses || 3),
              rank: 4,
              winRate: Math.round(
                (((parsedStats.cousins.pawan?.matches || parsedStats.cousins.casey?.matches || 12) -
                  (parsedStats.cousins.pawan?.losses || parsedStats.cousins.casey?.losses || 3)) /
                  (parsedStats.cousins.pawan?.matches || parsedStats.cousins.casey?.matches || 12)) *
                  100,
              ),
            },
          ]

          // Sort by fewest losses
          updatedFourPlayerTournament.sort((a, b) => a.losses - b.losses)

          // Update ranks
          updatedFourPlayerTournament.forEach((player, index) => {
            player.rank = index + 1
          })

          console.log("[v0] Updated 4-player tournament:", updatedFourPlayerTournament)
          setFourPlayerTournament(updatedFourPlayerTournament)

          const allPlayers = [
            {
              name: "Monu",
              avatar: "🎯",
              totalLosses:
                (parsedStats.bot.monu?.losses || parsedStats.bot.alex?.losses || 7) +
                (parsedStats.cousins.monu?.losses || parsedStats.cousins.alex?.losses || 2),
              totalMatches:
                (parsedStats.bot.monu?.matches || parsedStats.bot.alex?.matches || 30) +
                (parsedStats.cousins.monu?.matches || parsedStats.cousins.alex?.matches || 12),
            },
            {
              name: "Sudha",
              avatar: "🎲",
              totalLosses:
                (parsedStats.bot.sudha?.losses || parsedStats.bot.sam?.losses || 8) +
                (parsedStats.cousins.sudha?.losses || parsedStats.cousins.sam?.losses || 3),
              totalMatches:
                (parsedStats.bot.sudha?.matches || parsedStats.bot.sam?.matches || 35) +
                (parsedStats.cousins.sudha?.matches || parsedStats.cousins.sam?.matches || 12),
            },
            {
              name: "Ashish",
              avatar: "🎪",
              totalLosses:
                (parsedStats.bot.ashish?.losses || parsedStats.bot.jordan?.losses || 10) +
                (parsedStats.cousins.ashish?.losses || parsedStats.cousins.jordan?.losses || 4),
              totalMatches:
                (parsedStats.bot.ashish?.matches || parsedStats.bot.jordan?.matches || 40) +
                (parsedStats.cousins.ashish?.matches || parsedStats.cousins.jordan?.matches || 12),
            },
            {
              name: "Pawan",
              avatar: "🎨",
              totalLosses:
                (parsedStats.bot.pawan?.losses || parsedStats.bot.casey?.losses || 13) +
                (parsedStats.cousins.pawan?.losses || parsedStats.cousins.casey?.losses || 3),
              totalMatches:
                (parsedStats.bot.pawan?.matches || parsedStats.bot.casey?.matches || 40) +
                (parsedStats.cousins.pawan?.matches || parsedStats.cousins.casey?.matches || 12),
            },
          ]

          // Find overall champion (fewest total losses)
          const champion = allPlayers.reduce((prev, current) =>
            current.totalLosses < prev.totalLosses ? current : prev,
          )

          console.log("[v0] Overall champion:", champion)
          setOverallChampion({
            name: champion.name,
            avatar: champion.avatar,
            totalLosses: champion.totalLosses,
            totalMatches: champion.totalMatches,
            overallWinRate: Math.round(((champion.totalMatches - champion.totalLosses) / champion.totalMatches) * 100),
          })

          // Calculate tournament stats
          const vsBotTotal =
            (parsedStats.bot.monu?.matches || parsedStats.bot.alex?.matches || 30) +
            (parsedStats.bot.sudha?.matches || parsedStats.bot.sam?.matches || 35) +
            (parsedStats.bot.ashish?.matches || parsedStats.bot.jordan?.matches || 40) +
            (parsedStats.bot.pawan?.matches || parsedStats.bot.casey?.matches || 40)
          const fourPlayerTotal = parsedStats.cousins.monu?.matches || parsedStats.cousins.alex?.matches || 12

          console.log("[v0] Tournament stats:", { vsBotTotal, fourPlayerTotal })
          setTournamentStats({
            vsBotTotalMatches: vsBotTotal,
            fourPlayerTotalMatches: fourPlayerTotal,
          })
        } catch (error) {
          console.log("[v0] Error parsing saved stats:", error)
        }
      } else {
        console.log("[v0] No saved stats found in localStorage")
      }
    }

    loadStats()

    const handleFocus = () => {
      console.log("[v0] Window focused, reloading stats...")
      loadStats()
    }

    window.addEventListener("focus", handleFocus)

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "ludoTournamentStats") {
        console.log("[v0] localStorage changed, reloading stats...")
        loadStats()
      }
    }

    window.addEventListener("storage", handleStorageChange)

    return () => {
      window.removeEventListener("focus", handleFocus)
      window.removeEventListener("storage", handleStorageChange)
    }
  }, [])

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />
      default:
        return <Target className="w-6 h-6 text-muted-foreground" />
    }
  }

  const getWinRateColor = (winRate: number) => {
    if (winRate >= 70) return "text-green-600"
    if (winRate >= 50) return "text-yellow-600"
    return "text-red-600"
  }

  const renderTournamentRanking = (tournament: any[], title: string, icon: any, description: string) => (
    <Card className="mb-8 hover:shadow-lg transition-all duration-300">
      <CardHeader>
        <CardTitle className="font-serif flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {tournament.map((player, index) => (
            <div
              key={player.id}
              className={`p-6 rounded-xl border transition-all duration-500 hover:shadow-lg hover:scale-102 ${
                index === 0
                  ? "bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200 shadow-md animate-pulse"
                  : "bg-card hover:bg-muted/30"
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                {/* Player Info */}
                <div className="flex items-center gap-4 lg:min-w-0 lg:flex-1">
                  <div className="flex items-center gap-3">
                    <div className="relative hover:scale-110 transition-transform duration-300">
                      {getRankIcon(player.rank)}
                      {index === 0 && (
                        <Crown className="absolute -top-2 -right-2 w-4 h-4 text-yellow-500 animate-bounce" />
                      )}
                    </div>
                    <Badge
                      variant={index === 0 ? "default" : "secondary"}
                      className={`hover:scale-110 transition-transform duration-300 ${index === 0 ? "bg-yellow-500 hover:bg-yellow-600 animate-pulse" : ""}`}
                    >
                      #{player.rank}
                    </Badge>
                  </div>
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl hover:scale-110 transition-all duration-300 ${
                      index === 0 ? "ring-4 ring-yellow-400 shadow-lg animate-pulse" : ""
                    }`}
                  >
                    {player.avatar}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl hover:text-primary transition-colors duration-300">
                      {player.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{player.matches} matches played</p>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:min-w-0 lg:flex-1">
                  <div className="text-center hover:scale-110 transition-transform duration-300">
                    <p className="text-2xl font-bold text-primary">{player.wins}</p>
                    <p className="text-xs text-muted-foreground">Wins</p>
                  </div>
                  <div className="text-center hover:scale-110 transition-transform duration-300">
                    <p className="text-2xl font-bold text-red-600">{player.losses}</p>
                    <p className="text-xs text-muted-foreground">Losses</p>
                  </div>
                  <div className="text-center hover:scale-110 transition-transform duration-300">
                    <p className={`text-2xl font-bold ${getWinRateColor(player.winRate)}`}>{player.winRate}%</p>
                    <p className="text-xs text-muted-foreground">Win Rate</p>
                  </div>
                  <div className="text-center hover:scale-110 transition-transform duration-300">
                    <p className="text-2xl font-bold text-accent">{player.matches}</p>
                    <p className="text-xs text-muted-foreground">Total Games</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="lg:min-w-0 lg:flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Win Rate</span>
                    <span className="text-sm text-muted-foreground">{player.winRate}%</span>
                  </div>
                  <Progress
                    value={player.winRate}
                    className="h-3 hover:scale-105 transition-transform duration-300"
                    style={{
                      background: index === 0 ? "linear-gradient(to right, #fbbf24, #f97316)" : undefined,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background relative">
      <FloatingElements />

      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="hover:scale-105 transition-all duration-300">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="font-serif font-bold text-2xl text-foreground">Tournament Rankings</h1>
                <p className="text-sm text-muted-foreground">Two tournament leaderboards and player statistics</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Overall Champion Spotlight */}
        <div className="mb-12">
          <Card className="relative overflow-hidden bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200 hover:shadow-xl transition-all duration-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-100 rounded-full -translate-y-16 translate-x-16 opacity-50 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-orange-100 rounded-full translate-y-12 -translate-x-12 opacity-50 animate-pulse" />
            <Sparkles className="absolute top-4 right-4 w-6 h-6 text-yellow-500 animate-spin" />
            <CardHeader className="relative">
              <div className="flex items-center justify-center mb-4">
                <Crown className="w-12 h-12 text-yellow-500 animate-bounce" />
              </div>
              <CardTitle className="font-serif text-3xl text-center text-foreground">Overall Champion</CardTitle>
              <CardDescription className="text-center text-lg">Leading both tournaments</CardDescription>
            </CardHeader>
            <CardContent className="relative text-center">
              <div className="flex justify-center mb-4">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-4xl ring-4 ring-yellow-400 shadow-lg hover:scale-110 transition-all duration-300 animate-pulse">
                  {overallChampion.avatar}
                </div>
              </div>
              <h3 className="font-serif font-bold text-2xl mb-2 hover:text-primary transition-colors">
                {overallChampion.name}
              </h3>
              <div className="flex justify-center gap-6 text-sm">
                <div className="hover:scale-110 transition-transform duration-300">
                  <p className="font-medium text-primary">{overallChampion.totalLosses}</p>
                  <p className="text-muted-foreground">Total Losses</p>
                </div>
                <div className="hover:scale-110 transition-transform duration-300">
                  <p className="font-medium text-accent">{overallChampion.totalMatches}</p>
                  <p className="text-muted-foreground">Total Matches</p>
                </div>
                <div className="hover:scale-110 transition-transform duration-300">
                  <p className="font-medium text-green-600">{overallChampion.overallWinRate}%</p>
                  <p className="text-muted-foreground">Overall Win Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tournament Rankings */}
        {renderTournamentRanking(
          vsBotTournament,
          "Tournament 1: vs Computer",
          <Bot className="w-6 h-6 text-primary animate-pulse" />,
          "Individual matches against the computer bot - ranked by fewest losses",
        )}

        {renderTournamentRanking(
          fourPlayerTournament,
          "Tournament 2: 4-Player Games",
          <Users className="w-6 h-6 text-accent animate-pulse" />,
          "Group matches between all four cousins - ranked by fewest losses",
        )}

        {/* Tournament Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center hover:scale-105 transition-all duration-300 hover:shadow-lg group">
            <CardHeader>
              <Bot className="w-8 h-8 text-primary mx-auto mb-2 group-hover:animate-bounce" />
              <CardTitle className="font-serif">vs Computer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary mb-2 group-hover:animate-pulse">
                {tournamentStats.vsBotTotalMatches}
              </p>
              <p className="text-sm text-muted-foreground">Total matches played</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:scale-105 transition-all duration-300 hover:shadow-lg group">
            <CardHeader>
              <Users className="w-8 h-8 text-accent mx-auto mb-2 group-hover:animate-bounce" />
              <CardTitle className="font-serif">4-Player Games</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-accent mb-2 group-hover:animate-pulse">
                {tournamentStats.fourPlayerTotalMatches}
              </p>
              <p className="text-sm text-muted-foreground">Group matches played</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:scale-105 transition-all duration-300 hover:shadow-lg group">
            <CardHeader>
              <Trophy className="w-8 h-8 text-primary mx-auto mb-2 group-hover:animate-bounce" />
              <CardTitle className="font-serif">Best Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary mb-2 group-hover:animate-pulse">{overallChampion.name}</p>
              <p className="text-sm text-muted-foreground">Fewest total losses</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
