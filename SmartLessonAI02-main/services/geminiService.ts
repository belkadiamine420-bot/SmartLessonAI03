
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the Google GenAI client with the API key from environment variables
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLessonContent = async (params: {
  grade: string;
  week: string;
  module?: string;
  subject: string;
  field?: string;
  activity: string;
  topic: string;
  targetCompetency?: string;
}) => {
  const prompt = `
    أنت خبير في تطوير المناهج التعليمية الجزائرية (الجيل الثاني).
    قم بتوليد مذكرة بيداغوجية احترافية لهذا الدرس وفق النموذج الرسمي المعتمد في وزارة التربية الوطنية الجزائرية.
    المستوى: السنة الثانية ابتدائي
    الأسبوع: ${params.week}
    المقطع: ${params.module}
    المادة: ${params.subject}
    الميدان: ${params.field}
    النشاط: ${params.activity}
    الموضوع: ${params.topic}
    الكفاءة المستهدفة المحددة: ${params.targetCompetency || 'توليد بناءً على الموضوع'}

    يجب أن يكون الرد بصيغة JSON فقط بالهيكل التالي:
    {
      "finalCompetency": "نص الكفاءة الختامية",
      "learningObjective": "نص الهدف التعلمي",
      "stages": [
        {
          "title": "مرحلة الانطلاق",
          "subtitle": "(التمهيد)",
          "process": "وصف تفصيلي لسيرورة التعلم والأنشطة",
          "indicators": "مؤشرات التقويم لهذه المرحلة"
        },
        {
          "title": "بناء التعلمات",
          "subtitle": "(الاستكشاف والبناء)",
          "process": "وصف تفصيلي لسيرورة التعلم والأنشطة",
          "indicators": "مؤشرات التقويم لهذه المرحلة"
        },
        {
          "title": "استثمار المكتسبات",
          "subtitle": "(التدريب والإدماج)",
          "process": "وصف تفصيلي لسيرورة التعلم والأنشطة",
          "indicators": "مؤشرات التقويم لهذه المرحلة"
        }
      ],
      "teacherNotes": "ملاحظات وتوجيهات بيداغوجية للمعلم"
    }

    التزم باللغة التربوية الجزائرية الرصينة (الجيل الثاني). اجعل الأنشطة غنية ومفصلة.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
        responseMimeType: "application/json"
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return JSON.stringify({
      error: true,
      message: "عذراً، حدث خطأ أثناء توليد المذكرة. يرجى المحاولة لاحقاً."
    });
  }
};
