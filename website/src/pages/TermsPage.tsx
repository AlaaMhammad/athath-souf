import { useNavigate } from "react-router";
import { 
  ArrowLeft, 
  FileText, 
  CheckCircle,
  Shield,
  AlertCircle,
  Info
} from "lucide-react";

export function TermsPage() {
  const navigate = useNavigate();
  
  const sections = [
    {
      title: "المقدمة",
      icon: Info,
      color: "blue",
      content: [
        "مرحباً بك في تطبيق athath souf لحجز خدمات حراسة المنازل أثناء السفر. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بهذه الشروط والأحكام.",
        "يرجى قراءة هذه الشروط بعناية قبل استخدام خدماتنا. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.",
      ]
    },
    {
      title: "استخدام الخدمة",
      icon: CheckCircle,
      color: "blue",
      content: [
        "يجب أن يكون عمرك 18 عاماً على الأقل لاستخدام هذه الخدمة.",
        "أنت مسؤول عن الحفاظ على سرية معلومات حسابك وكلمة المرور.",
        "أنت توافق على استخدام الخدمة فقط للأغراض القانونية والمشروعة.",
        "يحظر استخدام الخدمة بأي طريقة قد تضر بالتطبيق أو تعطل أو تفرط في تحميل البنية التحتية.",
      ]
    },
    {
      title: "الحجوزات والدفع",
      icon: FileText,
      color: "blue",
      content: [
        "جميع الحجوزات تخضع للتوافر وتأكيد من قبل فريقنا.",
        "الأسعار المعروضة قابلة للتغيير دون إشعار مسبق.",
        "يمكنك إلغاء الحجز قبل 24 ساعة من الموعد المحدد دون رسوم إضافية.",
        "الإلغاء بعد الموعد المحدد قد يؤدي إلى فرض رسوم إلغاء.",
        "جميع المدفوعات آمنة ومحمية من خلال بوابات الدفع المعتمدة.",
      ]
    },
    {
      title: "الخصوصية وحماية البيانات",
      icon: Shield,
      color: "blue",
      content: [
        "نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية.",
        "المعلومات التي تقدمها تُستخدم فقط لتقديم الخدمات المطلوبة.",
        "لن نشارك معلوماتك الشخصية مع أطراف ثالثة دون موافقتك.",
        "نستخدم تقنيات التشفير لحماية بياناتك.",
      ]
    },
    {
      title: "المسؤولية",
      icon: AlertCircle,
      color: "blue",
      content: [
        "نبذل قصارى جهدنا لتوفير خدمات حراسة عالية الجودة.",
        "athath souf غير مسؤولة عن أي أضرار مباشرة أو غير مباشرة ناتجة عن استخدام الخدمة.",
        "الحراس المقدمون من قبلنا مدربون ومؤهلون، ولكن المسؤولية المباشرة تقع على الشركة المزودة للخدمة.",
        "في حالة حدوث أي مشكلة، يرجى التواصل مع فريق الدعم الفني على الفور.",
      ]
    },
    {
      title: "تعديل الشروط",
      icon: FileText,
      color: "blue",
      content: [
        "نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت.",
        "سيتم إخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق.",
        "استمرارك في استخدام الخدمة بعد التعديلات يعني موافقتك على الشروط الجديدة.",
      ]
    },
  ];
  
  const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
    blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200" },
    green: { bg: "bg-green-50", text: "text-green-600", border: "border-green-200" },
    purple: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-200" },
    indigo: { bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-200" },
    yellow: { bg: "bg-yellow-50", text: "text-yellow-600", border: "border-yellow-200" },
    red: { bg: "bg-red-50", text: "text-red-600", border: "border-red-200" },
  };
  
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
          <h1 className="text-3xl font-bold">الشروط والأحكام</h1>
          <p className="text-blue-100 mt-2">شروط استخدام تطبيق athath souf</p>
        </div>
      </div>
      
      {/* Last Updated */}
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
          <p className="text-blue-900 text-center">
            <span className="font-bold">آخر تحديث:</span> 25 يناير 2026
          </p>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-md mx-auto px-4 pb-6 space-y-4">
        {sections.map((section, index) => {
          const Icon = section.icon;
          const colors = colorClasses[section.color];
          
          return (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-md overflow-hidden border-2 ${colors.border}`}
            >
              <div className={`${colors.bg} p-4`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${colors.bg} rounded-full flex items-center justify-center border-2 ${colors.border}`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <h2 className={`text-xl font-bold ${colors.text}`}>
                    {section.title}
                  </h2>
                </div>
              </div>
              
              <div className="p-4 space-y-3">
                {section.content.map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-gray-700 leading-relaxed">
                    • {paragraph}
                  </p>
                ))}
              </div>
            </div>
          );
        })}
        
        {/* Contact Section */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl shadow-md p-6 text-center">
          <FileText className="w-12 h-12 mx-auto mb-3 opacity-90" />
          <h3 className="text-xl font-bold mb-2">لديك أسئلة؟</h3>
          <p className="text-blue-100 mb-4">
            إذا كان لديك أي استفسار حول الشروط والأحكام، لا تتردد في التواصل معنا
          </p>
          <button
            onClick={() => navigate("/support")}
            className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors"
          >
            تواصل معنا
          </button>
        </div>
      </div>
    </div>
  );
}