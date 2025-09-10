import React, { useState } from 'react';
import { User, MapPin } from 'lucide-react';

interface TranshumanceStep2Data {
  proprietaire: string;
  destination: string;
}

interface TranshumanceStep2Props {
  data: TranshumanceStep2Data;
  onChange: (data: TranshumanceStep2Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function TranshumanceStep2({ data, onChange, onNext, onPrevious }: TranshumanceStep2Props) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const isFormValid = () => {
    return data.proprietaire.trim() && data.destination.trim();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Informations de transhumance</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={data.proprietaire}
            onChange={(e) => handleInputChange('proprietaire', e.target.value)}
            onFocus={() => setFocusedField('proprietaire')}
            onBlur={() => setFocusedField(null)}
            placeholder="Nom du propriétaire du bétail*"
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'proprietaire' || data.proprietaire ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={data.destination}
            onChange={(e) => handleInputChange('destination', e.target.value)}
            onFocus={() => setFocusedField('destination')}
            onBlur={() => setFocusedField(null)}
            placeholder="Destination de la transhumance*"
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'destination' || data.destination ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-800 mb-2">Information</h3>
          <p className="text-sm text-blue-700">
            Veuillez indiquer le nom complet du propriétaire du bétail et la destination précise de la transhumance (région, département, commune).
          </p>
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