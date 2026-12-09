import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  ArrowLeft, 
  Phone, 
  Mail,
  HelpCircle,
  Clock,
  MessageCircle
} from "lucide-react";

export function SupportPage() {
  const navigate = useNavigate();
  
  const faqs = [
    {
      question: "كيف يمكنني حجز خدمة حراسة؟",
      answer: "اذهب إلى صفحة الحجز، اختر نوع الخدمة، املأ التفاصيل المطلوبة،cassert الحجز."
    },
    {
      question: "ما هي طرق الدفع المتاحة؟",
      answer: "نقبل الدفع نقداً عند تقديم الخدمة، أو عن طريق التحويل البنكي، أو بطاقات الائتمان."
    },
    {
      question: "هل يمكنني إلغاء الحجز؟",
      answer: "نعم، يمكنك إلغاء الحجز قبل 24 ساعة من موعد الخدمة دون أي رسوم."
    },
    {
      question: "كيف أتواصل مع الحارس؟",
      answer: "سيتم إرسال بيانات التواصل مع الحارس عبر البريد الإلكتروني أو الرسائل النصية بعد تأكيد الحجز."
    },
  ];
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 mb-4 hover:opacity-80"
          >
            <ArrowLeft className="w-5 h-5 transform rotate-180" />
            <span>العودة</span>
          </button>
          <h1 className="text-3xl font-bold">المساعدة والدعم</h1>
          <p className="text-blue-100 mt-2">نحن هنا لمساعدتك في أي وقت</p>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Contact Methods */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
          
          <div className="space-y-4">
            <a
              href="tel:+966501234567"
              className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
            >
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-bold text-gray-900">الهاتف</p>
                <p className="text-sm text-gray-600">+966 50 123 4567</p>
              </div>
            </a>
            
            <a
              href="mailto:support@athathsouf.shop"
              className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
            >
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-bold text-gray-900">البريد الإلكتروني</p>
                <p className="text-sm text-gray-600">support@athathsouf.shop</p>
              </div>
            </a>
            
            <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-bold text-gray-900">ساعات العمل</p>
                <p className="text-sm text-gray-600">24/7 - نحن متاحون دائماً</p>
              </div>
            </div>
            
            <a
              href="https://wa.me/966501234567"
              className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
            >
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-bold text-gray-900">واتساب</p>
                <p className="text-sm text-gray-600">+966 50 123 4567</p>
              </div>
            </a>
          </div>
        </div>
        
        {/* FAQs */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-blue-600" />
            <span>الأسئلة الشائعة</span>
          </h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group"
              >
                <summary className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-600 font-bold text-sm">{index + 1}</span>
                  </div>
                  <p className="font-bold text-gray-900 flex-1">{faq.question}</p>
                </summary>
                <div className="px-4 py-3 text-gray-700">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}