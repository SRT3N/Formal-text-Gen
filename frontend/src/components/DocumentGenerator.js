import React, { useState } from 'react';
import { FileText, Send, Copy, Download, Sparkles, Mail, FileEdit, AlertCircle } from 'lucide-react';

export default function DocumentGenerator() {
  const [formData, setFormData] = useState({
    documentType: '',
    tone: '',
    subject: '',
    recipient: '',
    content: '',
    additionalDetails: ''
  });
  const [generatedOutput, setGeneratedOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  const backendUrl = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";

  const documentTypes = [
    { value: 'email', label: 'Email', icon: Mail },
    { value: 'notice', label: 'Notice', icon: AlertCircle },
    { value: 'letter', label: 'Formal Letter', icon: FileEdit },
    { value: 'memo', label: 'Memorandum', icon: FileText },
    { value: 'report', label: 'Report', icon: FileText },
    { value: 'proposal', label: 'Proposal', icon: FileText }
  ];

  const toneOptions = [
    { value: 'formal', label: 'Formal', desc: 'Professional and structured' },
    { value: 'friendly', label: 'Friendly', desc: 'Warm and approachable' },
    { value: 'urgent', label: 'Urgent', desc: 'Direct and immediate' },
    { value: 'persuasive', label: 'Persuasive', desc: 'Convincing and compelling' },
    { value: 'diplomatic', label: 'Diplomatic', desc: 'Tactful and careful' },
    { value: 'casual', label: 'Casual', desc: 'Relaxed and informal' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const generatePrompt = () => {
    const selectedTone = toneOptions.find(t => t.value === formData.tone);
    const selectedDoc = documentTypes.find(d => d.value === formData.documentType);

    return `Create a ${selectedTone?.label.toLowerCase() || 'professional'} ${selectedDoc?.label.toLowerCase() || 'document'} with the following details:

Subject/Topic: ${formData.subject}
${formData.recipient ? `Recipient: ${formData.recipient}` : ''}
Main Content: ${formData.content}
${formData.additionalDetails ? `Additional Details: ${formData.additionalDetails}` : ''}

Tone: ${selectedTone?.desc || 'Professional and appropriate'}
Format: Please format this as a proper ${selectedDoc?.label.toLowerCase() || 'document'} with appropriate headers, structure, and closing.`;
  };

  const handleGenerate = async () => {
    if (!formData.documentType || !formData.tone || !formData.subject || !formData.content) {
      alert('Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    try {
      const prompt = generatePrompt();

      const response = await fetch(`${backendUrl}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();

      setGeneratedOutput(data.output || "No response from AI");
      setShowOutput(true);
    } catch (error) {
      console.error("Error generating document:", error);
      alert("Failed to generate document. Please check backend.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedOutput);
    alert('Copied to clipboard!');
  };

  const downloadDocument = () => {
    const element = document.createElement('a');
    const file = new Blob([generatedOutput], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${formData.documentType}_${formData.subject.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* UI stays same as before... */}
      {/* Just use handleGenerate() on button click */}
    </div>
  );
}
