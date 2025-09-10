import React, { useState } from 'react';
import FormStep1 from './FormStep1';
import PermisPecheStep2 from './PermisPecheStep2';
import PermisPecheStep3 from './PermisPecheStep3';
import StepIndicator from './StepIndicator';
import SuccessModal from './SuccessModal';
import Notification from './Notification';
import { createPermisPeche } from '../services/permisPecheApi';
import { PermisPecheData } from '../types/permis-peche';

export default function PermisPecheForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [submissionResult, setSubmissionResult] = useState<{
    reference?: string;
    message?: string;
  }>({});

  const [formData, setFormData] = useState<PermisPecheData>({
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    adresseComplete: '',
    type_permit: '',
    stamped_request: null,
    photos: null,
    fishing_gear_info: null,
    boat_info: null,
  });

  const steps = [
    { number: 1, title: 'Informations personnelles' },
    { number: 2, title: 'Type de permis' },
    { number: 3, title: 'Documents requis' }
  ];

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
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const result = await createPermisPeche(formData);
      
      if (result.success) {
        setSubmissionResult({
          reference: result.reference,
          message: result.message
        });
        setShowSuccess(true);
        setNotification({
          type: 'success',
          message: 'Demande de permis soumise avec succès !'
        });
      } else {
        setNotification({
          type: 'error',
          message: result.error || 'Erreur lors de la soumission'
        });
      }
    } catch (error) {
      setNotification({
        type: 'error',
        message: 'Erreur de connexion. Veuillez réessayer.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    // Reset form
    setFormData({
      nom: '',
      prenom: '',
      telephone: '',
      email: '',
      adresseComplete: '',
      type_permit: '',
      stamped_request: null,
      photos: null,
      fishing_gear_info: null,
      boat_info: null,
    });
    setCurrentStep(1);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <StepIndicator steps={steps} currentStep={currentStep} />
      
      <div className="mt-8">
        {currentStep === 1 && (
          <FormStep1
            data={{
              nom: formData.nom,
              prenom: formData.prenom,
              telephone: formData.telephone,
              email: formData.email,
              adresseComplete: formData.adresseComplete
            }}
            onChange={handleStep1Change}
            onNext={handleNext}
            onPrevious={() => {}}
            showPrevious={false}
          />
        )}

        {currentStep === 2 && (
          <PermisPecheStep2
            data={{ type_permit: formData.type_permit }}
            onChange={handleStep2Change}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )}

        {currentStep === 3 && (
          <PermisPecheStep3
            data={{
              stamped_request: formData.stamped_request,
              photos: formData.photos,
              fishing_gear_info: formData.fishing_gear_info,
              boat_info: formData.boat_info
            }}
            onChange={handleStep3Change}
            onNext={handleSubmit}
            onPrevious={handlePrevious}
          />
        )}
      </div>

      {isSubmitting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
              <span className="text-gray-700">Soumission en cours...</span>
            </div>
          </div>
        </div>
      )}

      {showSuccess && (
        <SuccessModal
          isOpen={showSuccess}
          onClose={handleSuccessClose}
          title="Demande de permis soumise !"
          message={submissionResult.message || 'Votre demande a été enregistrée avec succès.'}
          reference={submissionResult.reference}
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
  );
}