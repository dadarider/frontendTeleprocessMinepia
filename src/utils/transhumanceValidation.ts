// Validation pour les cartes de transhumance
import { CarteTranshumanceData } from '../types/carte-transhumance';

export interface ValidationError {
  field: string;
  message: string;
}

export const validateCarteTranshumance = (data: CarteTranshumanceData): ValidationError[] => {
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

  // Validation spécifique transhumance
  if (!data.proprietaire?.trim()) errors.push({ field: 'proprietaire', message: 'Le nom du propriétaire est requis' });
  if (!data.destination?.trim()) errors.push({ field: 'destination', message: 'La destination est requise' });

  // Validation documents
  if (!data.demande_timbree) errors.push({ field: 'demande_timbree', message: 'La demande timbrée est requise' });
  if (!data.photocopie_cni_proprietaire) errors.push({ field: 'photocopie_cni_proprietaire', message: 'La CNI du propriétaire est requise' });
  if (!data.photocopie_cni_berger) errors.push({ field: 'photocopie_cni_berger', message: 'La CNI du berger est requise' });
  if (!data.certificat_sanitaire) errors.push({ field: 'certificat_sanitaire', message: 'Le certificat sanitaire est requis' });
  if (!data.laisser_passer_sanitaire) errors.push({ field: 'laisser_passer_sanitaire', message: 'Le laisser passer sanitaire est requis' });
  if (!data.recu_paiement_taxe) errors.push({ field: 'recu_paiement_taxe', message: 'Le reçu de paiement est requis' });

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