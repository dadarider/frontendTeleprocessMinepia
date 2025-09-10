import React, { useState } from 'react';
import { Upload, FileText, X } from 'lucide-react';

interface TranshumanceStep3Data {
  demande_timbree: File | null;
  photocopie_cni_proprietaire: File | null;
  photocopie_cni_berger: File | null;
  certificat_sanitaire: File | null;
  laisser_passer_sanitaire: File | null;
  recu_paiement_taxe: File | null;
}

interface TranshumanceStep3Props {
  data: TranshumanceStep3Data;
  onChange: (data: TranshumanceStep3Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function TranshumanceStep3({ data, onChange, onNext, onPrevious }: TranshumanceStep3Props) {
  const [draggedOver, setDraggedOver] = useState<string | null>(null);

  const documents = [
    { key: 'demande_timbree', label: 'Demande timbrée', required: true },
    { key: 'photocopie_cni_proprietaire', label: 'CNI du propriétaire', required: true },
    { key: 'photocopie_cni_berger', label: 'CNI du berger', required: true },
    { key: 'certificat_sanitaire', label: 'Certificat sanitaire', required: true },
    { key: 'laisser_passer_sanitaire', label: 'Laisser passer sanitaire', required: true },
    { key: 'recu_paiement_taxe', label: 'Reçu de paiement de taxe', required: true }
  ];

  const handleFileChange = (key: string, file: File | null) => {
    onChange({ ...data, [key]: file });
  };

  const handleDrop = (e: React.DragEvent, key: string) => {
    e.preventDefault();
    setDraggedOver(null);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileChange(key, files[0]);
    }
  };

  const isFormValid = () => {
    return documents.every(doc => !doc.required || data[doc.key as keyof TranshumanceStep3Data]);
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
        {documents.map((doc) => {
          const file = data[doc.key as keyof TranshumanceStep3Data] as File | null;
          
          return (
            <div key={doc.key} className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                {doc.label} {doc.required && <span className="text-red-500">*</span>}
              </label>
              
              <div
                onDrop={(e) => handleDrop(e, doc.key)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDraggedOver(doc.key);
                }}
                onDragLeave={() => setDraggedOver(null)}
                className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors
                  ${draggedOver === doc.key ? 'border-green-500 bg-green-50' : 'border-gray-300'}
                  ${file ? 'border-green-500 bg-green-50' : ''}
                `}
              >
                {file ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-gray-700">{file.name}</span>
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
                  <div>
                    <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">
                      Glissez-déposez votre fichier ici ou{' '}
                      <label className="text-blue-600 hover:text-blue-700 cursor-pointer">
                        parcourez
                        <input
                          type="file"
                          className="hidden"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => {
                            const file = e.target.files?.[0] || null;
                            handleFileChange(doc.key, file);
                          }}
                        />
                      </label>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG (max 10MB)</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="font-medium text-yellow-800 mb-2">Documents requis</h3>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Tous les documents doivent être lisibles et en bon état</li>
            <li>• Les photocopies doivent être certifiées conformes</li>
            <li>• Formats acceptés : PDF, JPG, PNG (maximum 10MB par fichier)</li>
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
            Soumettre
          </button>
        </div>
      </form>
    </div>
  );
}