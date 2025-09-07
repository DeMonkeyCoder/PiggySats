"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Clock, Users, Bitcoin, TrendingUp, AlertTriangle, Info, Shield } from "lucide-react"

export default function ContractInfoPage() {
  const contractSettings = {
    cycleDuration: 30,
    totalParticipants: 5,
    minimumDeposit: 1.0,
    yieldSource: "BTC Lending Pool via Lightning Network",
    contractAddress: "bc1q7x8k9m2n3p4q5r6s7t8u9v0w1x2y3z4a5b6c7d8e9f0",
    deploymentDate: "2025-01-08",
    currentCycle: 2,
    totalCycles: 5,
    yieldRate: 6.5,
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Contract Information</h1>
          <p className="text-sm text-slate-600">Smart contract rules, settings, and termination conditions</p>
        </div>
      </div>

      {/* Contract Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              Cycle Duration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 font-mono">{contractSettings.cycleDuration}</div>
            <div className="text-xs text-slate-500 mt-1">Days per cycle</div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-600" />
              Total Participants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 font-mono">{contractSettings.totalParticipants}</div>
            <div className="text-xs text-slate-500 mt-1">Fixed participant count</div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Bitcoin className="w-4 h-4 text-orange-600" />
              Minimum Deposit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 font-mono">{contractSettings.minimumDeposit}</div>
            <div className="text-xs text-slate-500 mt-1">BTC required to join</div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              Yield Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 font-mono">{contractSettings.yieldRate}%</div>
            <div className="text-xs text-slate-500 mt-1">Annual percentage yield</div>
          </CardContent>
        </Card>
      </div>

      {/* Contract Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contract Settings */}
        <Card className="bg-white border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Contract Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Contract Address:</span>
                <span className="font-mono text-slate-900 text-xs">{contractSettings.contractAddress}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Deployment Date:</span>
                <span className="text-slate-900">{contractSettings.deploymentDate}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Current Cycle:</span>
                <span className="text-slate-900">
                  {contractSettings.currentCycle} of {contractSettings.totalCycles}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Yield Source:</span>
                <span className="text-slate-900">{contractSettings.yieldSource}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Vouch Requirement:</span>
                <span className="text-slate-900">10% of contribution</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Payout Schedule:</span>
                <span className="text-slate-900">Every {contractSettings.cycleDuration} days</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Yield Information */}
        <Card className="bg-white border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Yield Generation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-green-50 border border-green-200 rounded">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-green-600 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-green-900">Yield Source</h4>
                  <p className="text-sm text-green-800 mt-1">
                    Contract funds are deployed to a diversified Bitcoin lending pool operating on the Lightning
                    Network, generating yield through secured lending to institutional borrowers.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Target APY:</span>
                <span className="text-green-600 font-medium">{contractSettings.yieldRate}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Yield Distribution:</span>
                <span className="text-slate-900">Pro-rata to all participants</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Compounding:</span>
                <span className="text-slate-900">Monthly</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Risk Level:</span>
                <span className="text-orange-600">Medium</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contract Rules */}
      <Card className="bg-white border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <Shield className="w-5 h-5 text-purple-600" />
            Contract Rules & Operation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-slate-900 mb-3">Participation Rules</h4>
              <ul className="text-sm text-slate-600 space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2"></div>
                  <span>Minimum deposit of {contractSettings.minimumDeposit} BTC required to join</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2"></div>
                  <span>Maximum {contractSettings.totalParticipants} participants allowed</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2"></div>
                  <span>Participants receive payouts in predetermined order</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2"></div>
                  <span>Each participant receives their contribution plus yield share</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-slate-900 mb-3">Vouch System</h4>
              <ul className="text-sm text-slate-600 space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2"></div>
                  <span>Participants can vouch for others to join the contract</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2"></div>
                  <span>Vouch amount equals 10% of the vouched participant's contribution</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2"></div>
                  <span>Vouchers risk losing their vouch amount if participant defaults</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2"></div>
                  <span>Vouches can be cancelled before the vouched participant's cycle</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Termination Rules */}
      <Card className="bg-white border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            Termination Conditions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-red-50 border border-red-200 rounded">
            <h4 className="text-sm font-medium text-red-900 mb-2">Emergency Termination</h4>
            <p className="text-sm text-red-800">
              The contract can be terminated immediately by the admin in case of security breaches, regulatory issues,
              or technical failures that threaten participant funds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-slate-900 mb-3">Automatic Termination</h4>
              <ul className="text-sm text-slate-600 space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2"></div>
                  <span>All {contractSettings.totalCycles} cycles completed successfully</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2"></div>
                  <span>Yield source becomes unavailable for 30+ days</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2"></div>
                  <span>Less than 3 participants remain active</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-slate-900 mb-3">Fund Distribution on Termination</h4>
              <ul className="text-sm text-slate-600 space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-2"></div>
                  <span>All yield generation stops immediately</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-2"></div>
                  <span>Remaining funds distributed pro-rata to participants</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-2"></div>
                  <span>Vouches are returned to vouchers</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-2"></div>
                  <span>Contract becomes permanently inactive</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
