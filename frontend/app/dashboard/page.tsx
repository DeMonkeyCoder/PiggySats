"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bitcoin, TrendingUp, Users, Trophy, Clock, ArrowRight } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Bitcoin className="w-4 h-4 text-orange-600" />
              Total BTC Locked
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 font-mono">5.2 BTC</div>
            <div className="text-xs text-slate-500 mt-1">≈ $312,000 USD</div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              Total Yield Generated
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 font-mono">0.34 BTC</div>
            <div className="text-xs text-green-600 mt-1">+6.5% APY</div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              Active Participants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 font-mono">5/5</div>
            <div className="text-xs text-slate-500 mt-1">Contract Full</div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-yellow-600" />
              Current Cycle Winner
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-slate-900 font-mono">bc1q...4x7k</div>
            <div className="text-xs text-slate-500 mt-1">Cycle 2 Recipient</div>
          </CardContent>
        </Card>
      </div>

      {/* Cycle Timeline Widget */}
      <Card className="bg-white border-slate-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-orange-600" />
            Cycle Timeline Progress
          </CardTitle>
          <p className="text-sm text-slate-600">Track payout cycles and participant order</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Progress Bar */}
            <div className="relative">
              <div className="flex justify-between text-xs text-slate-500 mb-2">
                <span>Cycle 1</span>
                <span>Cycle 2</span>
                <span>Cycle 3</span>
                <span>Cycle 4</span>
                <span>Cycle 5</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-orange-600 h-2 rounded-full" style={{ width: "40%" }}></div>
              </div>
              <div className="flex justify-between mt-2">
                {[1, 2, 3, 4, 5].map((cycle) => (
                  <div
                    key={cycle}
                    className={`w-4 h-4 rounded-full border-2 ${
                      cycle === 1
                        ? "bg-green-500 border-green-500"
                        : cycle === 2
                          ? "bg-orange-600 border-orange-600"
                          : "bg-white border-slate-300"
                    }`}
                  ></div>
                ))}
              </div>
            </div>

            {/* Participant Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Completed Payouts */}
              <div>
                <h4 className="text-sm font-medium text-slate-900 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Completed Payouts
                </h4>
                <div className="space-y-2">
                  <div className="p-3 bg-green-50 border border-green-200 rounded">
                    <div className="text-sm font-mono text-slate-900">bc1q...8k2m</div>
                    <div className="text-xs text-slate-600">Cycle 1 • Received 1.04 BTC</div>
                    <div className="text-xs text-green-600">✓ Paid on Jan 15, 2025</div>
                  </div>
                </div>
              </div>

              {/* Current Payout */}
              <div>
                <h4 className="text-sm font-medium text-slate-900 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-600 rounded-full animate-pulse"></div>
                  Current Payout
                </h4>
                <div className="space-y-2">
                  <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                    <div className="text-sm font-mono text-slate-900">bc1q...4x7k</div>
                    <div className="text-xs text-slate-600">Cycle 2 • Expected 1.04 BTC</div>
                    <div className="text-xs text-orange-600 flex items-center gap-1">
                      <Clock className="w-3 h-3" />3 days remaining
                    </div>
                  </div>
                </div>
              </div>

              {/* Upcoming Payouts */}
              <div>
                <h4 className="text-sm font-medium text-slate-900 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                  Upcoming Payouts
                </h4>
                <div className="space-y-2">
                  {[
                    { address: "bc1q...9n5p", cycle: 3 },
                    { address: "bc1q...2w8r", cycle: 4 },
                    { address: "bc1q...7x8k", cycle: 5 },
                  ].map((participant, index) => (
                    <div key={index} className="p-3 bg-slate-50 border border-slate-200 rounded">
                      <div className="text-sm font-mono text-slate-900">{participant.address}</div>
                      <div className="text-xs text-slate-600">Cycle {participant.cycle} • Expected 1.04 BTC</div>
                      <div className="text-xs text-slate-500 flex items-center gap-1">
                        <ArrowRight className="w-3 h-3" />
                        Position {index + 1} in queue
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="bg-white border-slate-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold text-slate-900">Recent Contract Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                time: "2025-01-15 14:23 UTC",
                action: "Cycle 1 payout completed",
                participant: "bc1q...8k2m",
                amount: "1.04 BTC",
                type: "payout",
              },
              {
                time: "2025-01-14 09:15 UTC",
                action: "Yield distribution",
                participant: "All participants",
                amount: "0.04 BTC",
                type: "yield",
              },
              {
                time: "2025-01-10 16:45 UTC",
                action: "New participant joined",
                participant: "bc1q...7x8k",
                amount: "1.0 BTC",
                type: "deposit",
              },
              {
                time: "2025-01-08 11:30 UTC",
                action: "Contract initiated",
                participant: "All participants",
                amount: "5.0 BTC",
                type: "contract",
              },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-slate-50 rounded hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      activity.type === "payout"
                        ? "bg-green-500"
                        : activity.type === "yield"
                          ? "bg-blue-500"
                          : activity.type === "deposit"
                            ? "bg-orange-500"
                            : "bg-purple-500"
                    }`}
                  ></div>
                  <div>
                    <div className="text-sm text-slate-900 font-medium">{activity.action}</div>
                    <div className="text-xs text-slate-600">
                      {activity.participant} • {activity.time}
                    </div>
                  </div>
                </div>
                <div className="text-sm font-mono text-slate-900 font-medium">{activity.amount}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
