'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from '@/components/Sidebar'
import { Dashboard } from '@/components/Dashboard'
import { NewCampaign } from '@/components/NewCampaign'
import { CampaignReview } from '@/components/CampaignReview'
import { CampaignHistory } from '@/components/CampaignHistory'
import { Settings } from '@/components/Settings'
import { Header } from '@/components/Header'
import type { Campaign, CampaignLead, EmailDraft, ReviewPackage } from '@/types/campaign'

type Page = 'dashboard' | 'new-campaign' | 'review' | 'history' | 'settings'

export default function HomePage() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [currentCampaign, setCurrentCampaign] = useState<Campaign | null>(null)
  const [reviewPackage, setReviewPackage] = useState<ReviewPackage | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingStatus, setProcessingStatus] = useState('')

  // Load campaigns from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('campaigns')
    if (saved) {
      try {
        setCampaigns(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to load campaigns:', e)
      }
    }
  }, [])

  // Save campaigns to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('campaigns', JSON.stringify(campaigns))
  }, [campaigns])

  const handleStartNewCampaign = () => {
    const newCampaign: Campaign = {
      id: Date.now().toString(),
      name: '',
      leads: [],
      status: 'draft',
      createdAt: new Date().toISOString(),
      enrichedLeads: [],
      emailDrafts: [],
      sentEmails: [],
    }
    setCurrentCampaign(newCampaign)
    setCurrentPage('new-campaign')
  }

  const handleSaveCampaign = (campaign: Campaign) => {
    const existing = campaigns.find(c => c.id === campaign.id)
    if (existing) {
      setCampaigns(campaigns.map(c => (c.id === campaign.id ? campaign : c)))
    } else {
      setCampaigns([...campaigns, campaign])
    }
    setCurrentCampaign(campaign)
  }

  const handleEnrichAndGenerate = async (campaign: Campaign) => {
    setIsProcessing(true)
    setProcessingStatus('Initializing campaign manager...')

    try {
      // Step 1: Call Lead Campaign Manager to orchestrate the process
      setProcessingStatus('Starting lead enrichment and email generation...')

      const managerResponse = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Process campaign: ${campaign.name}. Leads: ${JSON.stringify(campaign.leads.map(l => ({ name: l.name, email: l.email })))}`,
          agent_id: '6902a3990c12dba4cbb8313d',
        }),
      })

      const managerData = await managerResponse.json()

      if (!managerData.success) {
        setProcessingStatus(`Error: ${managerData.error}`)
        return
      }

      // Parse the manager response
      const managerResult = managerData.response
      const reviewData: ReviewPackage = {
        campaign_name: managerResult.campaign_name || campaign.name,
        leads_processed: managerResult.metadata?.leads_processed || campaign.leads.length,
        enrichment_success_rate: managerResult.metadata?.enrichment_success_rate || 0,
        email_generation_status: managerResult.metadata?.email_generation_status || 'Complete',
        review_items: managerResult.review_package || [],
        enriched_leads: managerResult.review_package?.map((item: any) => ({
          lead_name: item.lead_name || '',
          lead_email: item.lead_email || '',
          company_info: item.company_info || {},
          enrichment_data: item.enrichment_data || {},
          opportunities: item.opportunities || [],
        })) || [],
        email_drafts: managerResult.review_package?.map((item: any) => ({
          lead_name: item.lead_name || '',
          lead_email: item.lead_email || '',
          email_draft: item.email_draft || {
            subject_line: '',
            email_body: '',
            personalization_elements: [],
          },
          confidence: item.confidence || 0,
        })) || [],
      }

      setReviewPackage(reviewData)

      // Update campaign with enriched data
      const updatedCampaign: Campaign = {
        ...campaign,
        status: 'review',
        enrichedLeads: reviewData.enriched_leads,
        emailDrafts: reviewData.email_drafts,
      }

      setCurrentCampaign(updatedCampaign)
      handleSaveCampaign(updatedCampaign)
      setCurrentPage('review')
      setProcessingStatus('')
    } catch (error) {
      console.error('Error during enrichment and generation:', error)
      setProcessingStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleSendEmails = async (approvedDrafts: EmailDraft[]) => {
    if (!currentCampaign) return

    setIsProcessing(true)
    setProcessingStatus('Preparing to send emails...')

    try {
      // Call Email Delivery Agent
      setProcessingStatus('Sending emails via Gmail...')

      const deliveryResponse = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Send emails for campaign: ${currentCampaign.name}. Emails: ${JSON.stringify(approvedDrafts.map(d => ({
            to: d.lead_email,
            subject: d.email_draft.subject_line,
            body: d.email_draft.email_body,
          })))}`,
          agent_id: '6902a3b2e26dd0e03684e311',
        }),
      })

      const deliveryData = await deliveryResponse.json()

      if (!deliveryData.success) {
        setProcessingStatus(`Error: ${deliveryData.error}`)
        return
      }

      // Update campaign with sent emails
      const deliveryResult = deliveryData.response
      const sentEmails = approvedDrafts.map((draft, index) => ({
        ...draft,
        status: 'sent' as const,
        messageId: `msg-${Date.now()}-${index}`,
        sentAt: new Date().toISOString(),
      }))

      const updatedCampaign: Campaign = {
        ...currentCampaign,
        status: 'sent',
        sentEmails,
      }

      setCurrentCampaign(updatedCampaign)
      handleSaveCampaign(updatedCampaign)
      setCurrentPage('history')
      setProcessingStatus('')
    } catch (error) {
      console.error('Error sending emails:', error)
      setProcessingStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header campaignName={currentCampaign?.name} />

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {currentPage === 'dashboard' && <Dashboard onStartCampaign={handleStartNewCampaign} />}

          {currentPage === 'new-campaign' && currentCampaign && (
            <NewCampaign
              campaign={currentCampaign}
              onSave={handleSaveCampaign}
              onEnrichAndGenerate={handleEnrichAndGenerate}
              isProcessing={isProcessing}
              processingStatus={processingStatus}
            />
          )}

          {currentPage === 'review' && currentCampaign && reviewPackage && (
            <CampaignReview
              campaign={currentCampaign}
              reviewPackage={reviewPackage}
              onSendEmails={handleSendEmails}
              isProcessing={isProcessing}
              processingStatus={processingStatus}
            />
          )}

          {currentPage === 'history' && (
            <CampaignHistory
              campaigns={campaigns}
              onSelectCampaign={(campaign) => {
                setCurrentCampaign(campaign)
                setCurrentPage('review')
              }}
            />
          )}

          {currentPage === 'settings' && <Settings />}
        </main>
      </div>
    </div>
  )
}
