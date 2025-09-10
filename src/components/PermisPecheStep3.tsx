import React, { useState } from 'react';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';

interface PermisPecheStep3Data {
  stamped_request: File | null;
  photos: File | null;
  fishing_gear_info: File | null;
  boat_info: File | null;
}

interface PermisPecheStep3Props {
  data: PermisPecheStep3Data;
  onChange: (data: PermisPecheStep3Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function PermisPecheStep3({ data, onChange, onNext, onPrevious }: PermisPecheStep3Props) {
  const [draggedOver, setDraggedOver] = useState<string | null>(null);

  const documents = [
    {
      key: 'stamped_request' as keyof PermisPecheStep3Data,
      label: 'Demande timbrée',
      description: 'Formulaire de demande officiel avec timbre fiscal'
    },
    {
      key: 'photos' as keyof PermisPecheStep3Data,
      label: 'Photos d\'identité 4x4',
      description: 'Deux photos d\'identité récentes format 4x4'
    },
    {
      key: 'fishing_gear_info' as keyof PermisPecheStep3Data,
      label: 'Désignation des engins de pêche',
      description: 'Liste détaillée des équipements de pêche utilisés'
    },
    {
      key: 'boat_info' as keyof PermisPecheStep3Data,
      label: 'Désignation des embarcations et zones',
      description: 'Informations sur les bateaux et zones de pêche'
    }
  ];

  const handleFileChange = (key: keyof PermisPecheStep3Data, file: File | null) => {
    onChange({ ...data, [key]: file });
  };

  const handleDrop = (e: React.DragEvent, key: keyof PermisPecheStep3Data) => {
    e.preventDefault();
    setDraggedOver(null);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileChange(key, files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent, key: string) => {
    e.preventDefault();
    setDraggedOver(key);
  };

  const handleDragLeave = () => {
    setDraggedOver(null);
  };

  const isFormValid = () => {
    return documents.every(doc => data[doc.key] !== null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Documents requis</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {documents.map((doc) => (
          <div key={doc.key} className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-medium text-gray-800">{doc.label}</h3>
                <p className="text-sm text-gray-600 mt-1">{doc.description}</p>
              </div>
              {data[doc.key] && (
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
              )}
            </div>

            {data[doc.key] ? (
              <div className="flex items-center justify-between bg-green-50 p-3 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-800">
                    {data[doc.key]!.name}
                  </span>
                  <span className="text-xs text-green-600">
                    ({(data[doc.key]!.size / 1024 / 1024).toFixed(2)} MB)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleFileChange(doc.key, null)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div
                className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer
                  ${draggedOver === doc.key 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-300 hover:border-gray-400'
                  }`}
                onDrop={(e) => handleDrop(e, doc.key)}
                onDragOver={(e) => handleDragOver(e, doc.key)}
                onDragLeave={handleDragLeave}
                onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.accept = '.pdf,.jpg,.jpeg,.png';
                  input.onchange = (e) => {
                    const file = (e.target as HTMLInputElement).files?.[0];
                    if (file) handleFileChange(doc.key, file);
                  };
                  input.click();
                }}
              >
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  Cliquez ou glissez-déposez votre fichier ici
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  PDF, JPG, PNG (max 10MB)
                </p>
              </div>
            )}
          </div>
        ))}

        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="font-medium text-yellow-800 mb-2">Important</h3>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Tous les documents doivent être lisibles et en bon état</li>
            <li>• Les fichiers acceptés : PDF, JPG, PNG (maximum 10MB chacun)</li>
            <li>• Assurez-vous que les informations sont complètes et exactes</li>
          </ul>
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
            Soumettre la demande
          </button>
        </div>
      </form>
    </div>
  );
}