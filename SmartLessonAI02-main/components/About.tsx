
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold text-blue-800 mb-8 border-r-4 border-blue-800 pr-4">من نحن</h1>
      <div className="bg-white p-8 rounded-xl shadow-md space-y-6 text-lg leading-relaxed">
        <p>
          المنصة الذكية للمذكرات التربوية هي مبادرة تكنولوجية تربوية تهدف إلى تمكين الأساتذة الجزائريين من أدوات حديثة تعتمد على الذكاء الاصطناعي لتطوير أدائهم البيداغوجي.
        </p>
        <p>
          نحن نؤمن بأن وقت الأستاذ ثمين، لذا قمنا ببرمجة هذا النظام ليقوم بتحويل المخططات السنوية (مخططات بناء التعلمات) إلى مذكرات تفصيلية جاهزة للاستخدام في ثوانٍ معدودة، مع الالتزام التام بمعايير "الجيل الثاني" التي أقرتها وزارة التربية الوطنية.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-blue-900 mb-2">رؤيتنا</h3>
            <p className="text-sm">رقمنة قطاع التربية وتوفير الجهد والوقت للأستاذ للتركيز على الجانب الإنساني والتربوي للتعليم.</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-green-900 mb-2">رسالتنا</h3>
            <p className="text-sm">تقديم تكنولوجيا ذكية، آمنة، وسهلة الاستخدام مجاناً لكل المربين في ربوع الوطن.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
