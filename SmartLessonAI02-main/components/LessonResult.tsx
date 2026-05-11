
import React, { useState, useRef, useMemo } from 'react';
// @ts-ignore
import html2pdf from 'html2pdf.js';

interface LessonData {
  finalCompetency: string;
  learningObjective: string;
  stages: {
    title: string;
    subtitle: string;
    process: string;
    indicators: string;
  }[];
  teacherNotes: string;
  error?: boolean;
  message?: string;
}

interface Props {
  content: string;
  params: {
    grade: string;
    week: string;
    subject: string;
    module?: string;
    field?: string;
    activity: string;
    topic: string;
    targetCompetency?: string;
    teacherName?: string;
    schoolName?: string;
    lessonDate?: string;
    academicYear?: string;
  };
}

const LessonResult: React.FC<Props> = ({ content, params }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const initialData = useMemo<LessonData>(() => {
    try {
      return JSON.parse(content);
    } catch (e) {
      console.error("Failed to parse lesson content as JSON", e);
      return {
        finalCompetency: "خطأ في معالجة البيانات",
        learningObjective: "",
        stages: [],
        teacherNotes: "",
        error: true,
        message: "حدث خطأ في عرض المذكرة. يرجى إعادة التوليد."
      };
    }
  }, [content]);

  const [editableData, setEditableData] = useState<LessonData>(initialData);

  // Update editableData when content changes
  React.useEffect(() => {
    setEditableData(initialData);
  }, [initialData]);

  const handleStageChange = (idx: number, field: keyof LessonData['stages'][0], value: string) => {
    const newStages = [...editableData.stages];
    newStages[idx] = { ...newStages[idx], [field]: value };
    setEditableData({ ...editableData, stages: newStages });
  };

  const handleDownloadPDF = () => {
    if (!printRef.current) return;
    
    setIsDownloading(true);
    
    const element = printRef.current;
    const opt = {
      margin: [5, 5, 5, 5] as [number, number, number, number],
      filename: `مذكرة_${params.subject}_${params.topic}.pdf`,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true, logging: false },
      jsPDF: { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const }
    };

    html2pdf().set(opt).from(element).save().then(() => {
      setIsDownloading(false);
    }).catch((err: any) => {
      console.error('PDF Error:', err);
      setIsDownloading(false);
    });
  };

  const handlePrint = () => {
    window.print();
  };

  if (editableData.error) {
    return (
      <div className="bg-red-50 border-2 border-red-200 p-6 rounded-xl text-red-700 text-center mt-8 font-bold">
        {editableData.message}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200 mt-8">
      <div className="bg-gray-100 p-4 border-b flex flex-wrap gap-4 justify-between items-center no-print">
        <h2 className="font-bold text-gray-700 flex items-center gap-2">
          <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          المذكرة البيداغوجية الجاهزة
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className={`px-4 py-2 rounded text-sm font-semibold transition shadow flex items-center gap-2 ${
              isEditing ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50'
            }`}
          >
            {isEditing ? 'حفظ التعديلات' : 'تعديل المذكرة'}
          </button>
          <button 
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className={`px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm font-semibold transition shadow flex items-center gap-2 ${isDownloading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isDownloading ? (
              <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> جاري التحميل...</>
            ) : (
              <>تحميل PDF</>
            )}
          </button>
          <button 
            onClick={handlePrint}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm font-semibold transition shadow"
          >
            طباعة
          </button>
        </div>
      </div>

      <div ref={printRef} className="p-4 md:p-8 print:p-2 bg-white font-serif" style={{ direction: 'rtl' }}>
        {/* Top Header Section */}
        <div className="flex justify-between items-start mb-4 text-[10px] md:text-xs leading-tight">
          <div className="w-1/3 text-right">
            <p className="font-bold">الجمهورية الجزائرية الديمقراطية الشعبية</p>
            <p className="font-bold">وزارة التربية الوطنية</p>
            <p className="font-bold">مديرية التربية لولاية: .................</p>
          </div>
          <div className="w-1/3 text-center flex flex-col items-center">
            <div className="border-2 border-black rounded-2xl px-6 py-2 mb-2">
              <h1 className="font-bold text-xl md:text-2xl">مذكرة تربوية</h1>
            </div>
          </div>
          <div className="w-1/3 text-right">
            <p>المقاطعة التفتيشية: .................................</p>
            <p>المدرسة: {params.schoolName || '.................................'}</p>
            <p>الأستاذ(ة): {params.teacherName || '.................................'}</p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 border-2 border-black mb-2 text-xs md:text-sm">
          <div className="border-l border-b border-black p-2 flex justify-between bg-gray-50">
            <span className="font-bold">المستوى</span>
            <span>الثانية ابتدائي</span>
          </div>
          <div className="border-b border-black p-2 flex justify-between bg-gray-50">
            <span className="font-bold">السنة الدراسية</span>
            <span>{params.academicYear || '2025/2026'}</span>
          </div>
          
          <div className="border-l border-b border-black p-2 flex justify-between">
            <span className="font-bold">المادة</span>
            <span>{params.subject}</span>
          </div>
          <div className="border-b border-black p-2 flex justify-between">
            <span className="font-bold">النشاط</span>
            <span>{params.activity}</span>
          </div>

          <div className="border-l border-black p-2 flex justify-between bg-gray-50">
            <span className="font-bold">التاريخ</span>
            <span>{params.lessonDate || '.................................'}</span>
          </div>
          <div className="p-2 flex justify-between bg-gray-50">
            <span className="font-bold">الموضوع</span>
            <span className="font-bold">{params.topic}</span>
          </div>
        </div>

        {/* Competency Boxes */}
        <div className="border-2 border-black border-t-0 mb-4 text-xs md:text-sm">
          <div className="border-b border-black p-2 flex gap-4">
            <span className="font-bold whitespace-nowrap">الكفاءة الختامية</span>
            {isEditing ? (
              <textarea 
                className="flex-1 p-1 border border-blue-300 rounded bg-blue-50 focus:outline-none"
                value={editableData.finalCompetency}
                onChange={(e) => setEditableData({ ...editableData, finalCompetency: e.target.value })}
                rows={2}
              />
            ) : (
              <span className="flex-1">{editableData.finalCompetency}</span>
            )}
          </div>
          <div className="p-2 flex gap-4">
            <span className="font-bold whitespace-nowrap">الهدف التعلمي</span>
            {isEditing ? (
              <textarea 
                className="flex-1 p-1 border border-blue-300 rounded bg-blue-50 focus:outline-none font-bold"
                value={editableData.learningObjective}
                onChange={(e) => setEditableData({ ...editableData, learningObjective: e.target.value })}
                rows={2}
              />
            ) : (
              <span className="flex-1 font-bold">{editableData.learningObjective}</span>
            )}
          </div>
        </div>

        {/* Main Table */}
        <table className="w-full border-collapse border-2 border-black text-[10px] md:text-xs mb-4">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-black p-2 w-[15%]">المراحل</th>
              <th className="border border-black p-2 w-[70%]">السيرورة التعلمية (أنشطة التعليم والتعلم)</th>
              <th className="border border-black p-2 w-[15%]">مؤشرات التقويم</th>
            </tr>
          </thead>
          <tbody>
            {editableData.stages.map((stage, idx) => (
              <tr key={idx} className="align-top">
                <td className="border border-black p-2 text-center font-bold">
                  {isEditing ? (
                    <div className="flex flex-col gap-1">
                      <input 
                        className="w-full p-1 border border-blue-200 rounded text-center font-bold"
                        value={stage.title}
                        onChange={(e) => handleStageChange(idx, 'title', e.target.value)}
                      />
                      <input 
                        className="w-full p-1 border border-blue-100 rounded text-center text-[8px] md:text-[10px] font-normal"
                        value={stage.subtitle}
                        onChange={(e) => handleStageChange(idx, 'subtitle', e.target.value)}
                      />
                    </div>
                  ) : (
                    <>
                      <p>{stage.title}</p>
                      <p className="text-[8px] md:text-[10px] font-normal text-gray-600">{stage.subtitle}</p>
                    </>
                  )}
                </td>
                <td className="border border-black p-2 whitespace-pre-wrap leading-relaxed">
                  {isEditing ? (
                    <textarea 
                      className="w-full p-1 border border-blue-200 rounded bg-blue-50 focus:outline-none min-h-[100px]"
                      value={stage.process}
                      onChange={(e) => handleStageChange(idx, 'process', e.target.value)}
                    />
                  ) : (
                    stage.process
                  )}
                </td>
                <td className="border border-black p-2 text-center italic">
                  {isEditing ? (
                    <textarea 
                      className="w-full p-1 border border-blue-200 rounded bg-blue-50 focus:outline-none text-center italic"
                      value={stage.indicators}
                      onChange={(e) => handleStageChange(idx, 'indicators', e.target.value)}
                    />
                  ) : (
                    stage.indicators
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Teacher Notes */}
        <div className="border-2 border-black p-2 mb-6 text-xs md:text-sm bg-gray-50">
          <p className="font-bold mb-1 underline">ملاحظات المعلم:</p>
          {isEditing ? (
            <textarea 
              className="w-full p-2 border border-blue-300 rounded bg-blue-50 focus:outline-none italic"
              value={editableData.teacherNotes}
              onChange={(e) => setEditableData({ ...editableData, teacherNotes: e.target.value })}
              rows={3}
            />
          ) : (
            <p className="whitespace-pre-wrap italic">{editableData.teacherNotes}</p>
          )}
        </div>

        {/* Signatures */}
        <div className="flex justify-between text-xs md:text-sm font-bold px-4">
          <p>توقيع المفتش</p>
          <p>توقيع المدير</p>
          <p>توقيع الأستاذ</p>
        </div>
      </div>
    </div>
  );
};

export default LessonResult;
