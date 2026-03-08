import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { X } from 'lucide-react';
import { toast } from 'sonner';

const RegistrationModal = ({ isOpen, onClose, formFields, gdprSettings }) => {
  const [formData, setFormData] = useState({});
  const [gdprConsent, setGdprConsent] = useState({
    dataProcessing: false,
    marketing: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate GDPR consent
    if (!gdprConsent.dataProcessing) {
      toast.error('Trebuie să fii de acord cu prelucrarea datelor personale');
      return;
    }
    
    setIsSubmitting(true);

    try {
      // Send to backend API
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
      const response = await fetch(`${BACKEND_URL}/api/registrations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          gdpr_data_processing: gdprConsent.dataProcessing,
          gdpr_marketing: gdprConsent.marketing
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Eroare la înregistrare');
      }

      const data = await response.json();
      
      toast.success('Înregistrare confirmată! Vei primi un email cu detaliile cursului.');
      setIsSubmitting(false);
      setFormData({});
      setGdprConsent({ dataProcessing: false, marketing: false });
      onClose();
    } catch (error) {
      toast.error(error.message || 'A apărut o eroare. Te rugăm să încerci din nou.');
      setIsSubmitting(false);
    }
  };

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-900 to-slate-800 text-white p-6 rounded-t-2xl flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-bold mb-1">Rezervă locul tău</h3>
            <p className="text-blue-100">Completează formularul pentru înregistrare</p>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {formFields.map((field, index) => (
            <div key={index}>
              <Label htmlFor={field.name} className="text-slate-900 font-medium mb-2 block">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </Label>

              {field.type === 'select' ? (
                <Select 
                  onValueChange={(value) => handleChange(field.name, value)}
                  required={field.required}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selectează o opțiune" />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options.map((option, i) => (
                      <SelectItem key={i} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : field.type === 'textarea' ? (
                <Textarea
                  id={field.name}
                  name={field.name}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  required={field.required}
                  rows={4}
                  className="w-full"
                  placeholder={`Introdu ${field.label.toLowerCase()}`}
                />
              ) : (
                <Input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  required={field.required}
                  className="w-full"
                  placeholder={`Introdu ${field.label.toLowerCase()}`}
                />
              )}
            </div>
          ))}

          {/* GDPR Consent */}
          {gdprSettings && (
            <div className="space-y-4 border-t border-slate-200 pt-6">
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="gdpr-data"
                  checked={gdprConsent.dataProcessing}
                  onCheckedChange={(checked) => 
                    setGdprConsent(prev => ({ ...prev, dataProcessing: checked }))
                  }
                  required
                />
                <label
                  htmlFor="gdpr-data"
                  className="text-sm text-slate-700 leading-relaxed cursor-pointer"
                >
                  {gdprSettings.dataProcessing.label}
                  <span className="text-red-500 ml-1">*</span>
                </label>
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox
                  id="gdpr-marketing"
                  checked={gdprConsent.marketing}
                  onCheckedChange={(checked) => 
                    setGdprConsent(prev => ({ ...prev, marketing: checked }))
                  }
                />
                <label
                  htmlFor="gdpr-marketing"
                  className="text-sm text-slate-700 leading-relaxed cursor-pointer"
                >
                  {gdprSettings.marketing.label}
                </label>
              </div>
            </div>
          )}

          {/* Submit button */}
          <div className="pt-4">
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:shadow-lg"
            >
              {isSubmitting ? 'Se trimite...' : 'Confirmă înregistrarea'}
            </Button>
          </div>

          <p className="text-sm text-slate-500 text-center">
            Datele tale sunt protejate și nu vor fi partajate cu terțe părți.
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegistrationModal;
