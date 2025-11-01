
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { evaluationId } = await request.json();

    if (!evaluationId) {
      return NextResponse.json(
        { error: 'Evaluation ID is required' },
        { status: 400 }
      );
    }

    const evaluation = await db.resumeEvaluation.findUnique({
      where: { id: evaluationId },
    });

    if (!evaluation) {
      return NextResponse.json(
        { error: 'Evaluation not found' },
        { status: 404 }
      );
    }

    // Parse JSON fields
    const sectionBreakdown = JSON.parse(evaluation.sectionBreakdown);
    const recommendations = JSON.parse(evaluation.recommendations);
    const strengths = JSON.parse(evaluation.strengths);
    const weaknesses = JSON.parse(evaluation.weaknesses);

    // Create HTML report content
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Resume Evaluation Report</title>
    <style>
        body { 
            font-family: 'Arial', sans-serif; 
            line-height: 1.6; 
            color: #333; 
            max-width: 800px; 
            margin: 0 auto; 
            padding: 20px;
        }
        .header { 
            text-align: center; 
            border-bottom: 2px solid #3B82F6; 
            padding-bottom: 20px; 
            margin-bottom: 30px; 
        }
        .grade-circle { 
            display: inline-block; 
            width: 80px; 
            height: 80px; 
            border-radius: 50%; 
            background: #3B82F6; 
            color: white; 
            font-size: 36px; 
            font-weight: bold; 
            line-height: 80px; 
            text-align: center; 
            margin: 10px; 
        }
        .section { 
            margin: 30px 0; 
            padding: 20px; 
            border: 1px solid #E5E7EB; 
            border-radius: 8px; 
        }
        .section h2 { 
            color: #1F2937; 
            border-bottom: 1px solid #E5E7EB; 
            padding-bottom: 10px; 
        }
        .criteria-grid { 
            display: grid; 
            grid-template-columns: 1fr 1fr; 
            gap: 15px; 
            margin: 20px 0; 
        }
        .criteria-item { 
            padding: 15px; 
            background: #F9FAFB; 
            border-radius: 6px; 
            display: flex; 
            justify-content: space-between; 
            align-items: center; 
        }
        .grade-badge { 
            background: #3B82F6; 
            color: white; 
            padding: 5px 10px; 
            border-radius: 4px; 
            font-weight: bold; 
        }
        .breakdown-item { 
            margin: 15px 0; 
            padding: 15px; 
            background: #F3F4F6; 
            border-radius: 6px; 
        }
        .breakdown-item h4 { 
            margin: 0 0 10px 0; 
            color: #374151; 
        }
        ul { 
            padding-left: 20px; 
        }
        li { 
            margin: 8px 0; 
        }
        .footer { 
            text-align: center; 
            margin-top: 40px; 
            padding-top: 20px; 
            border-top: 1px solid #E5E7EB; 
            color: #6B7280; 
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Resume Evaluation Report</h1>
        <div class="grade-circle">${evaluation.overallGrade}</div>
        <p><strong>Overall Score:</strong> ${evaluation.overallScore}%</p>
        <p>Generated on: ${new Date(evaluation.createdAt).toLocaleDateString()}</p>
    </div>

    <div class="section">
        <h2>Evaluation Criteria</h2>
        <div class="criteria-grid">
            <div class="criteria-item">
                <span>Formatting & Structure</span>
                <span class="grade-badge">${evaluation.formattingGrade}</span>
            </div>
            <div class="criteria-item">
                <span>Content Quality</span>
                <span class="grade-badge">${evaluation.contentGrade}</span>
            </div>
            <div class="criteria-item">
                <span>ATS Compatibility</span>
                <span class="grade-badge">${evaluation.atsGrade}</span>
            </div>
            <div class="criteria-item">
                <span>Grammar & Language</span>
                <span class="grade-badge">${evaluation.grammarGrade}</span>
            </div>
            <div class="criteria-item">
                <span>Completeness</span>
                <span class="grade-badge">${evaluation.completenessGrade}</span>
            </div>
            <div class="criteria-item">
                <span>Industry Standards</span>
                <span class="grade-badge">${evaluation.industryGrade}</span>
            </div>
        </div>
    </div>

    ${sectionBreakdown.length > 0 ? `
    <div class="section">
        <h2>Section-by-Section Analysis</h2>
        ${sectionBreakdown.map((section: any) => `
            <div class="breakdown-item">
                <h4>${section.section} <span class="grade-badge">${section.grade}</span></h4>
                <p>${section.feedback}</p>
                ${section.suggestions && section.suggestions.length > 0 ? `
                    <h5>Suggestions:</h5>
                    <ul>
                        ${section.suggestions.map((suggestion: string) => `<li>${suggestion}</li>`).join('')}
                    </ul>
                ` : ''}
            </div>
        `).join('')}
    </div>
    ` : ''}

    ${strengths.length > 0 ? `
    <div class="section">
        <h2>Strengths</h2>
        <ul>
            ${strengths.map((strength: string) => `<li>${strength}</li>`).join('')}
        </ul>
    </div>
    ` : ''}

    ${weaknesses.length > 0 ? `
    <div class="section">
        <h2>Areas for Improvement</h2>
        <ul>
            ${weaknesses.map((weakness: string) => `<li>${weakness}</li>`).join('')}
        </ul>
    </div>
    ` : ''}

    ${recommendations.length > 0 ? `
    <div class="section">
        <h2>Actionable Recommendations</h2>
        <ol>
            ${recommendations.map((rec: string) => `<li>${rec}</li>`).join('')}
        </ol>
    </div>
    ` : ''}

    <div class="footer">
        <p>This report was generated by Resume Evaluator - AI-Powered Resume Analysis</p>
        <p>For best results, consider implementing the recommendations and re-evaluating your resume.</p>
    </div>
</body>
</html>
    `;

    // Return HTML as a downloadable file
    const buffer = Buffer.from(htmlContent, 'utf-8');
    
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'text/html',
        'Content-Disposition': `attachment; filename="resume-evaluation-${evaluation.id}.html"`,
      },
    });

  } catch (error) {
    console.error('Download report error:', error);
    return NextResponse.json(
      { error: 'Failed to generate report' },
      { status: 500 }
    );
  }
}
