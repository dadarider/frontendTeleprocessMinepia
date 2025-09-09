// Service API pour communiquer avec le backend Odoo
import { API_CONFIG, DEMANDE_TYPES, DemandeType } from '../config/api';

// Interface pour les données du formulaire complet
export interface LaissezPasserData {
  // Étape 1
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  adresseComplete: string;
  
  // Étape 2
  typeCommerce: string;
  destinationCommerce: string;
  
  // Étape 3
  adresse: string;
  superficie: string;
  certificatSanitaire: File | null;
  declarationAnimaux: File | null;
  photocopieCNI: File | null;
  recuPaiement: File | null;
}

// Fonction pour créer une demande de laissez-passer
export const createLaissezPasser = async (data: LaissezPasserData, initiateurId: string = '1'): Promise<any> => {
  try {
    // Créer un FormData pour envoyer les fichiers
    const formData = new FormData();
    
    // Ajouter toutes les données du formulaire
    formData.append('initiateur_id', initiateurId);
    formData.append('type_demande', data.typeCommerce);
    formData.append('nom', data.nom);
    formData.append('prenom', data.prenom);
    formData.append('telephone', data.telephone);
    formData.append('email', data.email);
    formData.append('adresse_complete', data.adresseComplete);
    formData.append('destination_commerce', data.destinationCommerce);
    formData.append('adresse_parcelle', data.adresse);
    formData.append('superficie', data.superficie);
    
    // Ajouter les fichiers
    if (data.certificatSanitaire) {
      formData.append('certificat_sanitaire', data.certificatSanitaire);
    }
    if (data.declarationAnimaux) {
      formData.append('declaration_denree', data.declarationAnimaux);
    }
    if (data.photocopieCNI) {
      formData.append('photocopie_cni', data.photocopieCNI);
    }
    if (data.recuPaiement) {
      formData.append('recu_paiement', data.recuPaiement);
    }

    const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CREATE_LAISSEZ_PASSER}`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const result = await response.json();
    return result;
    
  } catch (error) {
    console.error('Erreur lors de la création du laissez-passer:', error);
    throw error;
  }
};

// Fonction pour récupérer le statut d'une demande
export const getLaissezPasserStatus = async (id: number): Promise<any> => {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.GET_LAISSEZ_PASSER}/${id}`, {
      method: 'GET',
      headers: API_CONFIG.DEFAULT_HEADERS,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération du statut:', error);
    throw error;
  }
};