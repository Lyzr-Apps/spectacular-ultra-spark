export interface CampaignLead {
  name: string
  email: string
  company?: string
}

export interface EmailDraft {
  lead_name: string
  lead_email: string
  email_draft: {
    subject_line: string
    email_body: string
    personalization_elements: string[]
  }
  confidence: number
  status?: 'draft' | 'approved' | 'sent' | 'failed'
  messageId?: string
  sentAt?: string
}

export interface EnrichedLead {
  lead_name: string
  lead_email: string
  company_info: {
    name?: string
    industry?: string
    size?: string
    website?: string
    [key: string]: any
  }
  enrichment_data: {
    decision_maker?: string
    title?: string
    recent_news?: string[]
    [key: string]: any
  }
  opportunities: string[]
}

export interface ReviewPackage {
  campaign_name: string
  leads_processed: number
  enrichment_success_rate: number
  email_generation_status: string
  review_items: any[]
  enriched_leads: EnrichedLead[]
  email_drafts: EmailDraft[]
}

export interface Campaign {
  id: string
  name: string
  leads: CampaignLead[]
  status: 'draft' | 'review' | 'sent' | 'completed'
  createdAt: string
  enrichedLeads: EnrichedLead[]
  emailDrafts: EmailDraft[]
  sentEmails: (EmailDraft & { messageId: string; sentAt: string })[]
}
