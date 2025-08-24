import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus } from 'lucide-react'
import { usePatients } from '@/hooks/usePatients'
import { useConsultations } from '@/hooks/useConsultations'

export default function DigitalRx() {
  const { patients } = usePatients()
  const { upsertConsultation } = useConsultations()

  const [form, setForm] = useState({
    patient_id: '',
    chief_complaint: '',
    examination: {},
    diagnosis: {},
    medication: {},
    procedure: {},
    investigation: {},
    advice: '',
    attachments: [],
    follow_up: '',
    share_with_patient: false,
  })

  const [medicationText, setMedicationText] = useState('')

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    let medicationPayload: any = {}
    const raw = medicationText.trim()
    if (raw.length === 0) {
      medicationPayload = {}
    } else if (raw.startsWith('{') || raw.startsWith('[')) {
      try {
        medicationPayload = JSON.parse(raw)
      } catch {
        medicationPayload = { text: raw }
      }
    } else {
      medicationPayload = { text: raw }
    }

    await upsertConsultation({ ...form, medication: medicationPayload } as any)
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Digital Rx</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-6">
            <div>
              <Label>Patient</Label>
              <Select value={form.patient_id} onValueChange={(v) => setForm(s => ({...s, patient_id: v}))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select patient" />
                </SelectTrigger>
                <SelectContent>
                  {patients.map(p => (
                    <SelectItem key={p.id} value={p.id}>{p.full_name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Chief Complaint</Label>
              <Textarea value={form.chief_complaint} onChange={(e) => setForm(s => ({...s, chief_complaint: e.target.value}))} />
            </div>

            <div>
              <Label>Diagnosis</Label>
              <Textarea value={(form.diagnosis as any).note || ''} onChange={(e) => setForm(s => ({...s, diagnosis: { note: e.target.value }}))} />
            </div>

            <div>
              <Label>Medication</Label>
              <Textarea
                placeholder="JSON list or free text"
                value={medicationText}
                onChange={(e) => setMedicationText(e.target.value)}
              />
            </div>

            <div>
              <Label>Advice</Label>
              <Textarea value={form.advice} onChange={(e) => setForm(s => ({...s, advice: e.target.value}))} />
            </div>

            <div>
              <Label>Follow Up</Label>
              <Input value={form.follow_up} onChange={(e) => setForm(s => ({...s, follow_up: e.target.value}))} />
            </div>

            <div className="flex gap-2">
              <Button type="submit" className="flex-1">
                <Plus className="h-4 w-4 mr-2" /> Save Consultation
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

