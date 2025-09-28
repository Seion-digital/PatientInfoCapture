import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import { PatientForm } from './components/PatientForm';
import { FormProvider } from './context/FormContext';

function App() {
  return (
    <FormProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200">
              <div className="p-8">
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    Patient Intake Form
                  </h1>
                  <p className="text-gray-600">
                    Please complete all sections to expedite your visit
                  </p>
                </div>
                
                <ProgressBar />
                <PatientForm />
              </div>
            </div>
          </div>
        </main>
      </div>
    </FormProvider>
  );
}

export default App;