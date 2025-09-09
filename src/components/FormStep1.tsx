import React, { useState } from 'react';
import { User, Phone, Mail, MapPin, CreditCard } from 'lucide-react';

interface FormStep1Data {
  nom: string;
  telephone: string;
  email: string;
  localite: string;
  numeroCNI: string;
}

interface FormStep1Props {
  data: FormStep1Data;
  onChange: (data: FormStep1Data) => void;
  onNext: () => void;
}

export default function FormStep1({ data, onChange, onNext }: FormStep1Props) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const isFormValid = () => {
    return data.nom && data.email && data.numeroCNI && data.localite;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Identification du demandeur</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Nom complet*"
            value={data.nom}
            onChange={(e) => handleInputChange('nom', e.target.value)}
            onFocus={() => setFocusedField('nom')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'nom' || data.nom ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="relative">
          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="tel"
            placeholder="Numéro de téléphone"
            value={data.telephone}
            onChange={(e) => handleInputChange('telephone', e.target.value)}
            onFocus={() => setFocusedField('telephone')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'telephone' ? 'border-green-500' : 'border-gray-300'}
            `}
          />
        </div>

        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="email"
            placeholder="Email*"
            value={data.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'email' || data.email ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={data.localite}
            onChange={(e) => handleInputChange('localite', e.target.value)}
            onFocus={() => setFocusedField('localite')}
            onBlur={() => setFocusedField(null)}
            aria-label="Localité / Région"
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none bg-white
              ${focusedField === 'localite' || data.localite ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          >
            <option value="">Localité / Région</option>
            <option value="centre">Centre</option>
            <option value="littoral">Littoral</option>
            <option value="ouest">Ouest</option>
            <option value="nord">Nord</option>
            <option value="extrême-nord">Extrême-Nord</option>
            <option value="adamaoua">Adamaoua</option>
            <option value="est">Est</option>
            <option value="nord-ouest">Nord-Ouest</option>
            <option value="sud-ouest">Sud-Ouest</option>
            <option value="sud">Sud</option>
          </select>
        </div>

        <div className="relative">
          <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Numéro CNI*"
            value={data.numeroCNI}
            onChange={(e) => handleInputChange('numeroCNI', e.target.value)}
            onFocus={() => setFocusedField('numeroCNI')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'numeroCNI' || data.numeroCNI ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={!isFormValid()}
            className={`w-full py-3 rounded-lg font-semibold text-white transition-colors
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