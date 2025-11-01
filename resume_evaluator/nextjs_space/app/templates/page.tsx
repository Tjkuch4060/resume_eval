
import { ArrowLeft, Download, Eye, User, Briefcase, GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { SampleTemplates } from '@/components/sample-templates';

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Evaluator
                </Button>
              </Link>
            </div>
            <nav className="flex items-center space-x-6">
              <Link href="/">
                <Button variant="ghost">Evaluate</Button>
              </Link>
              <Link href="/templates">
                <Button variant="ghost" className="bg-blue-50">Templates</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Professional <span className="text-blue-600">Resume Templates</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Explore high-quality resume templates that follow industry best practices. 
            Use these examples as inspiration for formatting, content structure, and professional presentation.
          </p>
          
          {/* Template Categories */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0 text-center">
                <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto mb-4">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Entry Level</h3>
                <p className="text-gray-600">Perfect for new graduates and career starters</p>
              </CardContent>
            </Card>
            
            <Card className="p-6 bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0 text-center">
                <div className="p-3 bg-green-100 rounded-full w-fit mx-auto mb-4">
                  <Briefcase className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Professional</h3>
                <p className="text-gray-600">Ideal for experienced professionals</p>
              </CardContent>
            </Card>
            
            <Card className="p-6 bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0 text-center">
                <div className="p-3 bg-purple-100 rounded-full w-fit mx-auto mb-4">
                  <GraduationCap className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Executive</h3>
                <p className="text-gray-600">Designed for senior leadership roles</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section className="px-4 pb-16">
        <div className="max-w-7xl mx-auto">
          <SampleTemplates />
        </div>
      </section>
    </div>
  );
}
