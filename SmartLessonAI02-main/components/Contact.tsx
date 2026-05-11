
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <h1 className="text-3xl font-bold text-blue-800 mb-8 border-r-4 border-blue-800 pr-4">اتصل بنا</h1>
      <div className="bg-white p-8 rounded-xl shadow-md">
        <div className="mb-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
          <h3 className="font-bold text-blue-800 mb-2">تابعنا على مواقع التواصل الاجتماعي:</h3>
          <div className="flex gap-6">
            <a 
              href="https://www.facebook.com/amine.belkadi.146?locale=fr_FR" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-semibold transition"
            >
              <span className="text-xl">Facebook</span>
            </a>
            <a 
              href="https://www.instagram.com/belkadi_amine/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-pink-600 hover:text-pink-800 font-semibold transition"
            >
              <span className="text-xl">Instagram</span>
            </a>
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-12">
            <div className="text-green-500 text-6xl mb-4">✓</div>
            <h2 className="text-2xl font-bold mb-2">شكراً لتواصلك معنا!</h2>
            <p className="text-gray-600">سنقوم بالرد على رسالتك في أقرب وقت ممكن.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="mt-6 text-blue-600 font-bold hover:underline"
            >
              إرسال رسالة أخرى
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">الاسم الكامل</label>
              <input type="text" required className="w-full p-2 border rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">البريد الإلكتروني</label>
              <input type="email" required className="w-full p-2 border rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">الموضوع</label>
              <input type="text" required className="w-full p-2 border rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">الرسالة</label>
              <textarea required rows={5} className="w-full p-2 border rounded-md"></textarea>
            </div>
            <button className="w-full py-3 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition shadow-lg">
              إرسال الرسالة
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
