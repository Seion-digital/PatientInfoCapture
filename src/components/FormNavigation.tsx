import React from 'react';
import { useFormContext } from '../context/FormContext';
import { ChevronLeft, ChevronRight, Save, Send } from 'lucide-react';

export function FormNavigation() {
  const { currentStep, setCurrentStep, formData, saveForm, submitForm } = useFormContext();

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
      saveForm();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      await submitForm();
      alert('Form submitted successfully! You will be contacted shortly to confirm your appointment.');
    } catch (error) {
      alert('There was an error submitting your form. Please try again.');
    }
  };

  return (
    <div className="flex justify-between items-center pt-6 border-t border-gray-200">
      <div className="flex items-center space-x-4">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            currentStep === 1
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>
        
        <button
          type="button"
          onClick={saveForm}
          className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-all duration-200"
        >
          <Save className="w-4 h-4" />
          <span>Save Draft</span>
        </button>
      </div>

      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-500">
          Step {currentStep} of 5
        </span>
        
        {currentStep < 5 ? (
          <button
            type="button"
            onClick={handleNext}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <Send className="w-4 h-4" />
            <span>Submit Form</span>
          </button>
        )}
      </div>
    </div>
  );
}