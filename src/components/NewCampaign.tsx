'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { X, Plus, Loader2, AlertCircle } from 'lucide-react'
import type { Campaign, CampaignLead } from '@/types/campaign'

interface NewCampaignProps {
  campaign: Campaign
  onSave: (campaign: Campaign) => void
  onEnrichAndGenerate: (campaign: Campaign) => void
  isProcessing: boolean
  processingStatus: string
}

export function NewCampaign({
  campaign,
  onSave,
  onEnrichAndGenerate,
  isProcessing,
  processingStatus,
}: NewCampaignProps) {
  const [campaignName, setCampaignName] = useState(campaign.name)
  const [leads, setLeads] = useState<CampaignLead[]>(campaign.leads)
  const [newLeadName, setNewLeadName] = useState('')
  const [newLeadEmail, setNewLeadEmail] = useState('')
  const [newLeadCompany, setNewLeadCompany] = useState('')
  const [csvInput, setCsvInput] = useState('')
  const [showCsvInput, setShowCsvInput] = useState(false)
  const [error, setError] = useState('')

  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!newLeadName.trim() || !newLeadEmail.trim()) {
      setError('Please enter both name and email')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newLeadEmail)) {
      setError('Please enter a valid email address')
      return
    }

    const newLead: CampaignLead = {
      name: newLeadName.trim(),
      email: newLeadEmail.trim(),
      company: newLeadCompany.trim() || undefined,
    }

    setLeads([...leads, newLead])
    setNewLeadName('')
    setNewLeadEmail('')
    setNewLeadCompany('')
  }

  const handleRemoveLead = (index: number) => {
    setLeads(leads.filter((_, i) => i !== index))
  }

  const handleParseCsv = () => {
    setError('')
    try {
      const lines = csvInput.trim().split('\n')
      const newLeads: CampaignLead[] = []

      lines.forEach((line, index) => {
        const parts = line.split(',').map(p => p.trim())
        if (parts.length >= 2) {
          const name = parts[0]
          const email = parts[1]
          const company = parts[2] || undefined

          if (name && email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newLeads.push({ name, email, company })
          }
        }
      })

      if (newLeads.length === 0) {
        setError('No valid leads found. Please check the CSV format: Name, Email, Company (optional)')
        return
      }

      setLeads([...leads, ...newLeads])
      setCsvInput('')
      setShowCsvInput(false)
    } catch (err) {
      setError('Failed to parse CSV. Please check the format.')
    }
  }

  const handleSave = () => {
    if (!campaignName.trim()) {
      setError('Campaign name is required')
      return
    }

    if (leads.length === 0) {
      setError('Please add at least one lead')
      return
    }

    const updatedCampaign: Campaign = {
      ...campaign,
      name: campaignName.trim(),
      leads,
    }

    onSave(updatedCampaign)
    setError('')
  }

  const handleEnrich = () => {
    if (!campaignName.trim()) {
      setError('Campaign name is required')
      return
    }

    if (leads.length === 0) {
      setError('Please add at least one lead')
      return
    }

    const updatedCampaign: Campaign = {
      ...campaign,
      name: campaignName.trim(),
      leads,
    }

    onEnrichAndGenerate(updatedCampaign)
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Create New Campaign</h2>
        <p className="text-gray-600 mt-2">Set up your lead list and configure campaign details</p>
      </div>

      {/* Campaign Name */}
      <Card className="p-6 mb-6">
        <label className="block text-sm font-medium text-gray-900 mb-2">Campaign Name</label>
        <Input
          type="text"
          placeholder="e.g., Q4 Tech Leads Campaign"
          value={campaignName}
          onChange={(e) => setCampaignName(e.target.value)}
          className="w-full"
          disabled={isProcessing}
        />
        <p className="text-xs text-gray-500 mt-2">Give your campaign a descriptive name</p>
      </Card>

      {/* Leads Section */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Leads</h3>
          <div className="flex gap-2">
            <Button
              onClick={() => setShowCsvInput(!showCsvInput)}
              variant="outline"
              size="sm"
              disabled={isProcessing}
            >
              {showCsvInput ? 'Cancel' : 'Import CSV'}
            </Button>
          </div>
        </div>

        {/* CSV Input */}
        {showCsvInput && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Paste CSV (Name, Email, Company)
            </label>
            <textarea
              value={csvInput}
              onChange={(e) => setCsvInput(e.target.value)}
              placeholder="John Doe, john@example.com, Acme Corp
Jane Smith, jane@example.com, TechCorp"
              className="w-full h-24 p-3 border border-gray-300 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-2 mt-3">
              <Button
                onClick={handleParseCsv}
                className="bg-blue-600 hover:bg-blue-700 text-white"
                size="sm"
                disabled={isProcessing || !csvInput.trim()}
              >
                Import
              </Button>
              <Button
                onClick={() => setShowCsvInput(false)}
                variant="outline"
                size="sm"
                disabled={isProcessing}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Add Lead Form */}
        <form onSubmit={handleAddLead} className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <Input
              type="text"
              placeholder="First & Last Name"
              value={newLeadName}
              onChange={(e) => setNewLeadName(e.target.value)}
              disabled={isProcessing}
            />
            <Input
              type="email"
              placeholder="Email Address"
              value={newLeadEmail}
              onChange={(e) => setNewLeadEmail(e.target.value)}
              disabled={isProcessing}
            />
            <Input
              type="text"
              placeholder="Company (optional)"
              value={newLeadCompany}
              onChange={(e) => setNewLeadCompany(e.target.value)}
              disabled={isProcessing}
            />
            <Button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white"
              disabled={isProcessing}
            >
              <Plus size={18} />
              <span>Add Lead</span>
            </Button>
          </div>
        </form>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3 items-start">
            <AlertCircle size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        )}

        {/* Leads List */}
        {leads.length > 0 && (
          <div className="space-y-2">
            {leads.map((lead, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{lead.name}</p>
                  <p className="text-sm text-gray-500">{lead.email}</p>
                  {lead.company && <p className="text-xs text-gray-400">{lead.company}</p>}
                </div>
                <button
                  onClick={() => handleRemoveLead(index)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  disabled={isProcessing}
                >
                  <X size={18} />
                </button>
              </div>
            ))}
          </div>
        )}

        {leads.length === 0 && !showCsvInput && (
          <div className="text-center py-8 text-gray-500">
            <p>No leads added yet. Add your first lead above.</p>
          </div>
        )}

        <div className="mt-4 text-sm text-gray-600">
          {leads.length} lead{leads.length !== 1 ? 's' : ''} added
        </div>
      </Card>

      {/* Processing Status */}
      {isProcessing && (
        <Card className="p-6 mb-6 bg-blue-50 border-blue-200">
          <div className="flex items-center gap-3">
            <Loader2 className="text-blue-600 animate-spin" size={20} />
            <div>
              <p className="font-medium text-blue-900">Processing...</p>
              <p className="text-sm text-blue-700">{processingStatus}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Actions */}
      <div className="flex gap-4">
        <Button
          onClick={handleSave}
          variant="outline"
          className="px-6 py-2"
          disabled={isProcessing || leads.length === 0 || !campaignName.trim()}
        >
          Save Campaign
        </Button>
        <Button
          onClick={handleEnrich}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 flex items-center gap-2"
          disabled={isProcessing || leads.length === 0 || !campaignName.trim()}
        >
          {isProcessing && <Loader2 className="animate-spin" size={18} />}
          <span>Enrich & Generate Emails</span>
        </Button>
      </div>
    </div>
  )
}
