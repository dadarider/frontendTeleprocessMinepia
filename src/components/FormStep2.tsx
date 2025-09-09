import React, { useState } from 'react';
import { Wheat, Leaf, ChevronDown } from 'lucide-react';

interface FormStep2Data {
  typeCulture: string;
  typeMateriel: string;
  variete: string;
  quantite: string;
  saisonCulturale: string;
}

interface FormStep2Props {
  data: FormStep2Data;
  onChange: (data: FormStep2Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function FormStep2({ data, onChange, onNext, onPrevious }: FormStep2Props) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const isFormValid = () => {
    return data.typeCulture && data.typeMateriel && data.variete && data.quantite && data.saisonCulturale;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Informations sur la demande de certification</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Wheat className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={data.typeCulture}
            onChange={(e) => handleInputChange('typeCulture', e.target.value)}
            onFocus={() => setFocusedField('typeCulture')}
            onBlur={() => setFocusedField(null)}
            aria-label="Type de culture concernée"
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none bg-white
              ${focusedField === 'typeCulture' || data.typeCulture ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          >
            <option value="">Type de culture concernée</option>
            <option value="cereales">Céréales</option>
            <option value="legumineuses">Légumineuses</option>
            <option value="tubercules">Tubercules</option>
            <option value="oleagineuses">Oléagineuses</option>
            <option value="fourrageres">Fourragères</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        <div className="relative">
          <Leaf className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={data.typeMateriel}
            onChange={(e) => handleInputChange('typeMateriel', e.target.value)}
            onFocus={() => setFocusedField('typeMateriel')}
            onBlur={() => setFocusedField(null)}
            aria-label="Type de matériel végétal"
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none bg-white
              ${focusedField === 'typeMateriel' || data.typeMateriel ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          >
            <option value="">Type de matériel végétal</option>
            <option value="semences">Semences</option>
            <option value="plants">Plants</option>
            <option value="boutures">Boutures</option>
            <option value="tubercules-semences">Tubercules-semences</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        <div className="relative">
          <Leaf className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={data.variete}
            onChange={(e) => handleInputChange('variete', e.target.value)}
            onFocus={() => setFocusedField('variete')}
            onBlur={() => setFocusedField(null)}
            aria-label="Variété"
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none bg-white
              ${focusedField === 'variete' || data.variete ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          >
            <option value="">Variété</option>
            <option value="variete1">Variété 1</option>
            <option value="variete2">Variété 2</option>
            <option value="variete3">Variété 3</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Quantité à certifier (en kg / nombre de plants)"
            value={data.quantite}
            onChange={(e) => handleInputChange('quantite', e.target.value)}
            onFocus={() => setFocusedField('quantite')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-4 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'quantite' || data.quantite ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="relative">
          <Leaf className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={data.saisonCulturale}
            onChange={(e) => handleInputChange('saisonCulturale', e.target.value)}
            onFocus={() => setFocusedField('saisonCulturale')}
            onBlur={() => setFocusedField(null)}
            aria-label="Saison culturale"
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none bg-white
              ${focusedField === 'saisonCulturale' || data.saisonCulturale ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          >
            <option value="">Saison culturale</option>
            <option value="saison-seche">Saison sèche</option>
            <option value="saison-pluvieuse">Saison pluvieuse</option>
            <option value="contre-saison">Contre-saison</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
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