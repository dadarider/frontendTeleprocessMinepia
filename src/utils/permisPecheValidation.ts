// Validation pour les permis de pêche artisanale
import { PermisPecheData } from '../types/permis-peche';

export interface ValidationError {
  field: string;
  message: string;
}

export const validatePermisPeche = (data: PermisPecheData): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Validation informations personnelles
  if (!data.nom?.trim()) errors.push({ field: 'nom', message: 'Le nom est requis' });
  if (!data.prenom?.trim()) errors.push({ field: 'prenom', message: 'Le prénom est requis' });
  if (!data.telephone?.trim()) errors.push({ field: 'telephone', message: 'Le téléphone est requis' });
  if (!data.email?.trim()) errors.push({ field: 'email', message: 'L\'email est requis' });
  if (!data.adresseComplete?.trim()) errors.push({ field: 'adresseComplete', message: 'L\'adresse est requise' });

  // Validation email
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push({ field: 'email', message: 'Format email invalide' });
  }

  // Validation téléphone
  if (data.telephone && !/^[+]?[\d\s-()]{8,}$/.test(data.telephone)) {
    errors.push({ field: 'telephone', message: 'Format téléphone invalide' });
  }

  // Validation type de permis
  if (!data.type_permit?.trim()) errors.push({ field: 'type_permit', message: 'Le type de permis est requis' });

  // Validation documents
  if (!data.stamped_request) errors.push({ field: 'stamped_request', message: 'La demande timbrée est requise' });
  if (!data.photos) errors.push({ field: 'photos', message: 'Les photos d\'identité sont requises' });
  if (!data.fishing_gear_info) errors.push({ field: 'fishing_gear_info', message: 'La désignation des engins est requise' });
  if (!data.boat_info) errors.push({ field: 'boat_info', message: 'La désignation des embarcations est requise' });

  return errors;
};

export const validateFile = (file: File): ValidationError[] => {
  const errors: ValidationError[] = [];
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];

  if (file.size > maxSize) {
    errors.push({ field: 'file', message: 'Fichier trop volumineux (max 10MB)' });
  }

  if (!allowedTypes.includes(file.type)) {
    errors.push({ field: 'file', message: 'Type de fichier non autorisé (PDF, JPG, PNG uniquement)' });
  }

  return errors;
};