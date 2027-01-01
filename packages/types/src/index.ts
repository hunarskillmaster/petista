export type PetistaRole = 'owner' | 'provider';
export type Profile = { id:string; display_name:string|null; avatar_url:string|null; created_at:string; updated_at:string };
export type UserAddress = { id:string; user_id:string; label:string; line1:string; line2:string|null; city:string; region:string|null; postal_code:string; country:string; created_at:string; updated_at:string };
