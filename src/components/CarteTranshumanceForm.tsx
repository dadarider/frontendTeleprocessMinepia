import React, { useState } from 'react';
import FormStep1 from './FormStep1';
import TranshumanceStep2 from './TranshumanceStep2';
import TranshumanceStep3 from './TranshumanceStep3';
import SuccessModal from './SuccessModal';
import Notification from './Notification';
import { createCarteTranshumance } from '../services/transhumanceApi';
import { CarteTranshumanceData } from '../types/carte-transhumance';

export default function CarteTranshumanceForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reference, setReference] = useState('');

  const [formData, setFormData] = useState<CarteTranshumanceData>({
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    adresseComplete: '',
    proprietaire: '',
    destination: '',
    demande_timbree: null,
    photocopie_cni_proprietaire: null,
    photocopie_cni_berger: null,
    certificat_sanitaire: null,
    laisser_passer_sanitaire: null,
    recu_paiement_taxe: null
  });



  const handleStep1Change = (data: any) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleStep2Change = (data: any) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleStep3Change = (data: any) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleNext = () => {
    setCurrentStep(prev => Math.min(prev + 1, 3));
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const result = await createCarteTranshumance(formData);
      
      if (result.success) {
        setReference(result.reference || '');
        setShowSuccess(true);
        setNotification({ type: 'success', message: 'Demande soumise avec succès!' });
      } else {
        setNotification({ type: 'error', message: result.error || 'Erreur lors de la soumission' });
      }
    } catch (error) {
      setNotification({ type: 'error', message: 'Erreur de connexion au serveur' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    setCurrentStep(1);
    setFormData({
      nom: '',
      prenom: '',
      telephone: '',
      email: '',
      adresseComplete: '',
      proprietaire: '',
      destination: '',
      demande_timbree: null,
      photocopie_cni_proprietaire: null,
      photocopie_cni_berger: null,
      certificat_sanitaire: null,
      laisser_passer_sanitaire: null,
      recu_paiement_taxe: null
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Indicateur de progression */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                  ${currentStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'}
                `}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-16 h-1 mx-2
                    ${currentStep > step ? 'bg-blue-600' : 'bg-gray-300'}
                  `} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-4 text-gray-600">
            Étape {currentStep} sur 3
          </div>
        </div>

        <div>
        {currentStep === 1 && (
          <FormStep1
            data={formData}
            onChange={handleStep1Change}
            onNext={handleNext}
          />
        )}
        
        {currentStep === 2 && (
          <TranshumanceStep2
            data={formData}
            onChange={handleStep2Change}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )}
        
        {currentStep === 3 && (
          <TranshumanceStep3
            data={formData}
            onChange={handleStep3Change}
            onNext={handleSubmit}
            onPrevious={handlePrevious}
          />
        )}
      </div>

      {isSubmitting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-4 text-center">Soumission en cours...</p>
          </div>
        </div>
      )}

      {showSuccess && (
        <SuccessModal
          isOpen={showSuccess}
          onClose={handleSuccessClose}
          reference={reference}
          title="Demande de carte de transhumance soumise"
          message="Votre demande a été enregistrée avec succès. Vous recevrez une notification par email concernant le suivi de votre dossier."
        />
      )}

        {notification && (
          <Notification
            type={notification.type}
            message={notification.message}
            onClose={() => setNotification(null)}
          />
        )}
      </div>
    </div>
  );
}