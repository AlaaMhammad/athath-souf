import { useNavigate } from "react-router";
import { 
  ArrowLeft, 
  Shield, 
  Lock,
  Eye,
  Database,
  UserCheck,
  FileText,
  Globe,
  Phone,
  Mail
} from "lucide-react";

export function PrivacyPage() {
  const navigate = useNavigate();
  
  const sections = [
    {
      title: "المقدمة",
      icon: Shield,
      color: "blue",
      content: [
        "في athath souf، نحن نقدر خصوصيتك ونلتزم بحماية معلوماتك الشخصية.",
        "هذه السياسة توضح كيفية جمع واستخدام وحماية بياناتك عند استخدام تطبيق حراسة المنازل أثناء السفر.",
        "باستخدامك للتطبيق، فإنك توافق على جمع واستخدام المعلومات وفقاً لهذه السياسة.",
      ]
    },
    {
      title: "المعلومات التي نجمعها",
      icon: Database,
      color: "blue",
      content: [
        "معلومات الحساب: الاسم، البريد الإلكتروني، رقم الجوال، وكلمة المرور.",
        "معلومات الحجز: تفاصيل الحجوزات، العناوين، تواريخ السفر، ونوع الخدمة المطلوبة.",
        "معلومات الدفع: تفاصيل الدفع يتم معالجتها عبر بوابات دفع آمنة ومعتمدة.",
        "معلومات الاستخدام: بيانات حول كيفية استخدامك للتطبيق لتحسين خدماتنا.",
      ]
    },
    {
      title: "كيفية استخدام المعلومات",
      icon: Eye,
      color: "blue",
      content: [
        "تقديم وتحسين خدمات حراسة المنازل المطلوبة.",
        "التواصل معك بخصوص الحجوزات والتحديثات المهمة.",
        "معالجة المدفوعات وإدارة الحساب.",
        "تحسين تجربة المستخدم وتطوير خدمات جديدة.",
        "ضمان أمن وسلامة المنصة ومنع الاحتيال.",
      ]
    },
    {
      title: "مشاركة المعلومات",
      icon: UserCheck,
      color: "blue",
      content: [
        "مقدمو الخدمة: نشارك المعلومات الضرورية مع الحراس المعتمدين لتنفيذ الخدمة.",
        "بوابات الدفع: معلومات الدفع تُشارك فقط مع مزودي الدفع المعتمدين.",
        "الجهات القانونية: قد نكشف عن المعلومات إذا كان ذلك مطلوباً قانونياً.",
        "لن نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة للأغراض التسويقية.",
      ]
    },
    {
      title: "أمن البيانات",
      icon: Lock,
      color: "blue",
      content: [
        "نستخدم تقنيات التشفير المتقدمة لحماية بياناتك.",
        "جميع المعلومات الحساسة يتم تخزينها بشكل آمن على خوادم محمية.",
        "نتبع أفضل الممارسات الأمنية لمنع الوصول غير المصرح به.",
        "موظفونا ومقدمو خدماتنا ملزمون بالحفاظ على سرية معلوماتك.",
      ]
    },
    {
      title: "حقوقك",
      icon: FileText,
      color: "blue",
      content: [
        "الوصول: يمكنك الوصول إلى معلوماتك الشخصية وتحديثها في أي وقت.",
        "الحذف: يمكنك طلب حذف حسابك وجميع بياناتك المرتبطة به.",
        "التصحيح: يمكنك تصحيح أي معلومات غير دقيقة في حسابك.",
        "الاعتراض: يمكنك الاعتراض على معالجة بياناتك في حالات معينة.",
        "للمزيد من المعلومات حول حقوقك، يرجى التواصل معنا.",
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
          <h1 className="text-3xl font-bold">سياسة الخصوصية</h1>
          <p className="text-blue-100 mt-2">كيف نحمي بياناتك ونستخدمها</p>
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
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl shadow-md p-6">
          <Shield className="w-12 h-12 mx-auto mb-3 opacity-90" />
          <h3 className="text-xl font-bold mb-4 text-center">لديك استفسار؟</h3>
          <p className="text-blue-100 mb-6 text-center">
            إذا كان لديك أي سؤال حول سياسة الخصوصية، تواصل معنا
          </p>
          
          {/* Contact Info */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div className="text-right flex-1">
                <p className="text-xs text-blue-100 mb-1">الموقع الإلكتروني</p>
                <a 
                  href="https://athathsouf.shop" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-medium text-white hover:text-blue-100 transition-colors"
                >
                  athathsouf.shop
                </a>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div className="text-right flex-1">
                <p className="text-xs text-blue-100 mb-1">رقم الهاتف</p>
                <a 
                  href="tel:+966500000000"
                  className="font-medium text-white hover:text-blue-100 transition-colors direction-ltr block"
                >
                  +966 50 000 0000
                </a>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div className="text-right flex-1">
                <p className="text-xs text-blue-100 mb-1">البريد الإلكتروني</p>
                <a 
                  href="mailto:info@athathsouf.shop"
                  className="font-medium text-white hover:text-blue-100 transition-colors"
                >
                  info@athathsouf.shop
                </a>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => navigate("/support")}
            className="w-full bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors"
          >
            المساعدة والدعم
          </button>
        </div>
      </div>
    </div>
  );
}