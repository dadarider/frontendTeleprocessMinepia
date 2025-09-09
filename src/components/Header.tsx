import React from 'react';
import { ChevronDown, Globe } from 'lucide-react';

interface Procedure {
  id: string;
  title: string;
}

interface HeaderProps {
  showProceduresDropdown: boolean;
  setShowProceduresDropdown: (show: boolean) => void;
  activeView: string;
  setActiveView: (view: string) => void;
  onProcedureClick: (procedure: Procedure) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  showProceduresDropdown, 
  setShowProceduresDropdown, 
  // activeView, 
  // setActiveView,
  onProcedureClick
}) => {
  const procedures = [
    'Suivi des opérations de Certification des semences et plants',
    'Procédure de soumission du dossier de Certification des appareils de traitements phytosanitaires',
    'Procédure de soumission du dossier d\'homologation (d\'autorisation de mise sur le marché) des engrais et fertilisants',
    'Demande de financement pour construction ou réhabilitation des infrastructures ou des routes communales',
    'Modalité de sélection et contractualisation des semanciers/pépiniéristes et des procédures de règlement des factures de semences et plants produits et réceptionnés au MINADER'
  ];

  const handleProcedureDropdownClick = (procedure: string) => {
    onProcedureClick({ id: Math.random().toString(), title: procedure });
    setShowProceduresDropdown(false);
  };

  return (
    <>
      {/* Government Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              {/* <img src="https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop" alt="République du Cameroun" className="h-10 w-10 rounded" />
              <img src="https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop" alt="Ministère" className="h-10 w-10 rounded" /> */}
              <div className="text-xs text-gray-600 flex space-x-2">
                <img src="https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop" alt="Ministère" className="h-10 w-10 rounded" />
                <div>République du <br /> Cameroun</div>
              </div>
              <div className="text-xs text-gray-600 flex space-x-2">
                <img src="https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop" alt="Ministère" className="h-10 w-10 rounded" />
                <div>Ministère de l'Agriculture et du <br /> Développement Rural</div>
              </div>
              <div className="text-xs text-gray-600 flex space-x-2">
                <img src="https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop" alt="Ministère" className="h-10 w-10 rounded" />
                <div>Projet d'Accélération de la<br />Transformation Numérique au<br />Cameroun</div>
              </div>
            </div>
            <h1 className="text-xl font-bold text-gray-900">Plateforme de téléprocédures</h1>
          </div>
        </div>
      </div>

      {/* Colored stripe */}
      {/* <div className="h-1 bg-gradient-to-r from-green-500 via-red-500 to-yellow-500"></div> */}

      <div className="relative h-1 flex">
        <div className="flex-1 bg-green-500"></div>
        <div className="flex-1 bg-red-500 flex items-center justify-center">
          <span className="text-yellow-400" style={{fontSize: '3px'}}>⭐</span>
        </div>
        <div className="flex-1 bg-yellow-500"></div>
      </div>

      

      {/* Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            <nav className="flex space-x-8">
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowProceduresDropdown(!showProceduresDropdown);
                  }}
                  className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  Procédures
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                
                {showProceduresDropdown && (
                  <div className="absolute top-full left-0 mt-1 w-96 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                    <div className="p-4">
                      <div className="border-l-4 border-blue-500 pl-4 mb-4">
                        <h3 className="font-medium text-blue-600">Suivi des opérations de Certification des semences et plants</h3>
                      </div>
                      <div className="space-y-3">
                        {procedures.slice(1).map((procedure, index) => (
                          <div 
                            key={index}
                            onClick={() => handleProcedureDropdownClick(procedure)}
                            className="text-sm text-gray-700 hover:text-blue-600 cursor-pointer py-1"
                          >
                            {procedure}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {/* <button className="text-gray-700 hover:text-gray-900 font-medium">MINADER</button> */}
              <button className="text-gray-700 hover:text-gray-900 font-medium">Contacter l'assistance</button>
            </nav>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4 text-gray-600" />
                <select className="text-sm text-gray-700 border-none bg-transparent" aria-label="Sélectionner la langue">
                  <option>Français</option>
                  <option>English</option>
                </select>
              </div>
              <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                AB
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;