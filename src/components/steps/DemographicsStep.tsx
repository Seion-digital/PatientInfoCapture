import React from 'react';
import { useFormContext } from '../../context/FormContext';
import { InputField } from '../ui/InputField';
import { SelectField } from '../ui/SelectField';
import { User, Phone, Mail, MapPin, Shield } from 'lucide-react';

export function DemographicsStep() {
  const { formData, updateFormData } = useFormContext();

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-blue-100 rounded-lg">
          <User className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Patient Demographics</h2>
          <p className="text-gray-600">Please provide your personal information</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField
          label="First Name"
          name="firstName"
          value={formData.demographics?.firstName || ''}
          onChange={(value) => updateFormData('demographics', { ...formData.demographics, firstName: value })}
          required
        />
        
        <InputField
          label="Last Name"
          name="lastName"
          value={formData.demographics?.lastName || ''}
          onChange={(value) => updateFormData('demographics', { ...formData.demographics, lastName: value })}
          required
        />
        
        <InputField
          label="Date of Birth"
          name="dateOfBirth"
          type="date"
          value={formData.demographics?.dateOfBirth || ''}
          onChange={(value) => updateFormData('demographics', { ...formData.demographics, dateOfBirth: value })}
          required
        />
        
        <SelectField
          label="Gender"
          name="gender"
          value={formData.demographics?.gender || ''}
          onChange={(value) => updateFormData('demographics', { ...formData.demographics, gender: value })}
          options={[
            { value: 'male', label: 'Male' },
            { value: 'female', label: 'Female' },
            { value: 'other', label: 'Other' },
            { value: 'prefer-not-to-say', label: 'Prefer not to say' }
          ]}
          required
        />
      </div>

      <div className="border-t border-gray-200 pt-8">
        <div className="flex items-center space-x-3 mb-6">
          <Phone className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="Primary Phone"
            name="primaryPhone"
            type="tel"
            value={formData.demographics?.primaryPhone || ''}
            onChange={(value) => updateFormData('demographics', { ...formData.demographics, primaryPhone: value })}
            required
          />
          
          <InputField
            label="Email Address"
            name="email"
            type="email"
            value={formData.demographics?.email || ''}
            onChange={(value) => updateFormData('demographics', { ...formData.demographics, email: value })}
            required
          />
          
          <div className="md:col-span-2">
            <InputField
              label="Street Address"
              name="address"
              value={formData.demographics?.address || ''}
              onChange={(value) => updateFormData('demographics', { ...formData.demographics, address: value })}
              required
            />
          </div>
          
          <InputField
            label="City"
            name="city"
            value={formData.demographics?.city || ''}
            onChange={(value) => updateFormData('demographics', { ...formData.demographics, city: value })}
            required
          />
          
          <InputField
            label="State"
            name="state"
            value={formData.demographics?.state || ''}
            onChange={(value) => updateFormData('demographics', { ...formData.demographics, state: value })}
            required
          />
          
          <InputField
            label="ZIP Code"
            name="zipCode"
            value={formData.demographics?.zipCode || ''}
            onChange={(value) => updateFormData('demographics', { ...formData.demographics, zipCode: value })}
            required
          />
        </div>
      </div>

      <div className="border-t border-gray-200 pt-8">
        <div className="flex items-center space-x-3 mb-6">
          <Shield className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Insurance Information</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="Insurance Provider"
            name="insuranceProvider"
            value={formData.demographics?.insuranceProvider || ''}
            onChange={(value) => updateFormData('demographics', { ...formData.demographics, insuranceProvider: value })}
          />
          
          <InputField
            label="Policy Number"
            name="policyNumber"
            value={formData.demographics?.policyNumber || ''}
            onChange={(value) => updateFormData('demographics', { ...formData.demographics, policyNumber: value })}
          />
          
          <InputField
            label="Group Number"
            name="groupNumber"
            value={formData.demographics?.groupNumber || ''}
            onChange={(value) => updateFormData('demographics', { ...formData.demographics, groupNumber: value })}
          />
        </div>
      </div>
    </div>
  );
}