
import React, { useState, useEffect } from 'react';
import { GradeLevel } from '../types';
import { MODULES, SUBJECTS, SUBJECTS_DB, ActivityItem, getModuleByWeek, CURRICULUM_DATABASE, WEEKS_LIST } from '../constants';
import { generateLessonContent } from '../services/geminiService';
import LessonResult from './LessonResult';

const Generator: React.FC = () => {
  const [grade, setGrade] = useState<GradeLevel>(GradeLevel.PRIMARY_2);
  const [week, setWeek] = useState(WEEKS_LIST[2]); 
  const [module, setModule] = useState(MODULES[1]);
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [field, setField] = useState('');
  const [activityKey, setActivityKey] = useState('');
  
  const [topic, setTopic] = useState('');
  const [availableTopics, setAvailableTopics] = useState<string[]>([]);
  const [targetCompetency, setTargetCompetency] = useState('');
  const [isAutoMatched, setIsAutoMatched] = useState(false);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLesson, setGeneratedLesson] = useState<{content: string, params: any} | null>(null);

  // New fields
  const [teacherName, setTeacherName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [lessonDate, setLessonDate] = useState(new Date().toISOString().split('T')[0]);
  const [academicYear, setAcademicYear] = useState('2025/2026');

  useEffect(() => {
    setModule(getModuleByWeek(week));
  }, [week]);

  useEffect(() => {
    const fields = SUBJECTS_DB[subject]?.fields || [];
    const initialField = fields[0] || '';
    setField(initialField);
    const activities = SUBJECTS_DB[subject]?.activities[initialField] || [];
    setActivityKey(activities[0]?.id || '');
  }, [subject]);

  useEffect(() => {
    const available = SUBJECTS_DB[subject]?.activities[field] || [];
    if (available.length > 0) {
      setActivityKey(available[0].id);
    } else {
      setActivityKey('');
    }
  }, [field]);

  // جلب المواضيع والكفاءة مع دعم القائمة المنسدلة
  useEffect(() => {
    const subjectData = CURRICULUM_DATABASE[subject];
    const fieldData = subjectData ? subjectData[field] : null;
    const activityData = fieldData ? fieldData[activityKey] : null;
    
    if (activityData && activityData[week]) {
      const lessonData = activityData[week];
      // تقسيم السلسلة إذا كانت تحتوي على دروس متعددة مفصولة بـ |
      const topics = lessonData.topic.split('|').map(t => t.trim());
      
      let finalTopic = topics[0];
      // إضافة "تابع" إذا كان الدرس ممتداً (نفس موضوع الأسبوع السابق) - خاص بالتعبير الكتابي والرياضيات والتربية الإسلامية وفن الرسم والتلوين وفن التصميم والصرف والإملاء والأغنية التربوية والتذوق الموسيقي والألعاب الرياضياتية
      if (field === 'التعبير الكتابي' || subject === 'الرياضيات' || subject === 'التربية الإسلامية' || activityKey === 'ART_DRAW_COLOR' || activityKey === 'ART_DESIGN' || activityKey === 'AR_SARF' || activityKey === 'ART_SONG' || activityKey === 'ART_MUSIC_TASTING' || activityKey === 'MATH_GAMES') {
        const currentWeekIndex = WEEKS_LIST.indexOf(week);
        if (currentWeekIndex > 0) {
          const prevWeek = WEEKS_LIST[currentWeekIndex - 1];
          const prevLesson = activityData[prevWeek];
          if (prevLesson) {
            const prevTopic = prevLesson.topic.split('|')[0].trim();
            const cleanPrev = prevTopic.replace('تابع:', '').replace('تابع', '').trim();
            const cleanCurr = finalTopic.replace('تابع:', '').replace('تابع', '').trim();
            if (cleanPrev === cleanCurr && !finalTopic.includes('تابع')) {
              finalTopic = `تابع: ${finalTopic}`;
              topics[0] = finalTopic;
            }
          }
        }
      }

      setAvailableTopics(topics);
      setTopic(finalTopic);
      setTargetCompetency(lessonData.competency);
      setIsAutoMatched(true);
      const timer = setTimeout(() => setIsAutoMatched(false), 2000);
      return () => clearTimeout(timer);
    } else {
      // خاص بنشاط التعبير الكتابي والرياضيات والتربية الإسلامية وفن الرسم والتلوين وفن التصميم والصرف والإملاء والأغنية التربوية والتذوق الموسيقي والألعاب الرياضياتية: البحث عن آخر موضوع متاح لتجنب الحقل الفارغ
      if ((field === 'التعبير الكتابي' || subject === 'الرياضيات' || subject === 'التربية الإسلامية' || activityKey === 'ART_DRAW_COLOR' || activityKey === 'ART_DESIGN' || activityKey === 'AR_SARF' || activityKey === 'ART_SONG' || activityKey === 'ART_MUSIC_TASTING' || activityKey === 'MATH_GAMES') && activityData) {
        const currentWeekIndex = WEEKS_LIST.indexOf(week);
        for (let i = currentWeekIndex - 1; i >= 0; i--) {
          const prevWeek = WEEKS_LIST[i];
          if (activityData[prevWeek]) {
            const lastTopic = activityData[prevWeek].topic.split('|')[0].trim();
            const newTopic = lastTopic.includes('تابع') ? lastTopic : `تابع: ${lastTopic}`;
            setAvailableTopics([newTopic]);
            setTopic(newTopic);
            setTargetCompetency(activityData[prevWeek].competency);
            setIsAutoMatched(true);
            const timer = setTimeout(() => setIsAutoMatched(false), 2000);
            return () => clearTimeout(timer);
          }
        }
      }

      setAvailableTopics([]);
      setTopic('');
      setTargetCompetency('');
      setIsAutoMatched(false);
    }
  }, [week, activityKey, field, subject]);

  const getActivityLabel = (key: string): string => {
    const available = SUBJECTS_DB[subject]?.activities[field] || [];
    return available.find(a => a.id === key)?.label || '';
  };

  const handleGenerate = async () => {
    if (!topic) {
      alert('يرجى اختيار أسبوع يحتوي على درس أو إدخال الموضوع يدوياً');
      return;
    }
    setIsGenerating(true);
    const activityLabel = getActivityLabel(activityKey);
    const params = { 
      grade, 
      week, 
      module, 
      subject, 
      field, 
      activity: activityLabel, 
      activityKey, 
      topic, 
      targetCompetency,
      teacherName,
      schoolName,
      lessonDate,
      academicYear
    };
    const content = await generateLessonContent(params);
    setGeneratedLesson({ content, params });
    setIsGenerating(false);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl text-right">
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 no-print border-t-8 border-blue-800 transition-all duration-500">
        <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <span className="p-2 bg-blue-100 rounded-lg text-blue-800 shadow-sm">🏫</span> المنصة الذكية للمذكرات
          </h1>
          {isAutoMatched && (
            <span className="animate-bounce bg-green-500 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-md">
              ✓ تم جلب قائمة الدروس
            </span>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* New Personal Info Fields */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100 mb-2">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">الاسم واللقب</label>
              <input 
                type="text" 
                className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-400 outline-none"
                value={teacherName}
                onChange={(e) => setTeacherName(e.target.value)}
                placeholder="اسم الأستاذ..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">المدرسة</label>
              <input 
                type="text" 
                className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-400 outline-none"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="اسم المدرسة..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">التاريخ</label>
              <input 
                type="date" 
                className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-400 outline-none"
                value={lessonDate}
                onChange={(e) => setLessonDate(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">العام الدراسي</label>
              <input 
                type="text" 
                className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-400 outline-none"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                placeholder="2025/2026"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2">الأسبوع الدراسي</label>
            <select 
              className="w-full p-3 border-2 border-blue-200 rounded-xl focus:ring-4 focus:ring-blue-50 outline-none bg-blue-50 font-bold text-blue-900 shadow-sm"
              value={week}
              onChange={(e) => setWeek(e.target.value)}
            >
              {WEEKS_LIST.map(w => (
                <option key={w} value={w}>{w.includes('2/1') ? `إدماج وتقويم (${w})` : `الأسبوع ${w}`}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2">المقطع التعلمي</label>
            <input type="text" readOnly className="w-full p-3 border-2 border-gray-100 rounded-xl bg-gray-50 font-bold text-gray-500 italic" value={module} />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2">المادة</label>
            <select className="w-full p-3 border-2 border-gray-100 rounded-xl focus:ring-4 focus:ring-blue-100 font-bold shadow-sm" value={subject} onChange={(e) => setSubject(e.target.value)}>
              {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2">الميدان</label>
            <select className="w-full p-3 border-2 border-gray-100 rounded-xl focus:ring-4 focus:ring-blue-50 transition font-bold shadow-sm" value={field} onChange={(e) => setField(e.target.value)}>
              {(SUBJECTS_DB[subject]?.fields || []).map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-blue-700 mb-2">النشاط التعلمي</label>
            <select 
              className={`w-full p-3 border-2 border-blue-100 rounded-xl bg-white focus:ring-4 focus:ring-blue-50 font-bold shadow-sm ${activityKey === 'ART_SONG' ? 'text-red-600' : ''}`} 
              value={activityKey} 
              onChange={(e) => setActivityKey(e.target.value)}
            >
              {(SUBJECTS_DB[subject]?.activities[field] || []).map(a => (
                <option key={a.id} value={a.id} className={a.id === 'ART_SONG' ? 'text-red-600' : ''}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>

          {/* حقل الموضوع الذكي: قائمة منسدلة أو حقل إدخال */}
          <div className="lg:col-span-1">
            <label className="block text-sm font-bold text-gray-600 mb-2">موضوع الدرس</label>
            {availableTopics.length > 1 ? (
              <select 
                className={`w-full p-3 border-2 border-green-300 rounded-xl bg-green-50 focus:ring-4 focus:ring-green-100 font-bold shadow-sm animate-fade-in ${activityKey === 'ART_SONG' ? 'text-red-600' : 'text-green-900'}`}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              >
                {availableTopics.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            ) : (
              <input 
                type="text"
                className={`w-full p-3 border-2 rounded-xl transition-all duration-300 font-bold shadow-sm ${
                  isAutoMatched ? 'border-green-400 bg-green-50' : 'border-gray-200 bg-white'
                } ${activityKey === 'ART_SONG' ? 'text-red-600' : ''}`}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="اكتب الموضوع..."
              />
            )}
          </div>

          <div className="lg:col-span-3">
            <label className="block text-sm font-bold text-gray-600 mb-2">الكفاءة المستهدفة</label>
            <textarea className="w-full p-4 border-2 border-gray-100 rounded-xl bg-gray-50 text-sm font-semibold italic h-20 resize-none text-gray-600 shadow-inner" value={targetCompetency} readOnly />
          </div>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className={`mt-10 w-full py-5 rounded-2xl font-black text-white text-xl shadow-2xl transition-all transform hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-4 ${
            isGenerating ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-800 via-blue-700 to-blue-900'
          }`}
        >
          {isGenerating ? (
            <><div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div> جاري صياغة المذكرة...</>
          ) : (
            <><span>✨</span> توليد المذكرة البيداغوجية</>
          )}
        </button>
      </div>

      {generatedLesson && <LessonResult content={generatedLesson.content} params={generatedLesson.params} />}
    </div>
  );
};

export default Generator;
