import React from 'react';
import { useFormContext } from '../../context/FormContext';
import { InputField } from '../ui/InputField';
import { TextAreaField } from '../ui/TextAreaField';
import { CheckboxField } from '../ui/CheckboxField';
import { Heart, Pill, AlertTriangle, Activity } from 'lucide-react';

export function MedicalHistoryStep() {
  const { formData, updateFormData } = useFormContext();

  const commonConditions = [
    'Diabetes', 'Hypertension', 'Heart Disease', 'Asthma', 'Arthritis',
    'Depression', 'Anxiety', 'High Cholesterol', 'Thyroid Disease'
  ];

  const commonAllergies = [
    'Penicillin', 'Sulfa', 'Aspirin', 'Iodine', 'Latex',
    'Peanuts', 'Shellfish', 'Eggs', 'Dairy'
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-red-100 rounded-lg">
          <Heart className="w-6 h-6 text-red-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Medical History</h2>
          <p className="text-gray-600">Help us understand your health background</p>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-8">
        <div className="flex items-center space-x-3 mb-6">
          <Activity className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Current Medical Conditions</h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {commonConditions.map((condition) => (
            <CheckboxField
              key={condition}
              label={condition}
              name={condition}
              checked={formData.medicalHistory?.conditions?.includes(condition) || false}
              onChange={(checked) => {
                const currentConditions = formData.medicalHistory?.conditions || [];
                const updatedConditions = checked
                  ? [...currentConditions, condition]
                  : currentConditions.filter(c => c !== condition);
                updateFormData('medicalHistory', { 
                  ...formData.medicalHistory, 
                  conditions: updatedConditions 
                });
              }}
            />
          ))}
        </div>
        
        <TextAreaField
          label="Other Medical Conditions"
          name="otherConditions"
          value={formData.medicalHistory?.otherConditions || ''}
          onChange={(value) => updateFormData('medicalHistory', { ...formData.medicalHistory, otherConditions: value })}
          placeholder="Please list any other medical conditions not mentioned above"
          rows={3}
        />
      </div>

      <div className="border-t border-gray-200 pt-8">
        <div className="flex items-center space-x-3 mb-6">
          <Pill className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Current Medications</h3>
        </div>
        
        <TextAreaField
          label="List all current medications, dosages, and frequency"
          name="medications"
          value={formData.medicalHistory?.medications || ''}
          onChange={(value) => updateFormData('medicalHistory', { ...formData.medicalHistory, medications: value })}
          placeholder="Example: Lisinopril 10mg, once daily; Metformin 500mg, twice daily"
          rows={4}
        />
      </div>

      <div className="border-t border-gray-200 pt-8">
        <div className="flex items-center space-x-3 mb-6">
          <AlertTriangle className="w-5 h-5 text-yellow-600" />
          <h3 className="text-lg font-semibold text-gray-900">Allergies</h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {commonAllergies.map((allergy) => (
            <CheckboxField
              key={allergy}
              label={allergy}
              name={allergy}
              checked={formData.medicalHistory?.allergies?.includes(allergy) || false}
              onChange={(checked) => {
                const currentAllergies = formData.medicalHistory?.allergies || [];
                const updatedAllergies = checked
                  ? [...currentAllergies, allergy]
                  : currentAllergies.filter(a => a !== allergy);
                updateFormData('medicalHistory', { 
                  ...formData.medicalHistory, 
                  allergies: updatedAllergies 
                });
              }}
            />
          ))}
        </div>
        
        <TextAreaField
          label="Other Allergies or Adverse Reactions"
          name="otherAllergies"
          value={formData.medicalHistory?.otherAllergies || ''}
          onChange={(value) => updateFormData('medicalHistory', { ...formData.medicalHistory, otherAllergies: value })}
          placeholder="Please describe any other allergies or adverse reactions to medications, foods, or environmental factors"
          rows={3}
        />
      </div>

      <div className="border-t border-gray-200 pt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Family Medical History</h3>
        
        <TextAreaField
          label="Please list any significant medical conditions in your immediate family"
          name="familyHistory"
          value={formData.medicalHistory?.familyHistory || ''}
          onChange={(value) => updateFormData('medicalHistory', { ...formData.medicalHistory, familyHistory: value })}
          placeholder="Example: Father - heart disease, diabetes; Mother - breast cancer; Siblings - none"
          rows={4}
        />
      </div>
    </div>
  );
}