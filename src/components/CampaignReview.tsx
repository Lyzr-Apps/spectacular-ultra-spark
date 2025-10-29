'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Loader2, ChevronDown, ChevronUp, Mail, CheckCircle2 } from 'lucide-react'
import type { Campaign, EmailDraft, ReviewPackage } from '@/types/campaign'

interface CampaignReviewProps {
  campaign: Campaign
  reviewPackage: ReviewPackage
  onSendEmails: (drafts: EmailDraft[]) => void
  isProcessing: boolean
  processingStatus: string
}

export function CampaignReview({
  campaign,
  reviewPackage,
  onSendEmails,
  isProcessing,
  processingStatus,
}: CampaignReviewProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const [editingDrafts, setEditingDrafts] = useState<Record<number, EmailDraft>>(
    Object.fromEntries(campaign.emailDrafts.map((draft, i) => [i, draft]))
  )
  const [approvedIndices, setApprovedIndices] = useState<Set<number>>(
    new Set(campaign.emailDrafts.map((_, i) => i))
  )

  const handleEditDraft = (index: number, field: 'subject_line' | 'email_body', value: string) => {
    const draft = editingDrafts[index]
    setEditingDrafts({
      ...editingDrafts,
      [index]: {
        ...draft,
        email_draft: {
          ...draft.email_draft,
          [field]: value,
        },
      },
    })
  }

  const handleToggleApprove = (index: number) => {
    const newApproved = new Set(approvedIndices)
    if (newApproved.has(index)) {
      newApproved.delete(index)
    } else {
      newApproved.add(index)
    }
    setApprovedIndices(newApproved)
  }

  const handleSendEmails = () => {
    const approvedDrafts = campaign.emailDrafts
      .map((draft, index) => editingDrafts[index] || draft)
      .filter((_, index) => approvedIndices.has(index))

    if (approvedDrafts.length === 0) {
      alert('Please approve at least one email to send')
      return
    }

    onSendEmails(approvedDrafts)
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Review Campaign</h2>
        <p className="text-gray-600 mt-2">
          Review enriched leads and personalized emails. Edit as needed and approve to send.
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6">
          <div className="text-sm text-gray-500 font-medium">Leads Processed</div>
          <div className="text-3xl font-bold text-gray-900 mt-2">
            {reviewPackage.leads_processed}
          </div>
        </Card>

        <Card className="p-6">
          <div className="text-sm text-gray-500 font-medium">Enrichment Success</div>
          <div className="text-3xl font-bold text-green-600 mt-2">
            {(reviewPackage.enrichment_success_rate * 100).toFixed(0)}%
          </div>
        </Card>

        <Card className="p-6">
          <div className="text-sm text-gray-500 font-medium">Ready to Send</div>
          <div className="text-3xl font-bold text-blue-600 mt-2">{approvedIndices.size}</div>
        </Card>
      </div>

      {/* Processing Status */}
      {isProcessing && (
        <Card className="p-6 mb-6 bg-blue-50 border-blue-200">
          <div className="flex items-center gap-3">
            <Loader2 className="text-blue-600 animate-spin" size={20} />
            <div>
              <p className="font-medium text-blue-900">Sending emails...</p>
              <p className="text-sm text-blue-700">{processingStatus}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Lead Cards */}
      <div className="space-y-4 mb-8">
        {campaign.emailDrafts.map((draft, index) => {
          const isExpanded = expandedIndex === index
          const isApproved = approvedIndices.has(index)
          const enrichedLead = campaign.enrichedLeads[index]
          const currentDraft = editingDrafts[index] || draft

          return (
            <Card key={index} className="overflow-hidden border border-gray-200">
              {/* Header */}
              <div
                className="p-6 bg-gradient-to-r from-gray-50 to-white cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setExpandedIndex(isExpanded ? null : index)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{draft.lead_name}</h3>
                      {isApproved && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          <CheckCircle2 size={14} />
                          Approved
                        </span>
                      )}
                      {enrichedLead && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          Enriched
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{draft.lead_email}</p>
                    {enrichedLead?.company_info?.name && (
                      <p className="text-sm text-gray-500 mt-1">
                        {enrichedLead.company_info.name}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleToggleApprove(index)
                      }}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        isApproved
                          ? 'bg-green-600 text-white hover:bg-green-700'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                      disabled={isProcessing}
                    >
                      {isApproved ? 'Approved' : 'Approve'}
                    </button>
                    {isExpanded ? (
                      <ChevronUp size={20} className="text-gray-400" />
                    ) : (
                      <ChevronDown size={20} className="text-gray-400" />
                    )}
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="border-t border-gray-200 p-6 space-y-6">
                  {/* Enrichment Data */}
                  {enrichedLead && (
                    <div>
                      <h4 className="font-bold text-gray-900 mb-3">Enrichment Data</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {enrichedLead.company_info?.industry && (
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 font-medium">Industry</p>
                            <p className="text-sm text-gray-900 mt-1">
                              {enrichedLead.company_info.industry}
                            </p>
                          </div>
                        )}
                        {enrichedLead.company_info?.size && (
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 font-medium">Company Size</p>
                            <p className="text-sm text-gray-900 mt-1">
                              {enrichedLead.company_info.size}
                            </p>
                          </div>
                        )}
                        {enrichedLead.enrichment_data?.title && (
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 font-medium">Job Title</p>
                            <p className="text-sm text-gray-900 mt-1">
                              {enrichedLead.enrichment_data.title}
                            </p>
                          </div>
                        )}
                        {enrichedLead.enrichment_data?.decision_maker && (
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 font-medium">Decision Maker</p>
                            <p className="text-sm text-gray-900 mt-1">
                              {enrichedLead.enrichment_data.decision_maker}
                            </p>
                          </div>
                        )}
                      </div>

                      {enrichedLead.opportunities && enrichedLead.opportunities.length > 0 && (
                        <div className="mt-4">
                          <p className="text-xs text-gray-500 font-medium mb-2">Opportunities</p>
                          <div className="space-y-1">
                            {enrichedLead.opportunities.map((opp, i) => (
                              <p key={i} className="text-sm text-gray-700 flex items-start gap-2">
                                <span className="text-blue-600 font-bold mt-1">•</span>
                                {opp}
                              </p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Email Draft Editor */}
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Mail size={18} />
                      Email Draft (Confidence: {(currentDraft.confidence * 100).toFixed(0)}%)
                    </h4>

                    <div className="space-y-4">
                      {/* Subject Line */}
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">
                          Subject Line
                        </label>
                        <input
                          type="text"
                          value={currentDraft.email_draft.subject_line}
                          onChange={(e) =>
                            handleEditDraft(index, 'subject_line', e.target.value)
                          }
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          disabled={isProcessing}
                        />
                      </div>

                      {/* Email Body */}
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">
                          Email Body
                        </label>
                        <textarea
                          value={currentDraft.email_draft.email_body}
                          onChange={(e) => handleEditDraft(index, 'email_body', e.target.value)}
                          className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                          disabled={isProcessing}
                        />
                      </div>

                      {/* Personalization Elements */}
                      {currentDraft.email_draft.personalization_elements &&
                        currentDraft.email_draft.personalization_elements.length > 0 && (
                          <div>
                            <label className="block text-sm font-medium text-gray-900 mb-2">
                              Personalization Elements Used
                            </label>
                            <div className="flex flex-wrap gap-2">
                              {currentDraft.email_draft.personalization_elements.map(
                                (element, i) => (
                                  <span
                                    key={i}
                                    className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                                  >
                                    {element}
                                  </span>
                                )
                              )}
                            </div>
                          </div>
                        )}
                    </div>
                  </div>
                </div>
              )}
            </Card>
          )
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button
          variant="outline"
          className="px-6 py-2"
          disabled={isProcessing}
          onClick={() => window.history.back()}
        >
          Back
        </Button>
        <Button
          onClick={handleSendEmails}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 flex items-center gap-2"
          disabled={isProcessing || approvedIndices.size === 0}
        >
          {isProcessing && <Loader2 className="animate-spin" size={18} />}
          <span>Send {approvedIndices.size} Approved Email{approvedIndices.size !== 1 ? 's' : ''}</span>
        </Button>
      </div>
    </div>
  )
}
