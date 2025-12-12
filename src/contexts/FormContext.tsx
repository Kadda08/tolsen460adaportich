import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface FormSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  date: string;
}

interface FormContextType {
  submissions: FormSubmission[];
  addSubmission: (submission: Omit<FormSubmission, 'id' | 'date'>) => void;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export const FormProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);

  const addSubmission = (submission: Omit<FormSubmission, 'id' | 'date'>) => {
    const newSubmission: FormSubmission = {
      ...submission,
      id: Date.now().toString(),
      date: new Date().toLocaleString(),
    };
    setSubmissions(prev => [newSubmission, ...prev]);
  };

  return (
    <FormContext.Provider value={{ submissions, addSubmission }}>
      {children}
    </FormContext.Provider>
  );
};

export const useForm = (): FormContextType => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within a FormProvider');
  }
  return context;
};
