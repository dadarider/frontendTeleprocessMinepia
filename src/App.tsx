import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TabNavigation from './components/TabNavigation';
import SearchAndFilter from './components/SearchAndFilter';
import ProceduresList from './components/ProceduresList';
import HistoryList from './components/HistoryList';
import ProcedureDetail from './components/ProcedureDetail';
import Statistics from './components/Statistics';


import { ArrowLeft } from 'lucide-react';
import StepIndicator from './components/StepIndicator';
import FormStep1 from './components/FormStep1';
import FormStep2 from './components/FormStep2';
import FormStep3 from './components/FormStep3';
import FormStep4 from './components/FormStep4';
import SuccessModal from './components/SuccessModal';

interface Procedure {
  id: string;
  title: string;
  icon: string;
}

interface HistoryItem {
  id: string;
  title: string;
  date: string;
  time: string;
  status: 'action-required' | 'in-progress' | 'validated';
  hasDocument?: boolean;
  details?: string;
}

function App() {
  const [activeView, setActiveView] = useState('home');
  const [activeTab, setActiveTab] = useState('procedures');
  const [showProceduresDropdown, setShowProceduresDropdown] = useState(false);
  const [selectedProcedure, setSelectedProcedure] = useState<Procedure | HistoryItem | null>(null);
  const [selectedMinistry, setSelectedMinistry] = useState<'MINADER' | 'MINEPIA'>('MINEPIA');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const handleProcedureClick = (procedure: Procedure) => {
    setSelectedProcedure(procedure);
    setActiveView('form');
    setShowProceduresDropdown(false);
  };

  const handleFormStart = (procedure: Procedure) => {
    setSelectedProcedure(procedure);
    setActiveView('form');
    setShowProceduresDropdown(false);
  };

  const handleHistoryItemClick = (item: HistoryItem) => {
    setSelectedProcedure(item);
    setActiveView('detail');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setActiveView('procedures');
    setShowProceduresDropdown(false);
    setSearchTerm('');
    setFilterStatus('all');
  };

  const handleBackToList = () => {
    setSelectedProcedure(null);
    setActiveView('procedures');
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setShowProceduresDropdown(false);
    };

    if (showProceduresDropdown) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showProceduresDropdown]);






















  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([false, false, false, false]);
  const [showModal, setShowModal] = useState(false);

  // Form data states
  const [step1Data, setStep1Data] = useState({
    nom: '',
    telephone: '',
    email: '',
    localite: '',
    numeroCNI: ''
  });

  const [step2Data, setStep2Data] = useState({
    typeCulture: '',
    typeMateriel: '',
    variete: '',
    quantite: '',
    saisonCulturale: ''
  });

  const [step3Data, setStep3Data] = useState({
    adresse: '',
    superficie: '',
    piecesJointes: ''
  });

  const [step4Data, setStep4Data] = useState({
    certification: false
  });

  const handleNextStep = (step: number) => {
    const newCompletedSteps = [...completedSteps];
    newCompletedSteps[step - 1] = true;
    setCompletedSteps(newCompletedSteps);
    setCurrentStep(step + 1);
  };

  const handlePreviousStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    const newCompletedSteps = [...completedSteps];
    newCompletedSteps[3] = true;
    setCompletedSteps(newCompletedSteps);
    setShowModal(true);
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <FormStep1
            data={step1Data}
            onChange={setStep1Data}
            onNext={() => handleNextStep(1)}
          />
        );
      case 2:
        return (
          <FormStep2
            data={step2Data}
            onChange={setStep2Data}
            onNext={() => handleNextStep(2)}
            onPrevious={handlePreviousStep}
          />
        );
      case 3:
        return (
          <FormStep3
            data={step3Data}
            onChange={setStep3Data}
            onNext={() => handleNextStep(3)}
            onPrevious={handlePreviousStep}
          />
        );
      case 4:
        return (
          <FormStep4
            data={step4Data}
            onChange={setStep4Data}
            onSubmit={handleSubmit}
            onPrevious={handlePreviousStep}
          />
        );
      default:
        return null;
    }
  };











  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        showProceduresDropdown={showProceduresDropdown}
        setShowProceduresDropdown={setShowProceduresDropdown}
        activeView={activeView}
        setActiveView={setActiveView}
        onProcedureClick={handleProcedureClick}
      />
      
      <Hero 
        selectedMinistry={selectedMinistry}
        setSelectedMinistry={setSelectedMinistry}
      />
      
      {activeView !== 'detail' && activeView !== 'form' && (
        <TabNavigation activeTab={activeTab} setActiveTab={handleTabChange} />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeView === 'detail' && selectedProcedure ? (
          <ProcedureDetail 
            procedure={selectedProcedure} 
            onBack={handleBackToList}
          />
        ) : activeView === 'form' ? (
          <div className="container mx-auto px-6 py-8">
            <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
              <ArrowLeft className="w-4 h-4" />
              <span 
                onClick={handleBackToList}
                className="text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                Procédures
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
              {selectedProcedure?.title || 'Procédure sélectionnée'}
            </h1>
            <StepIndicator currentStep={currentStep} completedSteps={completedSteps} />
            <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <div className="order-2 lg:order-1">
                {renderCurrentStep()}
              </div>
              <div className="order-1 lg:order-2">
                <div className="rounded-lg overflow-hidden shadow-lg h-96 lg:h-full">
                  <img
                    src="https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                    alt="Pastoral scene with cattle"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {(activeView === 'home' || activeView === 'procedures') && (
                <>
                  {activeView === 'procedures' && (
                    <SearchAndFilter 
                      searchTerm={searchTerm}
                      setSearchTerm={setSearchTerm}
                      filterStatus={filterStatus}
                      setFilterStatus={setFilterStatus}
                    />
                  )}
                  {activeTab === 'procedures' ? (
                    <ProceduresList 
                      onProcedureClick={handleProcedureClick}
                      searchTerm={searchTerm}
                      filterStatus={filterStatus}
                    />
                  ) : (
                    <HistoryList 
                      onItemClick={handleHistoryItemClick}
                      searchTerm={searchTerm}
                      filterStatus={filterStatus}
                    />
                  )}
                </>
              )}
            </div>
            
            <div className="lg:col-span-1">
              <Statistics />
            </div>
          </div>
        )}
      </div>
      
      {/* Success Modal */}
      <SuccessModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
      />
    </div>
  );
}


export default App;