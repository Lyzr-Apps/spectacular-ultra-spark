import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Settings as SettingsIcon, CheckCircle, AlertCircle } from 'lucide-react'

export function Settings() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Settings</h2>
        <p className="text-gray-600 mt-2">Configure your Lead Campaign Manager</p>
      </div>

      {/* API Configuration */}
      <Card className="p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <SettingsIcon size={20} />
          API Configuration
        </h3>

        <div className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-3">
              <CheckCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <p className="font-medium text-blue-900">Agent APIs Configured</p>
                <p className="text-sm text-blue-700 mt-1">
                  All AI agents are properly configured and ready to use.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Lead Enrichment Agent</p>
              <p className="text-xs text-gray-500 font-mono mt-1">6902a364cb70cd01d307835d</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Email Personalization Agent</p>
              <p className="text-xs text-gray-500 font-mono mt-1">6902a3720c12dba4cbb8313c</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Lead Campaign Manager</p>
              <p className="text-xs text-gray-500 font-mono mt-1">6902a3990c12dba4cbb8313d</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Email Delivery Agent</p>
              <p className="text-xs text-gray-500 font-mono mt-1">6902a3b2e26dd0e03684e311</p>
            </div>
          </div>
        </div>
      </Card>

      {/* OAuth Status */}
      <Card className="p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">OAuth & Authentication</h3>

        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-medium text-green-900">Gmail Integration</p>
              <p className="text-sm text-green-700 mt-1">
                OAuth authentication is automatically handled by the agent infrastructure.
                No additional setup required.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Features */}
      <Card className="p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Available Features</h3>

        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-medium text-gray-900">Lead Enrichment</p>
              <p className="text-sm text-gray-600">
                Enrich leads with company data from Apollo API
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-medium text-gray-900">AI Email Generation</p>
              <p className="text-sm text-gray-600">
                Automatically generate personalized email drafts
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-medium text-gray-900">Gmail Integration</p>
              <p className="text-sm text-gray-600">Send emails directly through Gmail API</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-medium text-gray-900">Campaign Management</p>
              <p className="text-sm text-gray-600">
                Manage multiple campaigns with full audit trail
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Data Management */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Data Management</h3>

        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Your campaigns and lead data are stored locally in your browser. No data is sent to
            external servers except during API calls to the configured agents.
          </p>

          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-900 mb-3">Local Storage</p>
            <p className="text-xs text-gray-600 mb-4">
              All campaign data is stored in browser local storage for quick access and offline
              capability.
            </p>

            <Button
              onClick={() => {
                localStorage.removeItem('campaigns')
                alert('All campaign data has been cleared')
                window.location.reload()
              }}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2"
            >
              Clear All Campaign Data
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
