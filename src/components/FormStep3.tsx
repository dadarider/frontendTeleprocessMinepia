import React, { useState } from 'react';
import { MapPin, Ruler, Paperclip } from 'lucide-react';

interface FormStep3Data {
  adresse: string;
  superficie: string;
  certificatSanitaire: File | null;
  declarationAnimaux: File | null;
  photocopieCNI: File | null;
  recuPaiement: File | null;
}

interface FormStep3Props {
  data: FormStep3Data;
  onChange: (data: FormStep3Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function FormStep3({ data, onChange, onNext, onPrevious }: FormStep3Props) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string | File | null) => {
    onChange({ ...data, [field]: value });
  };

  const isFormValid = () => {
    return (
      data.adresse &&
      data.superficie &&
      data.certificatSanitaire &&
      data.declarationAnimaux &&
      data.photocopieCNI &&
      data.recuPaiement
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Informations complémentaires</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          <textarea
            placeholder="Adresse de la parcelle ou du site de production"
            value={data.adresse}
            onChange={(e) => handleInputChange('adresse', e.target.value)}
            onFocus={() => setFocusedField('adresse')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors resize-none h-20
              ${focusedField === 'adresse' || data.adresse ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="relative">
          <Ruler className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Superficie estimée (ha)"
            value={data.superficie}
            onChange={(e) => handleInputChange('superficie', e.target.value)}
            onFocus={() => setFocusedField('superficie')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'superficie' || data.superficie ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-700 mb-3">Pièces à fournir :</h3>
          
          <div className="relative">
            <Paperclip className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="file"
              aria-label="Certificat sanitaire"
              onChange={(e) => handleInputChange('certificatSanitaire', e.target.files?.[0] || null)}
              onFocus={() => setFocusedField('certificatSanitaire')}
              onBlur={() => setFocusedField(null)}
              className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
                ${focusedField === 'certificatSanitaire' || data.certificatSanitaire ? 'border-green-500' : 'border-gray-300'}
              `}
              required
            />
            <label className="block mt-1 text-sm text-gray-600 pl-10">Certificat sanitaire</label>
            {data.certificatSanitaire && <div className="mt-1 text-sm text-green-600 pl-10">✓ {data.certificatSanitaire?.name || 'Fichier sélectionné'}</div>}
          </div>

          <div className="relative">
            <Paperclip className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="file"
              aria-label="Déclaration des animaux ou denrées"
              onChange={(e) => handleInputChange('declarationAnimaux', e.target.files?.[0] || null)}
              onFocus={() => setFocusedField('declarationAnimaux')}
              onBlur={() => setFocusedField(null)}
              className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
                ${focusedField === 'declarationAnimaux' || data.declarationAnimaux ? 'border-green-500' : 'border-gray-300'}
              `}
              required
            />
            <label className="block mt-1 text-sm text-gray-600 pl-10">Déclaration des animaux ou denrées</label>
            {data.declarationAnimaux && <div className="mt-1 text-sm text-green-600 pl-10">✓ {data.declarationAnimaux?.name || 'Fichier sélectionné'}</div>}
          </div>

          <div className="relative">
            <Paperclip className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="file"
              aria-label="Photocopie de CNI"
              onChange={(e) => handleInputChange('photocopieCNI', e.target.files?.[0] || null)}
              onFocus={() => setFocusedField('photocopieCNI')}
              onBlur={() => setFocusedField(null)}
              className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
                ${focusedField === 'photocopieCNI' || data.photocopieCNI ? 'border-green-500' : 'border-gray-300'}
              `}
              required
            />
            <label className="block mt-1 text-sm text-gray-600 pl-10">Photocopie de CNI</label>
            {data.photocopieCNI && <div className="mt-1 text-sm text-green-600 pl-10">✓ {data.photocopieCNI?.name || 'Fichier sélectionné'}</div>}
          </div>

          <div className="relative">
            <Paperclip className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="file"
              aria-label="Reçu de paiement de la taxe d'inspection sanitaire vétérinaire"
              onChange={(e) => handleInputChange('recuPaiement', e.target.files?.[0] || null)}
              onFocus={() => setFocusedField('recuPaiement')}
              onBlur={() => setFocusedField(null)}
              className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
                ${focusedField === 'recuPaiement' || data.recuPaiement ? 'border-green-500' : 'border-gray-300'}
              `}
              required
            />
            <label className="block mt-1 text-sm text-gray-600 pl-10">Reçu de paiement de la taxe d'inspection sanitaire vétérinaire</label>
            {data.recuPaiement && <div className="mt-1 text-sm text-green-600 pl-10">✓ {data.recuPaiement?.name || 'Fichier sélectionné'}</div>}
          </div>
        </div>

        <div className="flex space-x-4 pt-4">
          <button
            type="button"
            onClick={onPrevious}
            className="flex-1 py-3 px-6 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 transition-colors"
          >
            ← Précédent
          </button>
          <button
            type="submit"
            disabled={!isFormValid()}
            className={`flex-1 py-3 rounded-lg font-semibold text-white transition-colors
              ${isFormValid() 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-gray-400 cursor-not-allowed'
              }`}
          >
            Suivant
          </button>
        </div>
      </form>
    </div>
  );
}