// Types pour le permis de pêche artisanale

export interface PermisPecheData {
  // Informations personnelles (étape 1)
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  adresseComplete: string;
  
  // Type de permis (étape 2)
  type_permit: string;
  
  // Documents requis (étape 3)
  stamped_request: File | null;
  photos: File | null;
  fishing_gear_info: File | null;
  boat_info: File | null;
  
  // Champs automatiques
  initiateur_id?: string;
}

export interface PermisPecheResponse {
  success: boolean;
  reference?: string;
  permit_id?: number;
  error?: string;
  message?: string;
}

export interface PermisPecheStatus {
  id: number;
  reference: string;
  state: 'draft' | 'admin_check' | 'deep_analysis' | 'approved' | 'rejected';
  date_demande: string;
  type_permit: string;
  applicant_name: string;
}