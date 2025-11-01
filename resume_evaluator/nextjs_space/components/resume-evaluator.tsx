
'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, FileText, Download, CheckCircle, AlertCircle, Upload, X } from 'lucide-react';
import { ResumeEvaluation, EvaluationResponse } from '@/lib/types';
import { EvaluationResults } from './evaluation-results';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

export function ResumeEvaluator() {
  const [resumeText, setResumeText] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<ResumeEvaluation | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [inputMode, setInputMode] = useState<'text' | 'file'>('text');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      validateAndSetFile(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      validateAndSetFile(file);
    }
  };

  const validateAndSetFile = (file: File) => {
    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
      "text/plain",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast({
        title: "Invalid File Type",
        description: "Please upload PDF, DOCX, DOC, or TXT files only.",
        variant: "destructive",
      });
      return;
    }

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      toast({
        title: "File Too Large",
        description: "File size must be less than 5MB.",
        variant: "destructive",
      });
      return;
    }

    setSelectedFile(file);
    setError(null);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUploadAndExtract = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await fetch('/api/upload-resume', {
        method: 'POST',
        body: formData,
      });

      if (!response?.ok) {
        const errorData = await response?.json();
        throw new Error(errorData?.error || 'Failed to upload file');
      }

      const data = await response?.json();
      setResumeText(data.text);
      setInputMode('text');
      
      toast({
        title: "File Processed",
        description: `Successfully extracted text from ${selectedFile.name}`,
      });

      // Automatically trigger evaluation after successful upload
      setTimeout(() => {
        handleEvaluate();
      }, 500);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to process file';
      setError(errorMessage);
      toast({
        title: "Upload Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleEvaluate = async () => {
    if (!resumeText?.trim()) {
      toast({
        title: "Resume Required",
        description: "Please paste your resume content to begin evaluation.",
        variant: "destructive",
      });
      return;
    }

    if (resumeText.trim().length < 50) {
      toast({
        title: "Resume Too Short",
        description: "Please provide a more complete resume for accurate evaluation.",
        variant: "destructive",
      });
      return;
    }

    setIsEvaluating(true);
    setError(null);
    setProgress(0);
    setEvaluation(null);

    try {
      const response = await fetch('/api/evaluate-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resumeText: resumeText.trim() }),
      });

      if (!response?.ok) {
        throw new Error('Failed to start evaluation');
      }

      const reader = response?.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let partialRead = '';

      while (true) {
        const { done, value } = await reader?.read() ?? { done: true, value: undefined };
        if (done) break;

        partialRead += decoder.decode(value, { stream: true });
        let lines = partialRead.split('\n');
        partialRead = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') {
              return;
            }
            try {
              const parsed: EvaluationResponse = JSON.parse(data);
              
              if (parsed?.status === 'processing') {
                // Use the progress value from backend if available, otherwise increment
                if (parsed?.progress !== undefined) {
                  setProgress(parsed.progress);
                } else {
                  setProgress(prev => Math.min(prev + 5, 95));
                }
              } else if (parsed?.status === 'completed' && parsed?.result) {
                setEvaluation(parsed.result);
                setProgress(100);
                setIsEvaluating(false);
                toast({
                  title: "Evaluation Complete!",
                  description: `Your resume received an overall grade of ${parsed.result.overallGrade}`,
                });
                return;
              } else if (parsed?.status === 'error') {
                throw new Error(parsed?.message || 'Evaluation failed');
              }
            } catch (e) {
              // Skip invalid JSON
              console.error('Failed to parse server message:', e);
            }
          }
        }
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      setIsEvaluating(false);
      toast({
        title: "Evaluation Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleDownload = async () => {
    if (!evaluation) return;

    try {
      const response = await fetch('/api/download-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ evaluationId: evaluation?.id }),
      });

      if (!response?.ok) {
        throw new Error('Failed to generate report');
      }

      const blob = await response?.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `resume-evaluation-${new Date().toISOString().split('T')[0]}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast({
        title: "Report Downloaded",
        description: "Your evaluation report has been saved successfully.",
      });
    } catch (err) {
      toast({
        title: "Download Failed",
        description: "Unable to download the report. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Input Section */}
      <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <span>Resume Analysis</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <Tabs value={inputMode} onValueChange={(value) => setInputMode(value as 'text' | 'file')} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="text" className="flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>Paste Text</span>
              </TabsTrigger>
              <TabsTrigger value="file" className="flex items-center space-x-2">
                <Upload className="w-4 h-4" />
                <span>Upload File</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="text" className="space-y-4 mt-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Paste your resume content below:
                </label>
                <Textarea
                  placeholder="Copy and paste your complete resume text here... Include sections like Contact Information, Professional Summary, Work Experience, Education, Skills, etc."
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  className="min-h-[200px] resize-y"
                  disabled={isEvaluating}
                />
                <div className="flex justify-between items-center mt-2">
                  <div className="text-sm text-gray-500">
                    {resumeText?.length ?? 0} characters
                  </div>
                  <Badge variant={resumeText?.length >= 50 ? "default" : "secondary"}>
                    {resumeText?.length >= 50 ? "Ready for analysis" : "Minimum 50 characters"}
                  </Badge>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="file" className="space-y-4 mt-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Upload your resume file:
                </label>
                
                {!selectedFile ? (
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
                      isDragging
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                    }`}
                  >
                    <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-sm font-medium text-gray-700 mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">
                      PDF, DOCX, DOC, or TXT (Max 5MB)
                    </p>
                  </div>
                ) : (
                  <div className="border-2 border-green-200 bg-green-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-8 h-8 text-green-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {selectedFile.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {(selectedFile.size / 1024).toFixed(2)} KB
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveFile();
                        }}
                        disabled={isUploading}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.doc,.txt"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                {selectedFile && (
                  <Button
                    onClick={handleUploadAndExtract}
                    disabled={isUploading}
                    className="w-full mt-4 bg-blue-600 hover:bg-blue-700"
                  >
                    {isUploading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing File...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Process & Evaluate
                      </>
                    )}
                  </Button>
                )}
              </div>
            </TabsContent>
          </Tabs>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {inputMode === 'text' && (
            <div className="flex space-x-4">
              <Button 
                onClick={handleEvaluate} 
                disabled={isEvaluating || !resumeText?.trim()}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                {isEvaluating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing Resume...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Evaluate Resume
                  </>
                )}
              </Button>
              
              {evaluation && (
                <Button variant="outline" onClick={handleDownload}>
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
              )}
            </div>
          )}

          {inputMode === 'file' && evaluation && (
            <div className="flex justify-end">
              <Button variant="outline" onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
            </div>
          )}

          {isEvaluating && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Analysis Progress</span>
                  <span className="text-sm text-gray-500">{progress}%</span>
                </div>
                <Progress value={progress} className="w-full" />
              </div>
              <div className="text-center text-sm text-gray-600">
                AI is analyzing your resume across 6 key criteria...
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>

      {/* Results Section */}
      <AnimatePresence>
        {evaluation && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <EvaluationResults evaluation={evaluation} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
