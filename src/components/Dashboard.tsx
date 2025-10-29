import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Plus, TrendingUp, Mail, CheckCircle } from 'lucide-react'

interface DashboardProps {
  onStartCampaign: () => void
}

export function Dashboard({ onStartCampaign }: DashboardProps) {
  const stats = [
    { label: 'Total Campaigns', value: '0', icon: FileText, color: 'blue' },
    { label: 'Emails Sent', value: '0', icon: Mail, color: 'green' },
    { label: 'Success Rate', value: '0%', icon: TrendingUp, color: 'purple' },
    { label: 'Active Campaigns', value: '0', icon: CheckCircle, color: 'orange' },
  ]

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h2>
        <p className="text-gray-600">Manage your lead enrichment and email campaigns</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg bg-${stat.color}-100 flex items-center justify-center`}>
                  <IconComponent className={`text-${stat.color}-600`} size={24} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Quick Actions */}
      <Card className="p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Get Started</h3>
        <p className="text-gray-600 mb-6">
          Create a new campaign to enrich leads and generate personalized emails
        </p>
        <Button
          onClick={onStartCampaign}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2"
        >
          <Plus size={20} />
          Start New Campaign
        </Button>
      </Card>

      {/* Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">How It Works</h3>
          <ol className="space-y-2 text-gray-600 text-sm">
            <li>1. Upload or enter lead information</li>
            <li>2. Run enrichment to gather company data</li>
            <li>3. Generate personalized email drafts</li>
            <li>4. Review and approve emails</li>
            <li>5. Send via Gmail with tracking</li>
          </ol>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Features</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li>Advanced lead enrichment with Apollo API</li>
            <li>AI-powered email personalization</li>
            <li>Bulk campaign management</li>
            <li>Gmail integration for delivery</li>
            <li>Campaign analytics and reporting</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}

// Import statement for FileText icon
import { FileText } from 'lucide-react'
