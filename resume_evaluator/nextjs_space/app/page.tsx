
import { FileText, Star, Download, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ResumeEvaluator } from '@/components/resume-evaluator';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Resume Evaluator</h1>
            </div>
            <nav className="flex items-center space-x-6">
              <Link href="/">
                <Button variant="ghost">Evaluate</Button>
              </Link>
              <Link href="/templates">
                <Button variant="ghost">Templates</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Get <span className="text-blue-600">AI-Powered</span> Resume Feedback
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Receive comprehensive analysis of your resume with letter grades, detailed feedback, 
            and actionable recommendations to land your dream job.
          </p>
          
          {/* Feature highlights */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0 text-center">
                <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto mb-4">
                  <Star className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Letter Grade System</h3>
                <p className="text-gray-600">Get clear A-F grades across 6 key evaluation criteria</p>
              </CardContent>
            </Card>
            
            <Card className="p-6 bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0 text-center">
                <div className="p-3 bg-green-100 rounded-full w-fit mx-auto mb-4">
                  <Download className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Downloadable Reports</h3>
                <p className="text-gray-600">Export your evaluation as a PDF for future reference</p>
              </CardContent>
            </Card>
            
            <Card className="p-6 bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0 text-center">
                <div className="p-3 bg-purple-100 rounded-full w-fit mx-auto mb-4">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Sample Templates</h3>
                <p className="text-gray-600">Access professional resume templates for reference</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Evaluator */}
      <section className="px-4 pb-16">
        <div className="max-w-6xl mx-auto">
          <ResumeEvaluator />
        </div>
      </section>
    </div>
  );
}
