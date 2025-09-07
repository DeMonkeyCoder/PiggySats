"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bitcoin, TrendingUp, Shield, Wallet, Plus, Minus, AlertTriangle, CheckCircle } from "lucide-react"

export default function MyAccountPage() {
  const [depositAmount, setDepositAmount] = useState("")
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [showDepositModal, setShowDepositModal] = useState(false)
  const [showWithdrawModal, setShowWithdrawModal] = useState(false)

  // Mock user data - in real app this would come from API/blockchain
  const userStats = {
    address: "bc1q...7x8k",
    fullAddress: "bc1q7x8k9m2n3p4q5r6s7t8u9v0w1x2y3z4a5b6c7d8e9f0",
    totalContributed: 1.2,
    totalReceived: 0.0,
    pendingReceival: 1.04,
    expectedYield: 0.04,
    realizedYield: 0.0,
    cyclePosition: 5,
    joinDate: "2025-01-10",
    canWithdraw: false,
    withdrawReason: "Cannot withdraw during active cycle",
  }

  const userVouches = [
    {
      id: 1,
      participantAddress: "bc1q...9n5p",
      amount: 0.1,
      status: "active",
      date: "2025-01-12",
      cyclePosition: 3,
    },
  ]

  const recentTransactions = [
    {
      id: 1,
      type: "deposit",
      amount: 1.2,
      date: "2025-01-10 16:45 UTC",
      txHash: "a1b2c3d4e5f6...",
      status: "confirmed",
    },
    {
      id: 2,
      type: "vouch",
      amount: 0.1,
      date: "2025-01-12 09:30 UTC",
      participant: "bc1q...9n5p",
      status: "active",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Account</h1>
          <p className="text-sm text-slate-600 font-mono">{userStats.address}</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={() => setShowDepositModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Deposit
          </Button>
          <Button
            variant="outline"
            className={`border-slate-300 ${userStats.canWithdraw ? "text-slate-900 hover:bg-slate-50" : "text-slate-400 cursor-not-allowed"}`}
            disabled={!userStats.canWithdraw}
            onClick={() => userStats.canWithdraw && setShowWithdrawModal(true)}
          >
            <Minus className="w-4 h-4 mr-2" />
            Withdraw
          </Button>
        </div>
      </div>

      {/* Personal Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Bitcoin className="w-4 h-4 text-orange-600" />
              BTC Contributed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 font-mono">{userStats.totalContributed} BTC</div>
            <div className="text-xs text-slate-500 mt-1">
              ≈ ${(userStats.totalContributed * 60000).toLocaleString()} USD
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Wallet className="w-4 h-4 text-green-600" />
              BTC Received
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 font-mono">{userStats.totalReceived} BTC</div>
            <div className="text-xs text-orange-600 mt-1">
              Pending: {userStats.pendingReceival} BTC (Position #{userStats.cyclePosition})
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              Yield Share
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 font-mono">{userStats.realizedYield} BTC</div>
            <div className="text-xs text-blue-600 mt-1">
              Expected: +{userStats.expectedYield} BTC (
              {((userStats.expectedYield / userStats.totalContributed) * 100).toFixed(1)}%)
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Shield className="w-4 h-4 text-purple-600" />
              Vouches Made
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 font-mono">{userVouches.length}</div>
            <div className="text-xs text-slate-500 mt-1">
              {userVouches.filter((v) => v.status === "active").length} Active •{" "}
              {userVouches.filter((v) => v.status === "completed").length} Completed
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Account Details and Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account Information */}
        <Card className="bg-white border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Full Address:</span>
                <span className="font-mono text-slate-900 text-xs">{userStats.fullAddress}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Joined Contract:</span>
                <span className="text-slate-900">{userStats.joinDate}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Cycle Position:</span>
                <span className="text-slate-900">#{userStats.cyclePosition} of 5</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Contract Status:</span>
                <span className="text-green-600 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Active Participant
                </span>
              </div>
            </div>

            {!userStats.canWithdraw && (
              <div className="p-3 bg-orange-50 border border-orange-200 rounded flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-orange-900">Withdrawal Restricted</p>
                  <p className="text-xs text-orange-800 mt-1">{userStats.withdrawReason}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Active Vouches */}
        <Card className="bg-white border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Active Vouches</CardTitle>
            <p className="text-sm text-slate-600">Participants you've vouched for</p>
          </CardHeader>
          <CardContent>
            {userVouches.length > 0 ? (
              <div className="space-y-3">
                {userVouches.map((vouch) => (
                  <div key={vouch.id} className="p-3 bg-slate-50 border border-slate-200 rounded">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-sm font-mono text-slate-900">{vouch.participantAddress}</div>
                        <div className="text-xs text-slate-600">
                          Position #{vouch.cyclePosition} • Vouched on {vouch.date}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-mono text-slate-900">{vouch.amount} BTC</div>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            vouch.status === "active"
                              ? "bg-blue-500/20 text-blue-600"
                              : "bg-green-500/20 text-green-600"
                          }`}
                        >
                          {vouch.status}
                        </span>
                      </div>
                    </div>
                    {vouch.status === "active" && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="mt-2 text-red-600 border-red-300 hover:bg-red-50 bg-transparent"
                      >
                        Cancel Vouch
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Shield className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-sm text-slate-500">No active vouches</p>
                <p className="text-xs text-slate-400 mt-1">Visit the Participants page to vouch for others</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="bg-white border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-900">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentTransactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-3 bg-slate-50 rounded hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      tx.type === "deposit" ? "bg-green-500" : tx.type === "withdraw" ? "bg-red-500" : "bg-blue-500"
                    }`}
                  ></div>
                  <div>
                    <div className="text-sm text-slate-900 font-medium">
                      {tx.type === "deposit" ? "Deposit" : tx.type === "withdraw" ? "Withdrawal" : "Vouch Placed"}
                    </div>
                    <div className="text-xs text-slate-600">
                      {tx.participant && `For ${tx.participant} • `}
                      {tx.date}
                      {tx.txHash && ` • ${tx.txHash}`}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono text-slate-900 font-medium">
                    {tx.type === "withdraw" ? "-" : "+"}
                    {tx.amount} BTC
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      tx.status === "confirmed"
                        ? "bg-green-500/20 text-green-600"
                        : tx.status === "pending"
                          ? "bg-orange-500/20 text-orange-600"
                          : "bg-blue-500/20 text-blue-600"
                    }`}
                  >
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Deposit Modal */}
      {showDepositModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-slate-200 w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                <Plus className="w-5 h-5 text-green-600" />
                Deposit Bitcoin
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Amount (BTC)</label>
                <Input
                  type="number"
                  step="0.001"
                  placeholder="0.000"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  className="mt-1 font-mono"
                />
                <p className="text-xs text-slate-500 mt-1">
                  ≈ ${depositAmount ? (Number.parseFloat(depositAmount) * 60000).toLocaleString() : "0"} USD
                </p>
              </div>

              <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                <p className="text-sm text-blue-900">
                  Send Bitcoin to the contract address. Your deposit will be confirmed after 3 blockchain confirmations.
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">Generate Deposit Address</Button>
                <Button
                  variant="outline"
                  className="flex-1 border-slate-300 text-slate-600 hover:bg-slate-50 bg-transparent"
                  onClick={() => setShowDepositModal(false)}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Withdraw Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-slate-200 w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                <Minus className="w-5 h-5 text-red-600" />
                Withdraw Bitcoin
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Amount (BTC)</label>
                <Input
                  type="number"
                  step="0.001"
                  placeholder="0.000"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  className="mt-1 font-mono"
                />
                <p className="text-xs text-slate-500 mt-1">Available: {userStats.totalReceived} BTC</p>
              </div>

              <div className="p-3 bg-red-50 border border-red-200 rounded">
                <p className="text-sm text-red-900">
                  Withdrawals may affect your cycle position and vouch eligibility. Please review contract terms.
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white">Confirm Withdrawal</Button>
                <Button
                  variant="outline"
                  className="flex-1 border-slate-300 text-slate-600 hover:bg-slate-50 bg-transparent"
                  onClick={() => setShowWithdrawModal(false)}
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
