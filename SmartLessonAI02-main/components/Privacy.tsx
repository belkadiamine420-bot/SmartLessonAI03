
import React from 'react';

const Privacy: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold text-blue-800 mb-8 border-r-4 border-blue-800 pr-4">سياسة الخصوصية</h1>
      <div className="bg-white p-8 rounded-xl shadow-md space-y-6 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">1. مقدمة</h2>
          <p>نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. توضح هذه السياسة كيفية تعاملنا مع المعلومات عند استخدامك لمنصتنا.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">2. البيانات التي نجمعها</h2>
          <p>لا نقوم بجمع أي بيانات شخصية حساسة. المعلومات التي تدخلها لتوليد المذكرات (مثل اسم الأستاذ أو اسم المدرسة) تُستخدم فقط لغرض ملء القوالب ولا يتم تخزينها في قواعد بياناتنا الدائمة.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">3. ملفات تعريف الارتباط</h2>
          <p>قد نستخدم ملفات تعريف الارتباط التقنية البسيطة لضمان عمل الموقع بشكل صحيح وحفظ تفضيلات اللغة أو الوضع الليلي.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">4. الأمان</h2>
          <p>نستخدم بروتوكولات تشفير متقدمة (SSL) لضمان أن اتصالك بالموقع آمن تماماً، كما أن المذكرات التي تولدها تظل تحت تحكمك الكامل.</p>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
