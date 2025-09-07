"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Users, Bitcoin, Shield, Info } from "lucide-react"

export default function ParticipantsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedParticipant, setSelectedParticipant] = useState(null)

  const participants = [
    {
      address: "bc1q...8k2m",
      shortAddress: "bc1q8k2m",
      totalContributed: 1.0,
      totalReceived: 1.04,
      vouchStatus: "completed",
      cyclePosition: 1,
      joinDate: "2025-01-08",
      riskAmount: 0.1,
    },
    {
      address: "bc1q...4x7k",
      shortAddress: "bc1q4x7k",
      totalContributed: 1.0,
      totalReceived: 0.0,
      vouchStatus: "receiving",
      cyclePosition: 2,
      joinDate: "2025-01-08",
      riskAmount: 0.1,
    },
    {
      address: "bc1q...9n5p",
      shortAddress: "bc1q9n5p",
      totalContributed: 1.0,
      totalReceived: 0.0,
      vouchStatus: "eligible",
      cyclePosition: 3,
      joinDate: "2025-01-08",
      riskAmount: 0.1,
    },
    {
      address: "bc1q...2w8r",
      shortAddress: "bc1q2w8r",
      totalContributed: 1.0,
      totalReceived: 0.0,
      vouchStatus: "eligible",
      cyclePosition: 4,
      joinDate: "2025-01-08",
      riskAmount: 0.1,
    },
    {
      address: "bc1q...7x8k",
      shortAddress: "bc1q7x8k",
      totalContributed: 1.2,
      totalReceived: 0.0,
      vouchStatus: "vouched",
      cyclePosition: 5,
      joinDate: "2025-01-10",
      riskAmount: 0.12,
    },
  ]

  const filteredParticipants = participants.filter(
    (participant) =>
      participant.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      participant.shortAddress.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getVouchStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-500/20 text-green-600"
      case "receiving":
        return "bg-orange-500/20 text-orange-600"
      case "vouched":
        return "bg-blue-500/20 text-blue-600"
      case "eligible":
        return "bg-slate-500/20 text-slate-600"
      default:
        return "bg-slate-500/20 text-slate-600"
    }
  }

  const canVouch = (participant) => {
    return participant.vouchStatus === "eligible"
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Participants</h1>
          <p className="text-sm text-slate-600">Manage contract participants and vouch options</p>
        </div>
      </div>

      {/* Search and Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <Card className="lg:col-span-1 bg-white border-slate-200">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search participants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white border-slate-300 text-slate-900 placeholder-slate-400"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 font-medium">TOTAL PARTICIPANTS</p>
                <p className="text-2xl font-bold text-slate-900 font-mono">5</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 font-medium">TOTAL CONTRIBUTED</p>
                <p className="text-2xl font-bold text-slate-900 font-mono">5.2</p>
              </div>
              <Bitcoin className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 font-medium">ACTIVE VOUCHES</p>
                <p className="text-2xl font-bold text-slate-900 font-mono">1</p>
              </div>
              <Shield className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Participants Table */}
      <Card className="bg-white border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-900">Participant List</CardTitle>
          <p className="text-sm text-slate-600">View contributions, payouts, and vouch for participants</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Address
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Total Contributed
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Total Received
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Vouch Status
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Cycle Position
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredParticipants.map((participant, index) => (
                  <tr
                    key={participant.address}
                    className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                      index % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                    }`}
                  >
                    <td className="py-4 px-4">
                      <div>
                        <div className="text-sm font-mono text-slate-900">{participant.shortAddress}</div>
                        <div className="text-xs text-slate-500">{participant.address}</div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm font-mono text-slate-900">{participant.totalContributed} BTC</div>
                      <div className="text-xs text-slate-500">
                        ≈ ${(participant.totalContributed * 60000).toLocaleString()}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm font-mono text-slate-900">{participant.totalReceived} BTC</div>
                      {participant.totalReceived > 0 && (
                        <div className="text-xs text-green-600">
                          +{((participant.totalReceived / participant.totalContributed - 1) * 100).toFixed(1)}% yield
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium ${getVouchStatusColor(
                          participant.vouchStatus,
                        )}`}
                      >
                        {participant.vouchStatus.charAt(0).toUpperCase() + participant.vouchStatus.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm text-slate-900">#{participant.cyclePosition}</div>
                      <div className="text-xs text-slate-500">
                        {participant.cyclePosition === 1
                          ? "Completed"
                          : participant.cyclePosition === 2
                            ? "Current"
                            : "Upcoming"}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {canVouch(participant) ? (
                        <div className="relative group">
                          <Button
                            size="sm"
                            className="bg-orange-600 hover:bg-orange-700 text-white"
                            onClick={() => setSelectedParticipant(participant)}
                          >
                            Vouch
                          </Button>
                          <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block bg-slate-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10">
                            Risk: {participant.riskAmount} BTC if they default
                          </div>
                        </div>
                      ) : (
                        <Button size="sm" variant="outline" disabled className="text-slate-400 bg-transparent">
                          {participant.vouchStatus === "completed"
                            ? "Completed"
                            : participant.vouchStatus === "receiving"
                              ? "Receiving"
                              : "Vouched"}
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Vouch Confirmation Modal */}
      {selectedParticipant && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-slate-200 w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Vouch for Participant
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-orange-50 border border-orange-200 rounded">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-orange-600 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-medium text-orange-900">Vouch Risk Warning</h4>
                    <p className="text-sm text-orange-800 mt-1">
                      By vouching for this participant, you risk losing{" "}
                      <span className="font-mono font-bold">{selectedParticipant.riskAmount} BTC</span> if they fail to
                      complete their cycle obligations.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Participant:</span>
                  <span className="font-mono text-slate-900">{selectedParticipant.shortAddress}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Risk Amount:</span>
                  <span className="font-mono text-slate-900">{selectedParticipant.riskAmount} BTC</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Cycle Position:</span>
                  <span className="text-slate-900">#{selectedParticipant.cyclePosition}</span>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  className="flex-1 bg-orange-600 hover:bg-orange-700 text-white"
                  onClick={() => {
                    // Handle vouch logic here
                    setSelectedParticipant(null)
                  }}
                >
                  Confirm Vouch
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-slate-300 text-slate-600 hover:bg-slate-50 bg-transparent"
                  onClick={() => setSelectedParticipant(null)}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
