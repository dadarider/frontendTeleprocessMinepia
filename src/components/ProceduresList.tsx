import React from 'react';
import { FileText, ChevronRight } from 'lucide-react';

interface Procedure {
  id: string;
  title: string;
  icon: string;
}

interface ProceduresListProps {
  onProcedureClick: (procedure: Procedure) => void;
  searchTerm: string;
  filterStatus: string;
}

const procedures: Procedure[] = [
  {
    id: '1',
    title: 'Suivi des opérations de Certification des semences et plants',
    icon: '📄'
  },
  {
    id: '2',
    title: 'Procédure de soumission du dossier de Certification des appareils de traitements phytosanitaires',
    icon: '📋'
  },
  {
    id: '3',
    title: 'Procédure de soumission du dossier d\'homologation (d\'autorisation de mise sur le marché) des engrais et fertilisants',
    icon: '📋'
  },
  {
    id: '4',
    title: 'Demande de financement pour construction ou réhabilitation des infrastructures ou des routes communales',
    icon: '📋'
  },
  {
    id: '5',
    title: 'Modalité de sélection et contractualisation des semanciers/pépiniéristes et des procédures de règlement des factures de semences et plants produits et réceptionnés au MINADER',
    icon: '📋'
  }
];

const ProceduresList: React.FC<ProceduresListProps> = ({ onProcedureClick, searchTerm
  // , filterStatus 
}) => {
  const filteredProcedures = procedures.filter(procedure => {
    const matchesSearch = procedure.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-4">
      {filteredProcedures.map((procedure) => (
        <div 
          key={procedure.id}
          onClick={() => onProcedureClick(procedure)}
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-start space-x-4">
              <div className="bg-gray-800 text-white p-3 rounded">
                <FileText className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors text-base leading-relaxed">
                  {procedure.title}
                </h3>
              </div>
            </div>
            <ChevronRight className="h-6 w-6 text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProceduresList;