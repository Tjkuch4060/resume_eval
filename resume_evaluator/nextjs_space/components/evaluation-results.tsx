
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ResumeEvaluation, GRADE_DESCRIPTIONS, EVALUATION_CRITERIA_NAMES } from '@/lib/types';
import { Trophy, Target, CheckCircle, AlertTriangle, BookOpen, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

interface EvaluationResultsProps {
  evaluation: ResumeEvaluation;
}

const getGradeColor = (grade: string) => {
  const colors = {
    'A': 'bg-green-500',
    'B': 'bg-blue-500', 
    'C': 'bg-yellow-500',
    'D': 'bg-orange-500',
    'F': 'bg-red-500'
  };
  return colors[grade as keyof typeof colors] || 'bg-gray-500';
};

const getScoreFromGrade = (grade: string) => {
  const scores = { 'A': 95, 'B': 85, 'C': 75, 'D': 65, 'F': 50 };
  return scores[grade as keyof typeof scores] || 50;
};

export function EvaluationResults({ evaluation }: EvaluationResultsProps) {
  const criteriaEntries = Object.entries(evaluation?.criteria ?? {});
  
  return (
    <div className="space-y-8">
      {/* Overall Score */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center space-x-3 text-2xl">
              <Trophy className="w-8 h-8 text-yellow-500" />
              <span>Overall Grade: {evaluation?.overallGrade}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center">
                <div className={`w-24 h-24 rounded-full ${getGradeColor(evaluation?.overallGrade ?? 'F')} flex items-center justify-center text-white text-4xl font-bold shadow-lg`}>
                  {evaluation?.overallGrade}
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-lg font-semibold text-gray-700">
                  {GRADE_DESCRIPTIONS[evaluation?.overallGrade as keyof typeof GRADE_DESCRIPTIONS]}
                </div>
                <div className="flex items-center justify-center space-x-4">
                  <span className="text-sm text-gray-600">Score:</span>
                  <Progress value={evaluation?.overallScore ?? 0} className="w-32" />
                  <span className="text-sm font-medium">{evaluation?.overallScore ?? 0}%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Criteria Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-blue-600" />
              <span>Detailed Criteria Analysis</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              {criteriaEntries?.map(([key, grade], index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800">
                      {EVALUATION_CRITERIA_NAMES[key as keyof typeof EVALUATION_CRITERIA_NAMES]}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {GRADE_DESCRIPTIONS[grade as keyof typeof GRADE_DESCRIPTIONS]}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Progress value={getScoreFromGrade(grade)} className="w-16" />
                    <Badge className={`${getGradeColor(grade)} text-white font-bold text-sm px-3 py-1`}>
                      {grade}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Section-by-Section Breakdown */}
      {evaluation?.sectionBreakdown && evaluation.sectionBreakdown.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="bg-white/90 backdrop-blur-sm shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <span>Section-by-Section Analysis</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {evaluation.sectionBreakdown?.map((section, index) => (
                  <motion.div
                    key={section?.section ?? index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                    className="border rounded-lg p-5 bg-gradient-to-r from-gray-50 to-blue-50"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-lg font-semibold text-gray-800">{section?.section}</h4>
                      <Badge className={`${getGradeColor(section?.grade ?? 'F')} text-white font-bold`}>
                        {section?.grade}
                      </Badge>
                    </div>
                    <p className="text-gray-700 mb-4">{section?.feedback}</p>
                    {section?.suggestions && section.suggestions.length > 0 && (
                      <div className="space-y-2">
                        <h5 className="font-medium text-gray-800 flex items-center space-x-1">
                          <BookOpen className="w-4 h-4" />
                          <span>Suggestions for Improvement:</span>
                        </h5>
                        <ul className="space-y-1 pl-5">
                          {section.suggestions?.map((suggestion, i) => (
                            <li key={i} className="text-sm text-gray-600 flex items-start space-x-2">
                              <span className="text-blue-500 mt-1">•</span>
                              <span>{suggestion}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Strengths and Weaknesses */}
      <div className="grid gap-8 md:grid-cols-2">
        {/* Strengths */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 shadow-xl h-full">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-green-700">
                <CheckCircle className="w-5 h-5" />
                <span>Strengths</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {evaluation?.strengths && evaluation.strengths.length > 0 ? (
                <ul className="space-y-3">
                  {evaluation.strengths?.map((strength, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * index }}
                      className="flex items-start space-x-3 p-3 bg-white/50 rounded-lg"
                    >
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{strength}</span>
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-600 italic">No specific strengths identified.</p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Areas for Improvement */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200 shadow-xl h-full">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-orange-700">
                <AlertTriangle className="w-5 h-5" />
                <span>Areas for Improvement</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {evaluation?.weaknesses && evaluation.weaknesses.length > 0 ? (
                <ul className="space-y-3">
                  {evaluation.weaknesses?.map((weakness, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * index }}
                      className="flex items-start space-x-3 p-3 bg-white/50 rounded-lg"
                    >
                      <AlertTriangle className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{weakness}</span>
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-600 italic">No specific areas for improvement identified.</p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Actionable Recommendations */}
      {evaluation?.recommendations && evaluation.recommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-purple-700">
                <Target className="w-5 h-5" />
                <span>Actionable Recommendations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {evaluation.recommendations?.map((recommendation, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                    className="flex items-start space-x-4 p-4 bg-white/60 rounded-lg"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 flex-1">{recommendation}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
