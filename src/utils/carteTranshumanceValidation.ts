// Utilitaires de validation pour la carte de transhumance
import { CarteTranshumanceData } from '../types/carte-transhumance';

export interface ValidationError {
  field: string;
  message: string;
}

export const validateCarteTranshumance = (data: CarteTranshumanceData): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Validation des informations d'authentification
  if (!data.nom?.trim()) {
    errors.push({ field: 'nom', message: 'Le nom est requis' });
  }
  
  if (!data.email?.trim()) {
    errors.push({ field: 'email', message: 'L\'email est requis' });
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.push({ field: 'email', message: 'Format d\'email invalide' });
  }
  
  if (!data.mot_de_passe?.trim()) {
    errors.push({ field: 'mot_de_passe', message: 'Le mot de passe est requis' });
  } else if (data.mot_de_passe.length < 6) {
    errors.push({ field: 'mot_de_passe', message: 'Le mot de passe doit contenir au moins 6 caractères' });
  }

  // Validation des informations de transhumance
  if (!data.proprietaire?.trim()) {
    errors.push({ field: 'proprietaire', message: 'Le nom du propriétaire est requis' });
  }
  
  if (!data.destination?.trim()) {
    errors.push({ field: 'destination', message: 'La destination est requise' });
  }

  // Validation des documents requis
  const requiredDocs = [
    { field: 'demande_timbree', name: 'La demande timbrée' },
    { field: 'photocopie_cni_proprietaire', name: 'La photocopie CNI du propriétaire' },
    { field: 'photocopie_cni_berger', name: 'La photocopie CNI du berger' },
    { field: 'certificat_sanitaire', name: 'Le certificat sanitaire' },
    { field: 'laisser_passer_sanitaire', name: 'Le laisser-passer sanitaire' },
    { field: 'recu_paiement_taxe', name: 'Le reçu de paiement' }
  ];

  requiredDocs.forEach(({ field, name }) => {
    if (!data[field as keyof CarteTranshumanceData]) {
      errors.push({ field, message: `${name} est requis` });
    }
  });

  return errors;
};

export const validateFile = (file: File, maxSizeMB: number = 10): ValidationError[] => {
  const errors: ValidationError[] = [];
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
  const maxSize = maxSizeMB * 1024 * 1024;

  if (!allowedTypes.includes(file.type)) {
    errors.push({ 
      field: 'file', 
      message: 'Type de fichier non autorisé. Seuls les PDF et images (JPG, PNG) sont acceptés.' 
    });
  }

  if (file.size > maxSize) {
    errors.push({ 
      field: 'file', 
      message: `Le fichier est trop volumineux. Taille maximum: ${maxSizeMB}MB` 
    });
  }

  if (file.size === 0) {
    errors.push({ 
      field: 'file', 
      message: 'Le fichier est vide' 
    });
  }

  return errors;
};

export const isFormStepValid = (step: number, data: CarteTranshumanceData): boolean => {
  const errors = validateCarteTranshumance(data);
  
  switch (step) {
    case 1:
      return !errors.some(e => ['nom', 'email', 'mot_de_passe'].includes(e.field));
    case 2:
      return !errors.some(e => ['proprietaire', 'destination'].includes(e.field));
    case 3:
      const requiredDocs = ['demande_timbree', 'photocopie_cni_proprietaire', 'photocopie_cni_berger', 
                           'certificat_sanitaire', 'laisser_passer_sanitaire', 'recu_paiement_taxe'];
      return !errors.some(e => requiredDocs.includes(e.field));
    default:
      return false;
  }
};