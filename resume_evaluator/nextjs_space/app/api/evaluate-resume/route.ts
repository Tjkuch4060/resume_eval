
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ResumeEvaluation } from '@/lib/types';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const { resumeText } = await request.json();

    if (!resumeText?.trim()) {
      return NextResponse.json(
        { error: 'Resume text is required' },
        { status: 400 }
      );
    }

    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        
        try {
          // Send progress update
          const progressData = JSON.stringify({
            status: 'processing',
            message: 'Starting analysis...',
            progress: 10
          });
          controller.enqueue(encoder.encode(`data: ${progressData}\n\n`));

          // Prepare the LLM request
          const messages = [{
            role: "user" as const,
            content: `As an expert resume reviewer and career consultant, please analyze the following resume and provide a comprehensive evaluation. 

Resume Content:
${resumeText}

Please provide your analysis in the following JSON format and respond with raw JSON only (no markdown, code blocks, or other formatting):

{
  "overallGrade": "A|B|C|D|F",
  "overallScore": 85,
  "criteria": {
    "formattingGrade": "A|B|C|D|F",
    "contentGrade": "A|B|C|D|F", 
    "atsGrade": "A|B|C|D|F",
    "grammarGrade": "A|B|C|D|F",
    "completenessGrade": "A|B|C|D|F",
    "industryGrade": "A|B|C|D|F"
  },
  "sectionBreakdown": [
    {
      "section": "Contact Information",
      "grade": "A|B|C|D|F",
      "feedback": "Detailed feedback about this section",
      "suggestions": ["Specific actionable suggestions"]
    }
  ],
  "recommendations": [
    "Actionable recommendation 1",
    "Actionable recommendation 2"
  ],
  "strengths": [
    "Key strength 1",
    "Key strength 2"
  ],
  "weaknesses": [
    "Area for improvement 1", 
    "Area for improvement 2"
  ]
}

Evaluation Criteria:
1. Formatting & Structure: Layout, readability, organization, consistency
2. Content Quality: Relevance, impact, achievements, quantification
3. ATS Compatibility: Keywords, format compatibility, parsing friendliness
4. Grammar & Language: Writing quality, professionalism, clarity
5. Completeness: All essential sections present, appropriate detail
6. Industry Standards: Professional norms, best practices, competitiveness

Grade Scale:
- A (90-100): Excellent, exceeds expectations
- B (80-89): Good, meets most requirements well  
- C (70-79): Average, adequate but needs improvement
- D (60-69): Below average, significant issues
- F (0-59): Failing, major overhaul required

Provide specific, actionable feedback that will help improve the resume's effectiveness.`
          }];

          // Send another progress update
          const progressData2 = JSON.stringify({
            status: 'processing',
            message: 'Analyzing content...',
            progress: 30
          });
          controller.enqueue(encoder.encode(`data: ${progressData2}\n\n`));

          // Make the API call to the LLM
          const response = await fetch('https://apps.abacus.ai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${process.env.ABACUSAI_API_KEY}`
            },
            body: JSON.stringify({
              model: 'gpt-4.1-mini',
              messages: messages,
              stream: true,
              max_tokens: 4000,
              temperature: 0.3,
              response_format: { type: "json_object" }
            }),
          });

          if (!response.ok) {
            throw new Error('Failed to get evaluation from AI service');
          }

          const reader = response?.body?.getReader();
          const decoder = new TextDecoder();
          let buffer = '';
          let partialRead = '';
          let chunkCount = 0;

          // Send progress update
          const progressData3 = JSON.stringify({
            status: 'processing',
            message: 'AI is analyzing your resume...',
            progress: 50
          });
          controller.enqueue(encoder.encode(`data: ${progressData3}\n\n`));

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
                  console.log('Stream completed, processing final buffer...');
                  
                  // Send processing update
                  const progressData4 = JSON.stringify({
                    status: 'processing',
                    message: 'Finalizing evaluation...',
                    progress: 90
                  });
                  controller.enqueue(encoder.encode(`data: ${progressData4}\n\n`));

                  // Process the final buffer
                  if (!buffer || buffer.trim().length === 0) {
                    throw new Error('No content received from AI service');
                  }

                  let result;
                  try {
                    result = JSON.parse(buffer);
                  } catch (parseError) {
                    console.error('Failed to parse buffer:', buffer);
                    throw new Error('Invalid response format from AI service');
                  }

                  // Validate required fields
                  if (!result.overallGrade || !result.criteria) {
                    throw new Error('Incomplete evaluation data received');
                  }
                  
                  // Save to database
                  console.log('Saving evaluation to database...');
                  const savedEvaluation = await db.resumeEvaluation.create({
                    data: {
                      resumeText: resumeText,
                      overallGrade: result.overallGrade,
                      overallScore: result.overallScore || 0,
                      formattingGrade: result.criteria.formattingGrade,
                      contentGrade: result.criteria.contentGrade,
                      atsGrade: result.criteria.atsGrade,
                      grammarGrade: result.criteria.grammarGrade,
                      completenessGrade: result.criteria.completenessGrade,
                      industryGrade: result.criteria.industryGrade,
                      sectionBreakdown: JSON.stringify(result.sectionBreakdown || []),
                      recommendations: JSON.stringify(result.recommendations || []),
                      strengths: JSON.stringify(result.strengths || []),
                      weaknesses: JSON.stringify(result.weaknesses || []),
                    },
                  });
                  console.log('Evaluation saved with ID:', savedEvaluation.id);

                  const finalResult: ResumeEvaluation = {
                    id: savedEvaluation.id,
                    overallGrade: result.overallGrade,
                    overallScore: result.overallScore || 0,
                    criteria: result.criteria,
                    sectionBreakdown: result.sectionBreakdown || [],
                    recommendations: result.recommendations || [],
                    strengths: result.strengths || [],
                    weaknesses: result.weaknesses || [],
                    resumeText: resumeText,
                    createdAt: savedEvaluation.createdAt,
                  };

                  console.log('Sending completion message to client...');
                  const finalData = JSON.stringify({
                    status: 'completed',
                    result: finalResult,
                    progress: 100
                  });
                  controller.enqueue(encoder.encode(`data: ${finalData}\n\n`));
                  controller.close();
                  return;
                }
                try {
                  const parsed = JSON.parse(data);
                  const content = parsed?.choices?.[0]?.delta?.content || '';
                  if (content) {
                    buffer += content;
                    chunkCount++;
                    
                    // Send periodic progress updates
                    if (chunkCount % 10 === 0) {
                      const progressData = JSON.stringify({
                        status: 'processing',
                        message: 'Generating detailed analysis...',
                        progress: Math.min(50 + Math.floor(chunkCount / 2), 85)
                      });
                      controller.enqueue(encoder.encode(`data: ${progressData}\n\n`));
                    }
                  }
                } catch (e) {
                  // Skip invalid JSON
                }
              }
            }
          }

          // If we get here without receiving [DONE], process whatever we have
          if (buffer && buffer.trim().length > 0) {
            console.log('Stream ended without [DONE], attempting to process buffer...');
            try {
              const result = JSON.parse(buffer);
              
              // Save to database
              const savedEvaluation = await db.resumeEvaluation.create({
                data: {
                  resumeText: resumeText,
                  overallGrade: result.overallGrade,
                  overallScore: result.overallScore || 0,
                  formattingGrade: result.criteria.formattingGrade,
                  contentGrade: result.criteria.contentGrade,
                  atsGrade: result.criteria.atsGrade,
                  grammarGrade: result.criteria.grammarGrade,
                  completenessGrade: result.criteria.completenessGrade,
                  industryGrade: result.criteria.industryGrade,
                  sectionBreakdown: JSON.stringify(result.sectionBreakdown || []),
                  recommendations: JSON.stringify(result.recommendations || []),
                  strengths: JSON.stringify(result.strengths || []),
                  weaknesses: JSON.stringify(result.weaknesses || []),
                },
              });

              const finalResult: ResumeEvaluation = {
                id: savedEvaluation.id,
                overallGrade: result.overallGrade,
                overallScore: result.overallScore || 0,
                criteria: result.criteria,
                sectionBreakdown: result.sectionBreakdown || [],
                recommendations: result.recommendations || [],
                strengths: result.strengths || [],
                weaknesses: result.weaknesses || [],
                resumeText: resumeText,
                createdAt: savedEvaluation.createdAt,
              };

              const finalData = JSON.stringify({
                status: 'completed',
                result: finalResult,
                progress: 100
              });
              controller.enqueue(encoder.encode(`data: ${finalData}\n\n`));
            } catch (e) {
              console.error('Failed to process incomplete buffer:', e);
              throw new Error('Evaluation incomplete - please try again');
            }
          }
        } catch (error) {
          console.error('Evaluation error:', error);
          const errorData = JSON.stringify({
            status: 'error',
            message: error instanceof Error ? error.message : 'Failed to evaluate resume'
          });
          controller.enqueue(encoder.encode(`data: ${errorData}\n\n`));
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error) {
    console.error('Resume evaluation error:', error);
    return NextResponse.json(
      { error: 'Failed to evaluate resume' },
      { status: 500 }
    );
  }
}
