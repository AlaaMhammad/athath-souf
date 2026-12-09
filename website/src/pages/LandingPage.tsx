import { Link } from "react-router";
import { 
  Shield, 
  Clock, 
  CheckCircle, 
  Star, 
  Users,
  Phone,
  Mail,
  MapPin,
  Download,
  Menu,
  X,
  ChevronLeft,
  Home,
  Building2,
  CalendarClock,
  Sparkles
} from "lucide-react";
import { useState } from "react";

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: Shield,
      title: "حراسة احترافية",
      description: "فريق من الحراس المدربين والمؤهلين بأعلى المعايير الأمنية"
    },
    {
      icon: Clock,
      title: "خدمة 24/7",
      description: "متوفرون على مدار الساعة لتلبية احتياجاتكم الأمنية في أي وقت"
    },
    {
      icon: CheckCircle,
      title: "سهولة الحجز",
      description: "احجز خدمة الحراسة بكل سهولة من خلال التطبيق في دقائق معدودة"
    },
    {
      icon: Users,
      title: "ثقة العملاء",
      description: "أكثر من 5000 عميل راضٍ عن خدماتنا في جميع أنحاء المملكة"
    }
  ];

  const services = [
    {
      icon: Home,
      title: "حراسة منزلية",
      description: "حماية من��لك أثناء سفرك أو غيابك",
      price: "50 ريال/ساعة"
    },
    {
      icon: Building2,
      title: "حراسة مكاتب",
      description: "تأمين شامل لمكاتبك التجارية",
      price: "70 ريال/ساعة"
    },
    {
      icon: Sparkles,
      title: "حراسة فعاليات",
      description: "حماية فعالياتك ومناسباتك الخاصة",
      price: "100 ريال/ساعة"
    },
    {
      icon: CalendarClock,
      title: "حراسة مؤقتة",
      description: "خدمات حراسة مرنة حسب احتياجك",
      price: "60 ريال/ساعة"
    }
  ];

  const testimonials = [
    {
      name: "أحمد العتيبي",
      role: "رجل أعمال",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      rating: 5,
      text: "خدمة ممتازة! استخدمت التطبيق لحراسة منزلي أثناء سفري وكانت التجربة رائعة. الحراس محترفون والتطبيق سهل الاستخدام."
    },
    {
      name: "فاطمة السالم",
      role: "صاحبة محل تجاري",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      rating: 5,
      text: "أفضل تطبيق لخدمات الحراسة! استخدمته لتأمين محلي التجاري والخدمة احترافية جداً. أنصح به بشدة."
    },
    {
      name: "خالد المطيري",
      role: "منظم فعاليات",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      rating: 5,
      text: "حجزت خدمة حراسة لفعالية كبيرة وكان الفريق على أعلى مستوى من الاحترافية. التطبيق سهل والأسعار منافسة."
    },
    {
      name: "نورة الدوسري",
      role: "مالكة فيلا",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      rating: 5,
      text: "خدمة ممتازة وسريعة! التطبيق سهل الاستخدام والحراس جداً محترفين ومؤدبين. راحة بال كاملة."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-l from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                athath souf
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                المميزات
              </a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                الخدمات
              </a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                آراء العملاء
              </a>
              <Link to="/blog" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                المدونة
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                تواصل معنا
              </Link>
              <Link 
                to="/app/login" 
                className="bg-gradient-to-l from-blue-600 to-indigo-700 text-white px-6 py-2.5 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                تسجيل الدخول
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <div className="flex flex-col gap-4">
                <a 
                  href="#features" 
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  المميزات
                </a>
                <a 
                  href="#services" 
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  الخدمات
                </a>
                <a 
                  href="#testimonials" 
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  آراء العملاء
                </a>
                <Link 
                  to="/blog" 
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  المدونة
                </Link>
                <Link 
                  to="/contact" 
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  تواصل معنا
                </Link>
                <Link 
                  to="/app/login" 
                  className="bg-gradient-to-l from-blue-600 to-indigo-700 text-white px-6 py-2.5 rounded-xl font-medium text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  تسجيل الدخول
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-right">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                راحة بالك أثناء سفرك
                <span className="block mt-2 bg-gradient-to-l from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                  مع athath souf
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                احجز حراس محترفين لحماية منزلك، مكتبك، أو فعاليتك بكل سهولة وأمان. خدمة متوفرة على مدار الساعة في جميع أنحاء المملكة.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-end">
                <Link
                  to="/app/register"
                  className="bg-gradient-to-l from-blue-600 to-indigo-700 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:-translate-y-1"
                >
                  ابدأ الآن مجاناً
                </Link>
                <a
                  href="#download"
                  className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all"
                >
                  حمل التطبيق
                </a>
              </div>
              
              {/* Stats */}
              <div className="mt-12 grid grid-cols-3 gap-4">
                <div className="text-center lg:text-right">
                  <div className="text-3xl font-bold text-blue-600">5000+</div>
                  <div className="text-sm text-gray-600">عميل راضٍ</div>
                </div>
                <div className="text-center lg:text-right">
                  <div className="text-3xl font-bold text-blue-600">15000+</div>
                  <div className="text-sm text-gray-600">حجز ناجح</div>
                </div>
                <div className="text-center lg:text-right">
                  <div className="text-3xl font-bold text-blue-600">4.9</div>
                  <div className="text-sm text-gray-600">تقييم العملاء</div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1764173038831-3ef384e6321e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGd1YXJkJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2OTQwMzI0Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="حراس محترفين"
                  className="rounded-3xl shadow-2xl"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-400 rounded-full opacity-20 blur-3xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-indigo-400 rounded-full opacity-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              لماذا تختار athath souf؟
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نوفر لك أفضل خدمات الحراسة بأعلى معايير الأمان والاحترافية
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 hover:shadow-xl transition-all transform hover:-translate-y-2"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              خدماتنا المتميزة
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              اختر الخدمة المناسبة لاحتياجاتك الأمنية
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 hover:shadow-xl transition-all border-2 border-gray-100 hover:border-blue-200"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-blue-600 font-bold">{service.price}</span>
                    <Link
                      to="/app/login"
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
                    >
                      احجز الآن
                      <ChevronLeft className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              ماذا يقول عملاؤنا؟
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              آراء حقيقية من عملائنا الكرام
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-blue-200"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed text-sm">
                  {testimonial.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section id="download" className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-right">
              <h2 className="text-4xl font-bold mb-6">
                حمل التطبيق الآن
              </h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                متوفر على أجهزة iOS و Android. ابدأ بحجز خدمات الحراسة بكل سهولة من هاتفك الذكي.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-end">
                <a
                  href="#"
                  className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all flex items-center justify-center gap-3"
                >
                  <Download className="w-5 h-5" />
                  حمل من App Store
                </a>
                <a
                  href="#"
                  className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-3"
                >
                  <Download className="w-5 h-5" />
                  حمل من Google Play
                </a>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1629697776809-f37ceac39e77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBtb2NrdXB8ZW58MXx8fHwxNzY5MzQyNTI1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="تطبيق athath souf"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            جاهز لحماية ممتلكاتك؟
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            انضم إلى آلاف العملاء الراضين عن خدماتنا
          </p>
          <Link
            to="/app/register"
            className="inline-block bg-gradient-to-l from-blue-600 to-indigo-700 text-white px-10 py-5 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:-translate-y-1"
          >
            ابدأ الآن - إنشاء حساب مجاني
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">athath souf</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                منصة رائدة في خدمات الحراسة الأمنية في المملكة العربية السعودية
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-4">روابط سريعة</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#features" className="text-gray-400 hover:text-white transition-colors">
                    المميزات
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-gray-400 hover:text-white transition-colors">
                    الخدمات
                  </a>
                </li>
                <li>
                  <Link to="/blog" className="text-gray-400 hover:text-white transition-colors">
                    المدونة
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                    تواصل معنا
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-bold text-lg mb-4">قانوني</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/app/terms" className="text-gray-400 hover:text-white transition-colors">
                    الشروط والأحكام
                  </Link>
                </li>
                <li>
                  <Link to="/app/privacy" className="text-gray-400 hover:text-white transition-colors">
                    سياسة الخصوصية
                  </Link>
                </li>
                <li>
                  <Link to="/app/support" className="text-gray-400 hover:text-white transition-colors">
                    المساعدة والدعم
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-lg mb-4">تواصل معنا</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-5 h-5 text-blue-400" />
                  <span dir="ltr">+966 50 123 4567</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Mail className="w-5 h-5 text-blue-400" />
                  info@athathsouf.shop
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <MapPin className="w-5 h-5 text-blue-400 mt-1" />
                  <span>الرياض، المملكة العربية السعودية</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 athath souf. جميع الحقوق محفوظة | تطوير بواسطة{" "}
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}