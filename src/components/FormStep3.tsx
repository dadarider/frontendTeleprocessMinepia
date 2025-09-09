import React, { useState } from 'react';
import { MapPin, Ruler, Paperclip } from 'lucide-react';

interface FormStep3Data {
  adresse: string;
  superficie: string;
  piecesJointes: string;
}

interface FormStep3Props {
  data: FormStep3Data;
  onChange: (data: FormStep3Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function FormStep3({ data, onChange, onNext, onPrevious }: FormStep3Props) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const isFormValid = () => {
    return data.adresse && data.superficie;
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

        <div className="relative">
          <Paperclip className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="file"
            multiple
            aria-label="Pièces jointes"
            onChange={(e) => handleInputChange('piecesJointes', e.target.files ? Array.from(e.target.files).map(f => f.name).join(', ') : '')}
            onFocus={() => setFocusedField('piecesJointes')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'piecesJointes' ? 'border-green-500' : 'border-gray-300'}
            `}
          />
          <div className="mt-1 text-sm text-gray-500 pl-10">
            {data.piecesJointes && `Fichiers sélectionnés: ${data.piecesJointes}`}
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