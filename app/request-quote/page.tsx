'use client'

import { useState } from 'react'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { buildQuoteMessage, whatsappLink, type QuoteRequest } from '@/lib/whatsapp'
import { PageHeader } from '@/components/shared/page-header'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { categories } from '@/lib/categories'

export default function RequestQuotePage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<QuoteRequest>({
    name: '',
    phone: '',
    email: '',
    product: '',
    tileSize: '',
    quantity: '',
    location: '',
    requirements: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Validate required fields
    if (!formData.name.trim() || !formData.phone.trim() || !formData.product.trim() || !formData.quantity.trim() || !formData.location.trim()) {
      toast.error('Please fill in all required fields')
      setIsSubmitting(false)
      return
    }

    // Generate WhatsApp message
    const message = buildQuoteMessage(formData)
    const whatsappUrl = whatsappLink(message)

    // Open WhatsApp
    window.open(whatsappUrl, '_blank')

    toast.success('Quote request prepared for WhatsApp', {
      description: 'Please press Send in WhatsApp to submit your request.',
      duration: 5000,
    })

    setIsSubmitting(false)
  }

  const handleInputChange = (field: keyof QuoteRequest, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <>
      <PageHeader
        eyebrow="Request a Quote"
        title="Get a Custom Quote"
        breadcrumbs={[
          { name: 'Request Quote', href: '/request-quote' },
        ]}
      />

      <div className="container-page py-8 md:py-12">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 text-center">
            <p className="text-muted-foreground">
              Tell us about your project and we'll provide a personalized quotation including pricing, availability and delivery charges.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 rounded-lg border bg-card p-6 md:p-8">
            <div className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">
                    Phone Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="e.g. 0712 345 678"
                    className="h-11"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address (Optional)</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your@email.com"
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="product">
                  Product Interest <span className="text-destructive">*</span>
                </Label>
                <Select onValueChange={(value) => handleInputChange('product', value)}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select a product or category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.slug} value={cat.name}>
                        {cat.name}
                      </SelectItem>
                    ))}
                    <SelectItem value="Custom">Custom / Not sure</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="tileSize">Tile Size (Optional)</Label>
                  <Input
                    id="tileSize"
                    type="text"
                    value={formData.tileSize}
                    onChange={(e) => handleInputChange('tileSize', e.target.value)}
                    placeholder="e.g. 60x60 cm"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity">
                    Quantity Required <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="quantity"
                    type="text"
                    required
                    value={formData.quantity}
                    onChange={(e) => handleInputChange('quantity', e.target.value)}
                    placeholder="e.g. 20 boxes or 50 m²"
                    className="h-11"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">
                  Project Location <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="location"
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="e.g. Westlands, Nairobi"
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="requirements">Additional Requirements (Optional)</Label>
                <Textarea
                  id="requirements"
                  value={formData.requirements}
                  onChange={(e) => handleInputChange('requirements', e.target.value)}
                  placeholder="Any specific requirements, design preferences, or questions..."
                  rows={4}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                'Preparing request...'
              ) : (
                <>
                  <WhatsAppIcon className="size-4" />
                  Send Quote Request on WhatsApp
                </>
              )}
            </button>

            <p className="text-center text-sm text-muted-foreground">
              After clicking, WhatsApp will open with your quote request. Please press Send in WhatsApp to submit.
            </p>
          </form>

          <div className="mt-8 rounded-lg border bg-muted/60 p-6">
            <h3 className="font-display text-sm font-medium">What happens next?</h3>
            <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="font-medium text-foreground">1.</span>
                Submit your quote request on WhatsApp
              </li>
              <li className="flex gap-2">
                <span className="font-medium text-foreground">2.</span>
                Our team reviews your requirements
              </li>
              <li className="flex gap-2">
                <span className="font-medium text-foreground">3.</span>
                We provide a detailed quotation
              </li>
              <li className="flex gap-2">
                <span className="font-medium text-foreground">4.</span>
                Confirm and arrange delivery
              </li>
            </ol>
          </div>
        </div>
      </div>
    </>
  )
}
