import React from 'react';
import { useFormContext } from '../../context/FormContext';
import { CheckCircle, CreditCard as Edit, User, Heart, Stethoscope, Upload, AlertCircle } from 'lucide-react';

export function ReviewStep() {
  const { formData, setCurrentStep } = useFormContext();

  const editSection = (step: number) => {
    setCurrentStep(step);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-green-100 rounded-lg">
          <CheckCircle className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Review Your Information</h2>
          <p className="text-gray-600">Please review all information before submitting</p>
        </div>
      </div>

      {/* Demographics Section */}
      <div className="bg-gray-50 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <User className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Demographics</h3>
          </div>
          <button
            onClick={() => editSection(1)}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium"
          >
            <Edit className="w-4 h-4" />
            <span>Edit</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-medium text-gray-500">Name</p>
            <p className="text-gray-900">
              {formData.demographics?.firstName} {formData.demographics?.lastName}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Date of Birth</p>
            <p className="text-gray-900">{formData.demographics?.dateOfBirth}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Email</p>
            <p className="text-gray-900">{formData.demographics?.email}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Phone</p>
            <p className="text-gray-900">{formData.demographics?.primaryPhone}</p>
          </div>
          <div className="md:col-span-2">
            <p className="text-sm font-medium text-gray-500">Address</p>
            <p className="text-gray-900">
              {formData.demographics?.address}, {formData.demographics?.city}, {formData.demographics?.state} {formData.demographics?.zipCode}
            </p>
          </div>
        </div>
      </div>

      {/* Medical History Section */}
      <div className="bg-gray-50 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Heart className="w-5 h-5 text-red-600" />
            <h3 className="text-lg font-semibold text-gray-900">Medical History</h3>
          </div>
          <button
            onClick={() => editSection(2)}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium"
          >
            <Edit className="w-4 h-4" />
            <span>Edit</span>
          </button>
        </div>
        
        <div className="space-y-4">
          {formData.medicalHistory?.conditions && formData.medicalHistory.conditions.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-500">Medical Conditions</p>
              <p className="text-gray-900">{formData.medicalHistory.conditions.join(', ')}</p>
            </div>
          )}
          
          {formData.medicalHistory?.medications && (
            <div>
              <p className="text-sm font-medium text-gray-500">Current Medications</p>
              <p className="text-gray-900">{formData.medicalHistory.medications}</p>
            </div>
          )}
          
          {formData.medicalHistory?.allergies && formData.medicalHistory.allergies.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-500">Allergies</p>
              <p className="text-gray-900">{formData.medicalHistory.allergies.join(', ')}</p>
            </div>
          )}
        </div>
      </div>

      {/* Current Visit Section */}
      <div className="bg-gray-50 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Stethoscope className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-900">Current Visit</h3>
          </div>
          <button
            onClick={() => editSection(3)}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium"
          >
            <Edit className="w-4 h-4" />
            <span>Edit</span>
          </button>
        </div>
        
        <div className="space-y-4">
          {formData.currentVisit?.visitType && (
            <div>
              <p className="text-sm font-medium text-gray-500">Visit Type</p>
              <p className="text-gray-900">{formData.currentVisit.visitType}</p>
            </div>
          )}
          
          {formData.currentVisit?.chiefComplaint && (
            <div>
              <p className="text-sm font-medium text-gray-500">Chief Complaint</p>
              <p className="text-gray-900">{formData.currentVisit.chiefComplaint}</p>
            </div>
          )}
          
          {formData.currentVisit?.painLevel && (
            <div>
              <p className="text-sm font-medium text-gray-500">Pain Level</p>
              <p className="text-gray-900">{formData.currentVisit.painLevel}/10</p>
            </div>
          )}
        </div>
      </div>

      {/* Documents Section */}
      <div className="bg-gray-50 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Upload className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Documents</h3>
          </div>
          <button
            onClick={() => editSection(4)}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium"
          >
            <Edit className="w-4 h-4" />
            <span>Edit</span>
          </button>
        </div>
        
        {formData.documents?.files && formData.documents.files.length > 0 ? (
          <div>
            <p className="text-sm font-medium text-gray-500 mb-2">Uploaded Files</p>
            <ul className="space-y-1">
              {formData.documents.files.map((file: File, index: number) => (
                <li key={index} className="text-gray-900">{file.name}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-gray-500">No documents uploaded</p>
        )}
      </div>

      {/* Privacy Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-6 h-6 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Privacy & Security Notice</h3>
            <p className="text-sm text-blue-800 mb-4">
              By submitting this form, you acknowledge that:
            </p>
            <ul className="text-sm text-blue-800 space-y-2">
              <li>• Your information will be securely transmitted and stored in compliance with HIPAA regulations</li>
              <li>• Only authorized healthcare personnel will have access to your medical information</li>
              <li>• Your data is encrypted both in transit and at rest using industry-standard security protocols</li>
              <li>• You have the right to request access, amendment, or deletion of your personal health information</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}