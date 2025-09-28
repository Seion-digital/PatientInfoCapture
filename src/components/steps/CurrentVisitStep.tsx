import React from 'react';
import { useFormContext } from '../../context/FormContext';
import { InputField } from '../ui/InputField';
import { TextAreaField } from '../ui/TextAreaField';
import { SelectField } from '../ui/SelectField';
import { Stethoscope, Calendar, TrendingUp } from 'lucide-react';

export function CurrentVisitStep() {
  const { formData, updateFormData } = useFormContext();

  const painScale = [
    { value: '0', label: '0 - No Pain' },
    { value: '1', label: '1 - Very Mild' },
    { value: '2', label: '2 - Mild' },
    { value: '3', label: '3 - Moderate' },
    { value: '4', label: '4 - Moderate' },
    { value: '5', label: '5 - Moderate' },
    { value: '6', label: '6 - Moderately Severe' },
    { value: '7', label: '7 - Severe' },
    { value: '8', label: '8 - Very Severe' },
    { value: '9', label: '9 - Worst Possible' },
    { value: '10', label: '10 - Unbearable' }
  ];

  const visitTypes = [
    { value: 'routine', label: 'Routine Check-up' },
    { value: 'follow-up', label: 'Follow-up Visit' },
    { value: 'new-problem', label: 'New Problem' },
    { value: 'urgent', label: 'Urgent Care' },
    { value: 'preventive', label: 'Preventive Care' }
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-green-100 rounded-lg">
          <Stethoscope className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Current Visit Details</h2>
          <p className="text-gray-600">Tell us about today's concerns</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SelectField
          label="Visit Type"
          name="visitType"
          value={formData.currentVisit?.visitType || ''}
          onChange={(value) => updateFormData('currentVisit', { ...formData.currentVisit, visitType: value })}
          options={visitTypes}
          required
        />
        
        <InputField
          label="Symptom Onset Date"
          name="symptomOnset"
          type="date"
          value={formData.currentVisit?.symptomOnset || ''}
          onChange={(value) => updateFormData('currentVisit', { ...formData.currentVisit, symptomOnset: value })}
        />
      </div>

      <div>
        <TextAreaField
          label="Chief Complaint"
          name="chiefComplaint"
          value={formData.currentVisit?.chiefComplaint || ''}
          onChange={(value) => updateFormData('currentVisit', { ...formData.currentVisit, chiefComplaint: value })}
          placeholder="Please describe your primary concern or reason for today's visit"
          rows={4}
          required
        />
      </div>

      <div className="border-t border-gray-200 pt-8">
        <div className="flex items-center space-x-3 mb-6">
          <TrendingUp className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Symptom Assessment</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <SelectField
            label="Current Pain Level"
            name="painLevel"
            value={formData.currentVisit?.painLevel || ''}
            onChange={(value) => updateFormData('currentVisit', { ...formData.currentVisit, painLevel: value })}
            options={painScale}
          />
          
          <SelectField
            label="Symptom Severity"
            name="symptomSeverity"
            value={formData.currentVisit?.symptomSeverity || ''}
            onChange={(value) => updateFormData('currentVisit', { ...formData.currentVisit, symptomSeverity: value })}
            options={[
              { value: 'mild', label: 'Mild' },
              { value: 'moderate', label: 'Moderate' },
              { value: 'severe', label: 'Severe' }
            ]}
          />
        </div>
        
        <TextAreaField
          label="Symptom Description"
          name="symptomDescription"
          value={formData.currentVisit?.symptomDescription || ''}
          onChange={(value) => updateFormData('currentVisit', { ...formData.currentVisit, symptomDescription: value })}
          placeholder="Please describe your symptoms in detail, including frequency, duration, and any triggers"
          rows={4}
        />
      </div>

      <div className="border-t border-gray-200 pt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>
        
        <TextAreaField
          label="Recent Changes or Events"
          name="recentChanges"
          value={formData.currentVisit?.recentChanges || ''}
          onChange={(value) => updateFormData('currentVisit', { ...formData.currentVisit, recentChanges: value })}
          placeholder="Any recent changes in medications, lifestyle, stress levels, or significant events that might be relevant"
          rows={3}
        />
      </div>
    </div>
  );
}