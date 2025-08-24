import { useUser } from '@clerk/clerk-react'
import { useEffect, useState } from 'react'
import { supabase } from '@/integrations/supabase/client'

export const useAuth = () => {
  const { user, isSignedIn, isLoaded } = useUser()
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    if (isSignedIn && user) {
      // Create or update user profile in Supabase
      createOrUpdateProfile()
    }
  }, [isSignedIn, user])

  const createOrUpdateProfile = async () => {
    if (!user) return

    try {
      // Check if profile exists
      const { data: existingProfile, error: fetchError } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (fetchError && fetchError.code !== 'PGRST116') {
        // PGRST116 is "not found" error, which is expected for new users
        throw fetchError
      }

      if (!existingProfile) {
        // Create new profile
        const { data, error } = await supabase
          .from('profiles')
          .insert({
            user_id: user.id,
            full_name: user.fullName || `${user.firstName} ${user.lastName}` || 'Unknown Doctor',
            email: user.primaryEmailAddress?.emailAddress,
          })
          .select()
          .single()

        if (error) {
          console.error('Error creating profile:', error)
          return
        }
        setProfile(data)
      } else {
        setProfile(existingProfile)
      }
    } catch (error) {
      // Only log unexpected errors
      if (error.code !== 'PGRST116') {
        console.error('Error managing profile:', error)
      }
    }
  }

  return {
    user,
    profile,
    isSignedIn,
    isLoaded,
    userId: user?.id,
  }
}