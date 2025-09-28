import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Demographics {
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  gender?: string;
  primaryPhone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  insuranceProvider?: string;
  policyNumber?: string;
  groupNumber?: string;
}

interface MedicalHistory {
  conditions?: string[];
  otherConditions?: string;
  medications?: string;
  allergies?: string[];
  otherAllergies?: string;
  familyHistory?: string;
}

interface CurrentVisit {
  visitType?: string;
  symptomOnset?: string;
  chiefComplaint?: string;
  painLevel?: string;
  symptomSeverity?: string;
  symptomDescription?: string;
  recentChanges?: string;
}

interface Documents {
  files?: File[];
}

interface FormData {
  demographics?: Demographics;
  medicalHistory?: MedicalHistory;
  currentVisit?: CurrentVisit;
  documents?: Documents;
}

interface FormContextType {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  formData: FormData;
  updateFormData: (section: keyof FormData, data: any) => void;
  saveForm: () => void;
  submitForm: () => Promise<void>;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export function FormProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({});

  // Auto-save functionality
  useEffect(() => {
    const saveInterval = setInterval(() => {
      saveForm();
    }, 30000); // Save every 30 seconds

    return () => clearInterval(saveInterval);
  }, [formData]);

  // Load saved data on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('patientFormData');
    if (savedData) {
      try {
        setFormData(JSON.parse(savedData));
      } catch (error) {
        console.error('Error loading saved form data:', error);
      }
    }
  }, []);

  const updateFormData = (section: keyof FormData, data: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: data
    }));
  };

  const saveForm = () => {
    try {
      // Create a serializable version of formData (excluding File objects)
      const serializableData = {
        ...formData,
        documents: {
          ...formData.documents,
          files: formData.documents?.files?.map(file => ({
            name: file.name,
            size: file.size,
            type: file.type
          }))
        }
      };
      
      localStorage.setItem('patientFormData', JSON.stringify(serializableData));
      console.log('Form data saved successfully');
    } catch (error) {
      console.error('Error saving form data:', error);
    }
  };

  const submitForm = async (): Promise<void> => {
    try {
      // In a real application, this would submit to a HIPAA-compliant API
      console.log('Submitting form data:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Clear saved data after successful submission
      localStorage.removeItem('patientFormData');
      
      // Reset form
      setFormData({});
      setCurrentStep(1);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      throw error;
    }
  };

  return (
    <FormContext.Provider value={{
      currentStep,
      setCurrentStep,
      formData,
      updateFormData,
      saveForm,
      submitForm
    }}>
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext() {
  const context = useContext(FormContext);
  if (context === undefined) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
}