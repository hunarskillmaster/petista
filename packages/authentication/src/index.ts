export type PetistaRole = 'owner' | 'provider';

export async function getSessionRoles(supabase: import('@supabase/supabase-js').SupabaseClient) {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return { user:null, roles:[] as PetistaRole[], error };
  const { data, error: roleError } = await supabase.from('user_roles').select('role').eq('user_id',user.id);
  return { user, roles:(data ?? []).map(row => row.role as PetistaRole), error:roleError };
}
