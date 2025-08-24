import { useState, useEffect } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { useAuth } from './useAuth'
import { useToast } from '@/hooks/use-toast'

export type ConsultationSection = {
  chief_complaint?: string | null
  examination?: any | null
  diagnosis?: any | null
  medication?: any | null
  procedure?: any | null
  investigation?: any | null
  advice?: string | null
  attachments?: any | null
  follow_up?: string | null
  share_with_patient?: boolean
}

export const useConsultations = () => {
  const [consultations, setConsultations] = useState([])
  const [loading, setLoading] = useState(true)
  const { userId } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    if (userId) {
      fetchConsultations()
    }
  }, [userId])

  const fetchConsultations = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('consultations')
        .select(`*, patients ( id, full_name, phone, email )`)
        .eq('doctor_id', userId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setConsultations(data || [])
    } catch (error) {
      console.error('Error fetching consultations:', error)
      toast({ title: 'Error', description: 'Failed to fetch consultations', variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  const upsertConsultation = async (payload: { id?: string } & ConsultationSection & { patient_id: string, appointment_id?: string | null }) => {
    try {
      const base = {
        doctor_id: userId,
        ...payload,
      }
      const { data, error } = await supabase
        .from('consultations')
        .upsert(base)
        .select(`*, patients ( id, full_name, phone, email )`)
        .single()

      if (error) throw error
      setConsultations(prev => {
        const found = prev.find(c => c.id === data.id)
        return found ? prev.map(c => c.id === data.id ? data : c) : [data, ...prev]
      })
      return data
    } catch (error) {
      console.error('Error saving consultation:', error)
      toast({ title: 'Error', description: 'Failed to save consultation', variant: 'destructive' })
      throw error
    }
  }

  return { consultations, loading, fetchConsultations, upsertConsultation }
}

