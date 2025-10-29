'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Mail, CheckCircle, AlertCircle, Calendar } from 'lucide-react'
import type { Campaign } from '@/types/campaign'

interface CampaignHistoryProps {
  campaigns: Campaign[]
  onSelectCampaign: (campaign: Campaign) => void
}

export function CampaignHistory({ campaigns, onSelectCampaign }: CampaignHistoryProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent':
        return 'bg-green-100 text-green-800'
      case 'review':
        return 'bg-yellow-100 text-yellow-800'
      case 'draft':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-blue-100 text-blue-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <CheckCircle size={16} />
      case 'review':
        return <AlertCircle size={16} />
      default:
        return <Calendar size={16} />
    }
  }

  const sentCampaigns = campaigns.filter(c => c.status === 'sent')
  const reviewCampaigns = campaigns.filter(c => c.status === 'review')
  const draftCampaigns = campaigns.filter(c => c.status === 'draft')

  const renderCampaignSection = (
    title: string,
    sectionCampaigns: Campaign[]
  ) => {
    if (sectionCampaigns.length === 0) {
      return null
    }

    return (
      <div key={title} className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sectionCampaigns.map((campaign) => (
            <Card
              key={campaign.id}
              className="p-6 hover:shadow-lg transition-all cursor-pointer hover:border-blue-300"
              onClick={() => onSelectCampaign(campaign)}
            >
              <div className="flex items-start justify-between mb-4">
                <h4 className="text-lg font-bold text-gray-900 flex-1">{campaign.name}</h4>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                    campaign.status
                  )}`}
                >
                  {getStatusIcon(campaign.status)}
                  {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                </span>
              </div>

              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Mail size={16} />
                  <span>{campaign.leads.length} leads</span>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{new Date(campaign.createdAt).toLocaleDateString()}</span>
                </div>

                {campaign.sentEmails.length > 0 && (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle size={16} />
                    <span>{campaign.sentEmails.length} emails sent</span>
                  </div>
                )}

                {campaign.emailDrafts.length > 0 && campaign.sentEmails.length === 0 && (
                  <div className="flex items-center gap-2 text-yellow-600">
                    <AlertCircle size={16} />
                    <span>{campaign.emailDrafts.length} drafts ready</span>
                  </div>
                )}
              </div>

              <Button
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white"
                onClick={(e) => {
                  e.stopPropagation()
                  onSelectCampaign(campaign)
                }}
              >
                View Details
              </Button>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Campaign History</h2>
        <p className="text-gray-600 mt-2">View and manage all your past campaigns</p>
      </div>

      {campaigns.length === 0 ? (
        <Card className="p-12 text-center">
          <Mail size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No campaigns yet</h3>
          <p className="text-gray-600">
            Create your first campaign to get started with lead enrichment and email generation
          </p>
        </Card>
      ) : (
        <div>
          {renderCampaignSection('Sent Campaigns', sentCampaigns)}
          {renderCampaignSection('In Review', reviewCampaigns)}
          {renderCampaignSection('Drafts', draftCampaigns)}
        </div>
      )}
    </div>
  )
}
