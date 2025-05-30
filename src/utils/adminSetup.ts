
import { supabase } from '@/integrations/supabase/client';

/**
 * Utility function to assign admin role to a user
 * This should only be used for initial setup or by existing admins
 */
export const assignAdminRole = async (userId: string, assignedByUserId?: string) => {
  try {
    const { data, error } = await supabase
      .from('user_roles')
      .insert({
        user_id: userId,
        role: 'admin',
        created_by: assignedByUserId || null
      });

    if (error) {
      console.error('Error assigning admin role:', error);
      return { success: false, error: error.message };
    }

    // Log the role assignment
    await supabase.from('security_logs').insert({
      user_id: assignedByUserId || null,
      action: 'ADMIN_ROLE_ASSIGNED',
      details: { 
        target_user_id: userId,
        role: 'admin'
      },
      severity: 'info'
    });

    return { success: true, data };
  } catch (error: any) {
    console.error('Failed to assign admin role:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Function to check if current user can assign roles
 */
export const canAssignRoles = async (userId: string): Promise<boolean> => {
  try {
    const { data, error } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .eq('role', 'admin')
      .single();

    return !error && !!data;
  } catch (error) {
    console.error('Error checking role assignment permissions:', error);
    return false;
  }
};

/**
 * Function to remove admin role from a user
 */
export const removeAdminRole = async (userId: string, removedByUserId?: string) => {
  try {
    const { error } = await supabase
      .from('user_roles')
      .delete()
      .eq('user_id', userId)
      .eq('role', 'admin');

    if (error) {
      console.error('Error removing admin role:', error);
      return { success: false, error: error.message };
    }

    // Log the role removal
    await supabase.from('security_logs').insert({
      user_id: removedByUserId || null,
      action: 'ADMIN_ROLE_REMOVED',
      details: { 
        target_user_id: userId,
        role: 'admin'
      },
      severity: 'warning'
    });

    return { success: true };
  } catch (error: any) {
    console.error('Failed to remove admin role:', error);
    return { success: false, error: error.message };
  }
};
