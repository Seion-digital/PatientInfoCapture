import React from 'react';
import { useFormContext } from '../context/FormContext';
import { DemographicsStep } from './steps/DemographicsStep';
import { MedicalHistoryStep } from './steps/MedicalHistoryStep';
import { CurrentVisitStep } from './steps/CurrentVisitStep';
import { DocumentsStep } from './steps/DocumentsStep';
import { ReviewStep } from './steps/ReviewStep';
import { FormNavigation } from './FormNavigation';

export function PatientForm() {
  const { currentStep } = useFormContext();

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <DemographicsStep />;
      case 2:
        return <MedicalHistoryStep />;
      case 3:
        return <CurrentVisitStep />;
      case 4:
        return <DocumentsStep />;
      case 5:
        return <ReviewStep />;
      default:
        return <DemographicsStep />;
    }
  };

  return (
    <form className="space-y-6">
      <div className="min-h-[500px]">
        {renderCurrentStep()}
      </div>
      
      <FormNavigation />
    </form>
  );
}