import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface TrialResult {
  success: boolean;
  error?: string;
  plan?: string;
  expiresAt?: Date;
}

interface ActivateTrialResponse {
  success: boolean;
  error?: string;
  plan?: string;
  expires_at?: string;
  duration_days?: number;
}

export const useTrial = () => {
  const [isActivating, setIsActivating] = useState(false);

  // The code, its limits and the one-trial-per-user rule are validated in the database.
  const activateTrial = async (code?: string): Promise<TrialResult> => {
    setIsActivating(true);
    try {
      const { data, error } = await supabase.rpc('activate_trial', { _code: code?.trim() || undefined });
      if (error) {
        console.error('Error activating trial:', error);
        return { success: false, error: 'Error al activar la prueba' };
      }

      const result = data as unknown as ActivateTrialResponse;
      if (!result?.success) {
        return { success: false, error: result?.error || 'No se pudo activar la prueba' };
      }

      toast.success(`¡Prueba ${String(result.plan).toUpperCase()} activada por ${result.duration_days} días!`);
      return {
        success: true,
        plan: result.plan,
        expiresAt: result.expires_at ? new Date(result.expires_at) : undefined,
      };
    } catch (error) {
      console.error('Error in activateTrial:', error);
      return { success: false, error: 'Error inesperado' };
    } finally {
      setIsActivating(false);
    }
  };

  const getRemainingDays = (expiresAt: string | null | undefined): number | null => {
    if (!expiresAt) return null;
    const expires = new Date(expiresAt);
    const now = new Date();
    const diffTime = expires.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  return { activateTrial, isActivating, getRemainingDays };
};
