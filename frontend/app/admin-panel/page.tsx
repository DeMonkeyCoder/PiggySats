"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { AlertTriangle, Play, Square, RefreshCw, Users, Bitcoin, Shield, Activity } from "lucide-react"

export default function AdminPanelPage() {
  const [showTerminateModal, setShowTerminateModal] = useState(false)
  const [showExecuteModal, setShowExecuteModal] = useState(false)
  const [terminationReason, setTerminationReason] = useState("")
  const [executionType, setExecutionType] = useState("")

  // Mock admin data
  const contractStatus = {
    isActive: true,
    currentCycle: 2,
    totalCycles: 5,
    nextPayoutDue: "2025-01-18 14:00 UTC",
    totalLocked: 5.2,
    yieldGenerated: 0.34,
    lastExecution: "2025-01-15 14:23 UTC",
  }

  const adminActions = [
    {
      id: 1,
      action: "Cycle 1 Payout Executed",
      timestamp: "2025-01-15 14:23 UTC",
      admin: "admin@piggysats.com",
      details: "Paid 1.04 BTC to bc1q...8k2m",
    },
    {
      id: 2,
      action: "Yield Distribution",
      timestamp: "2025-01-14 09:15 UTC",
      admin: "admin@piggysats.com",
      details: "Distributed 0.04 BTC yield to all participants",
    },
    {
      id: 3,
      action: "Contract Deployed",
      timestamp: "2025-01-08 11:30 UTC",
      admin: "admin@piggysats.com",
      details: "Initial contract deployment with 5 participants",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
          <p className="text-sm text-slate-600">Contract administration and emergency controls</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-green-100 rounded-full">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-green-700 font-medium">Admin Access Active</span>
        </div>
      </div>

      {/* Contract Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Activity className="w-4 h-4 text-green-600" />
              Contract Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">ACTIVE</div>
            <div className="text-xs text-slate-500 mt-1">
              Cycle {contractStatus.currentCycle} of {contractStatus.totalCycles}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Bitcoin className="w-4 h-4 text-orange-600" />
              Total Locked
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 font-mono">{contractStatus.totalLocked} BTC</div>
            <div className="text-xs text-slate-500 mt-1">
              ≈ ${(contractStatus.totalLocked * 60000).toLocaleString()}
            </div>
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
            <div className="text-2xl font-bold text-slate-900 font-mono">5</div>
            <div className="text-xs text-slate-500 mt-1">All slots filled</div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-purple-600" />
              Next Payout
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-slate-900">3 Days</div>
            <div className="text-xs text-slate-500 mt-1">{contractStatus.nextPayoutDue}</div>
          </CardContent>
        </Card>
      </div>

      {/* Admin Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Execution Controls */}
        <Card className="bg-white border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <Play className="w-5 h-5 text-green-600" />
              Execution Controls
            </CardTitle>
            <p className="text-sm text-slate-600">Manual contract operations and payouts</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={() => setShowExecuteModal(true)}>
                <Play className="w-4 h-4 mr-2" />
                Execute Payout
              </Button>
              <Button variant="outline" className="border-slate-300 text-slate-600 hover:bg-slate-50 bg-transparent">
                <RefreshCw className="w-4 h-4 mr-2" />
                Distribute Yield
              </Button>
              <Button variant="outline" className="border-slate-300 text-slate-600 hover:bg-slate-50 bg-transparent">
                <Users className="w-4 h-4 mr-2" />
                Force Cycle
              </Button>
              <Button variant="outline" className="border-slate-300 text-slate-600 hover:bg-slate-50 bg-transparent">
                <Shield className="w-4 h-4 mr-2" />
                Update Settings
              </Button>
            </div>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded">
              <p className="text-sm text-blue-900">
                <strong>Next Action:</strong> Cycle 2 payout to bc1q...4x7k scheduled for {contractStatus.nextPayoutDue}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Controls */}
        <Card className="bg-white border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              Emergency Controls
            </CardTitle>
            <p className="text-sm text-slate-600">Contract termination and emergency actions</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-red-50 border border-red-200 rounded">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-red-900">Danger Zone</h4>
                  <p className="text-sm text-red-800 mt-1">
                    These actions will immediately affect all participants and cannot be undone.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full border-red-300 text-red-600 hover:bg-red-50 bg-transparent"
                onClick={() => setShowTerminateModal(true)}
              >
                <Square className="w-4 h-4 mr-2" />
                Terminate Contract
              </Button>
              <Button
                variant="outline"
                className="w-full border-orange-300 text-orange-600 hover:bg-orange-50 bg-transparent"
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                Emergency Pause
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Admin Activity Log */}
      <Card className="bg-white border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-900">Admin Activity Log</CardTitle>
          <p className="text-sm text-slate-600">Recent administrative actions and contract operations</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {adminActions.map((action) => (
              <div
                key={action.id}
                className="flex items-center justify-between p-3 bg-slate-50 rounded hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div>
                    <div className="text-sm text-slate-900 font-medium">{action.action}</div>
                    <div className="text-xs text-slate-600">
                      {action.admin} • {action.timestamp}
                    </div>
                  </div>
                </div>
                <div className="text-sm text-slate-600">{action.details}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Execute Modal */}
      {showExecuteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-slate-200 w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                <Play className="w-5 h-5 text-green-600" />
                Execute Contract Action
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Action Type</label>
                <select
                  value={executionType}
                  onChange={(e) => setExecutionType(e.target.value)}
                  className="w-full mt-1 p-2 border border-slate-300 rounded text-sm"
                >
                  <option value="">Select action...</option>
                  <option value="payout">Execute Cycle Payout</option>
                  <option value="yield">Distribute Yield</option>
                  <option value="force-cycle">Force Next Cycle</option>
                </select>
              </div>

              <div className="p-3 bg-green-50 border border-green-200 rounded">
                <p className="text-sm text-green-900">
                  This will execute the selected action immediately. Ensure all conditions are met before proceeding.
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">Execute Action</Button>
                <Button
                  variant="outline"
                  className="flex-1 border-slate-300 text-slate-600 hover:bg-slate-50 bg-transparent"
                  onClick={() => setShowExecuteModal(false)}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Terminate Modal */}
      {showTerminateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-slate-200 w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                Terminate Contract
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-medium text-red-900">Warning: Irreversible Action</h4>
                    <p className="text-sm text-red-800 mt-1">
                      This will immediately terminate the contract and distribute all remaining funds to participants.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">Termination Reason</label>
                <Textarea
                  placeholder="Provide a reason for contract termination..."
                  value={terminationReason}
                  onChange={(e) => setTerminationReason(e.target.value)}
                  className="mt-1"
                  rows={3}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white">Terminate Contract</Button>
                <Button
                  variant="outline"
                  className="flex-1 border-slate-300 text-slate-600 hover:bg-slate-50 bg-transparent"
                  onClick={() => setShowTerminateModal(false)}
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
