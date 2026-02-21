import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const analyzeResume = async (resumeText: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following resume text and provide a structured analysis.
    Resume Text: ${resumeText}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.INTEGER, description: "Overall resume quality score (0-100)" },
          skills: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Extracted skills"
          },
          experience: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                role: { type: Type.STRING },
                company: { type: Type.STRING },
                duration: { type: Type.STRING },
                highlights: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          redFlags: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Potential issues like missing metrics, weak wording, gaps"
          },
          improvements: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Actionable suggestions for improvement"
          }
        },
        required: ["score", "skills", "experience", "redFlags", "improvements"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const matchJob = async (resumeText: string, jobDescription: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Compare the following resume with the job description.
    Resume: ${resumeText}
    Job Description: ${jobDescription}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          matchScore: { type: Type.INTEGER, description: "Job fit score (0-100)" },
          matchingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          alignmentFeedback: { type: Type.STRING },
          optimizationTips: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["matchScore", "matchingSkills", "missingSkills", "alignmentFeedback", "optimizationTips"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const generateRoadmap = async (currentSkills: string[], targetRole: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Create a personalized career roadmap to become a ${targetRole} starting from these skills: ${currentSkills.join(", ")}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          phases: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                skills: { type: Type.ARRAY, items: { type: Type.STRING } },
                projects: { type: Type.ARRAY, items: { type: Type.STRING } },
                resources: { type: Type.ARRAY, items: { type: Type.STRING } },
                timeline: { type: Type.STRING }
              }
            }
          },
          trendingSkills: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["phases", "trendingSkills"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const generateInterviewQuestions = async (resumeText: string, targetRole: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate interview questions for a ${targetRole} role based on this resume: ${resumeText}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            type: { type: Type.STRING, description: "Technical, Behavioral, or Scenario" },
            hint: { type: Type.STRING }
          }
        }
      }
    }
  });

  return JSON.parse(response.text || "[]");
};

export const evaluateInterviewAnswer = async (question: string, answer: string, role: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Evaluate this interview answer for a ${role} position.
    Question: ${question}
    Answer: ${answer}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.INTEGER, description: "Score from 0-100" },
          feedback: { type: Type.STRING },
          betterAnswer: { type: Type.STRING, description: "A more optimized version of the answer" }
        },
        required: ["score", "feedback", "betterAnswer"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const rankResumes = async (resumes: string[], jobDescription: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Rank these resumes based on their fit for the following job description.
    Job Description: ${jobDescription}
    Resumes: ${resumes.join("\n---RESUME_SEPARATOR---\n")}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            index: { type: Type.INTEGER, description: "The index of the resume in the input list" },
            score: { type: Type.INTEGER },
            reasoning: { type: Type.STRING }
          }
        }
      }
    }
  });

  return JSON.parse(response.text || "[]");
};

export const optimizeBulletPoint = async (bulletPoint: string, role: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Optimize this resume bullet point for a ${role} position using the STAR method (Situation, Task, Action, Result). Make it more impactful and quantifiable.
    Bullet Point: ${bulletPoint}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          optimized: { type: Type.STRING },
          explanation: { type: Type.STRING },
          metricsSuggested: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["optimized", "explanation", "metricsSuggested"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const analyzeSkillGap = async (currentSkills: string[], targetRole: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the skill gap between these current skills: ${currentSkills.join(", ")} and the requirements for a ${targetRole} role in the current market.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          criticalGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
          secondaryGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
          trendingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          learningPath: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["criticalGaps", "secondaryGaps", "trendingSkills", "learningPath"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const generateCoverLetter = async (resumeText: string, jobDescription: string, tone: string = "Professional") => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a ${tone} cover letter based on this resume and job description.
    Resume: ${resumeText}
    Job Description: ${jobDescription}`,
    config: {
      systemInstruction: "You are an expert career coach and professional writer."
    }
  });

  return response.text;
};
