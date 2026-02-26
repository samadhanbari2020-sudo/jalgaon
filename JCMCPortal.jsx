import React, { useState } from 'react';
import { 
  Building2, Users, FileText, AlertTriangle, 
  BarChart3, Settings, ShieldAlert, Phone, 
  MapPin, CheckCircle2, Clock, Upload, 
  Menu, X, Search, Bell, LogIn, ChevronRight,
  Activity, Droplets, Trash2, Home,
  Video, PlayCircle, FileSignature, Briefcase, 
  Award, UserCheck, ListChecks, Landmark, FileDown,
  Sparkles, MessageSquare, Bot, LineChart, FileCode2,
  Loader2, CreditCard, Map, ThumbsUp, Star, ArrowRight,
  Scale, Layers, Navigation, School, TreePine,
  Megaphone, Calendar, MousePointerClick, TrendingUp,
  Fingerprint, Newspaper, Layout, PieChart, ShieldCheck
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState('mr'); 

  const tabStyle = (tabName) => `whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors ${activeTab === tabName ? 'text-blue-900 border-b-2 border-blue-900 bg-blue-50' : 'text-gray-600 hover:text-blue-700 hover:bg-gray-50'}`;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      <div className="bg-gray-100 border-b border-gray-200 py-1 px-4 text-xs font-medium text-gray-600 flex justify-between items-center">
         <div className="flex space-x-4">
            <span>भारत सरकार | महाराष्ट्र शासन</span>
            <span className="hidden sm:inline">Government of Maharashtra</span>
         </div>
         <div className="flex space-x-4 items-center">
            <button onClick={() => setLang(lang === 'mr' ? 'en' : 'mr')} className="hover:text-blue-800 font-bold">
                {lang === 'mr' ? 'English' : 'मराठी'}
            </button>
            <span className="cursor-pointer">A+</span>
            <span className="cursor-pointer">A-</span>
            <span className="flex items-center"><Phone className="w-3 h-3 mr-1"/> 1800-233-XXXX</span>
         </div>
      </div>

      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="w-16 h-16 mr-4 flex-shrink-0">
                 <div className="w-full h-full rounded-full bg-blue-900 flex items-center justify-center text-white border-4 border-orange-500 shadow-sm">
                    <Building2 className="w-8 h-8" />
                 </div>
              </div>
              <div className="flex flex-col">
                <h1 className="text-2xl sm:text-3xl font-black text-blue-900 leading-none tracking-tight">जळगाव शहर महानगरपालिका</h1>
                <h2 className="text-sm sm:text-base font-bold text-gray-600 uppercase tracking-wide">Jalgaon City Municipal Corporation</h2>
                <p className="text-xs text-orange-600 font-bold mt-1">स्मार्ट सिटी मिशन अंतर्गत (Smart City Mission)</p>
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-6">
              <div className="text-right hidden xl:block">
                  <p className="text-xs text-gray-500 font-bold">नागरिक सहायता</p>
                  <p className="text-lg font-black text-blue-900">helpdesk@jcmc.gov.in</p>
              </div>
              <button className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-2.5 rounded-md font-bold text-sm shadow-md transition-all flex items-center">
                <LogIn className="w-4 h-4 mr-2" /> लॉगिन (Login)
              </button>
            </div>

            <div className="lg:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-blue-900">
                {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 bg-white hidden lg:block shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <nav className="flex space-x-1 overflow-x-auto">
                    <button onClick={() => setActiveTab('home')} className={tabStyle('home')}>मुख्यपृष्ठ <span className="text-[10px] ml-1 opacity-60 uppercase">(Home)</span></button>
                    <button onClick={() => setActiveTab('services')} className={tabStyle('services')}>ऑनलाइन सेवा <span className="text-[10px] ml-1 opacity-60 uppercase">(Services)</span></button>
                    <button onClick={() => setActiveTab('grievance')} className={tabStyle('grievance')}>तक्रार निवारण <span className="text-[10px] ml-1 opacity-60 uppercase">(Grievance)</span></button>
                    <button onClick={() => setActiveTab('schemes')} className={tabStyle('schemes')}>शासकीय योजना <span className="text-[10px] ml-1 opacity-60 uppercase">(Schemes)</span></button>
                    <button onClick={() => setActiveTab('rti')} className={tabStyle('rti')}>माहिती अधिकार <span className="text-[10px] ml-1 opacity-60 uppercase">(RTI)</span></button>
                    <button onClick={() => setActiveTab('sabha')} className={tabStyle('sabha')}>डिजिटल सभा <span className="text-[10px] ml-1 opacity-60 uppercase">(Sabha)</span></button>
                    <button onClick={() => setActiveTab('employees')} className={tabStyle('employees')}>कर्मचारी कार्यप्रणाली <span className="text-[10px] ml-1 opacity-60 uppercase">(Staff)</span></button>
                    <button onClick={() => setActiveTab('dashboard')} className={tabStyle('dashboard')}>कमांड डॅशबोर्ड <span className="text-[10px] ml-1 opacity-60 uppercase">(Dashboard)</span></button>
                </nav>
            </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
            <nav className="flex flex-col p-4 space-y-1">
              {[['home','मुख्यपृष्ठ'],['services','ऑनलाइन सेवा'],['grievance','तक्रार निवारण'],['schemes','शासकीय योजना'],['rti','माहिती अधिकार'],['sabha','डिजिटल सभा'],['employees','कर्मचारी'],['dashboard','कमांड डॅशबोर्ड']].map(([id, label]) => (
                <button key={id} onClick={() => { setActiveTab(id); setIsMobileMenuOpen(false); }}
                  className={`text-left px-4 py-3 rounded-lg font-bold text-sm ${activeTab === id ? 'bg-blue-50 text-blue-900' : 'text-gray-700 hover:bg-gray-50'}`}>
                  {label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {activeTab === 'home' && <HomeTab setActiveTab={setActiveTab} />}
        {activeTab === 'services' && <ServicesTab />}
        {activeTab === 'grievance' && <GrievanceTab />}
        {activeTab === 'schemes' && <SchemesTab />}
        {activeTab === 'rti' && <RtiTab />}
        {activeTab === 'sabha' && <SabhaTab />}
        {activeTab === 'employees' && <EmployeeTab />}
        {activeTab === 'dashboard' && <DashboardTab />}
      </main>

      <footer className="bg-blue-950 text-white pt-12 pb-6 border-t-8 border-orange-500 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                    <h4 className="text-lg font-bold mb-4 border-b border-blue-800 pb-2 flex items-center"><Building2 className="w-5 h-5 mr-2 text-orange-400"/> संपर्क (Contact)</h4>
                    <p className="text-sm text-blue-200 mb-2 leading-relaxed">जळगाव शहर महानगरपालिका,<br/>नेहरू चौक, जळगाव - ४२५००१</p>
                    <p className="text-sm text-blue-200 mb-1"><Phone className="w-4 h-4 inline mr-1"/> 0257-2222222</p>
                    <p className="text-sm text-blue-200"><MessageSquare className="w-4 h-4 inline mr-1"/> info@jcmc.gov.in</p>
                </div>
                <div>
                    <h4 className="text-lg font-bold mb-4 border-b border-blue-800 pb-2">महत्वाच्या लिंक्स</h4>
                    <ul className="text-sm text-blue-200 space-y-2">
                        <li><button onClick={() => setActiveTab('rti')} className="hover:text-orange-400 transition-colors">RTI माहिती अधिकार</button></li>
                        <li><button onClick={() => setActiveTab('dashboard')} className="hover:text-orange-400 transition-colors">कमांड डॅशबोर्ड</button></li>
                        <li><button onClick={() => setActiveTab('employees')} className="hover:text-orange-400 transition-colors">कर्मचारी लॉगिन</button></li>
                        <li><button className="hover:text-orange-400 transition-colors">वापराच्या अटी (Terms & Conditions)</button></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-bold mb-4 border-b border-blue-800 pb-2">जलद सेवा</h4>
                    <ul className="text-sm text-blue-200 space-y-2">
                        <li><button onClick={() => setActiveTab('services')} className="hover:text-orange-400 transition-colors">जन्म / मृत्यू दाखला</button></li>
                        <li><button onClick={() => setActiveTab('services')} className="hover:text-orange-400 transition-colors">मालमत्ता कर भरणा</button></li>
                        <li><button onClick={() => setActiveTab('grievance')} className="hover:text-orange-400 transition-colors">पाणी / कचरा तक्रार</button></li>
                        <li><button onClick={() => setActiveTab('sabha')} className="hover:text-orange-400 transition-colors">लाईव्ह सभा पहा</button></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-bold mb-4 border-b border-blue-800 pb-2">अॅप डाउनलोड करा</h4>
                    <div className="space-y-3">
                        <button className="w-full bg-blue-900 border border-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center transition-colors">Google Play Store</button>
                        <button className="w-full bg-blue-900 border border-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center transition-colors">Apple App Store</button>
                    </div>
                </div>
            </div>
            <div className="border-t border-blue-900 pt-6 text-center text-xs text-blue-400">
                <p>© २०२६ जळगाव शहर महानगरपालिका. सर्व हक्क सुरक्षित. | Developed as a Concept for JCMC</p>
            </div>
        </div>
      </footer>
    </div>
  );
}

// HOME TAB
function HomeTab({ setActiveTab }) {
  return (
    <div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <span className="bg-blue-700 text-blue-100 py-1 px-3 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block border border-blue-500">Official Citizen Portal</span>
                    <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">डिजिटल जळगाव,<br/><span className="text-orange-400">प्रगत आणि पारदर्शक.</span></h2>
                    <p className="text-lg text-blue-100 mb-8 leading-relaxed">नागरिक सेवा, प्रशासन आणि विकासासाठी एकात्मिक डिजिटल प्लॅटफॉर्म. आता घरबसल्या मनपाच्या सर्व सेवांचा लाभ घ्या.</p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={() => setActiveTab('services')} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-md font-bold shadow-lg transition-colors flex items-center justify-center">
                            <MousePointerClick className="w-5 h-5 mr-2" /> नागरिक सेवा (Services)
                        </button>
                        <button onClick={() => setActiveTab('grievance')} className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-3.5 rounded-md font-bold shadow-lg transition-colors flex items-center justify-center">
                            <AlertTriangle className="w-5 h-5 mr-2 text-red-600" /> तक्रार नोंदवा (Complaint)
                        </button>
                    </div>
                </div>
                <div className="hidden lg:block">
                    <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-xl shadow-2xl">
                         <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                            <h3 className="font-bold text-lg">थेट स्थिती (Live Status)</h3>
                            <div className="flex items-center space-x-2">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                <span className="text-xs font-mono text-green-300">System Online</span>
                            </div>
                         </div>
                         <div className="grid grid-cols-2 gap-4 text-center">
                             <div className="bg-blue-900/50 p-4 rounded-lg"><h4 className="text-2xl font-bold text-white">१२,४५०</h4><p className="text-xs text-blue-200">आजचे अर्ज</p></div>
                             <div className="bg-blue-900/50 p-4 rounded-lg"><h4 className="text-2xl font-bold text-green-400">९८%</h4><p className="text-xs text-blue-200">तक्रार निवारण</p></div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="bg-blue-50 border-b border-blue-100">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center overflow-hidden">
            <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded mr-3 shrink-0 uppercase">महत्वाची सूचना</span>
            <div className="overflow-hidden whitespace-nowrap">
              <span className="inline-block animate-pulse text-sm text-blue-900 font-medium">🔴 मालमत्ता कर भरण्याची अंतिम मुदत ३१ मार्च २०२६ आहे. त्वरित भरा आणि ५% सवलत मिळवा. &nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp; 🔴 शहरात "स्वच्छ सर्वेक्षण २०२६" अंतर्गत विशेष मोहीम सुरु आहे.</span>
            </div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
         <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">जलद सेवा (Quick Access)</h2>
            <div className="w-16 h-1 bg-orange-500 mx-auto rounded"></div>
         </div>
         <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
             <QuickLinkCard icon={<FileText/>} title="जन्म/मृत्यू दाखला" onClick={() => setActiveTab('services')} />
             <QuickLinkCard icon={<Landmark/>} title="मालमत्ता कर" onClick={() => setActiveTab('services')} />
             <QuickLinkCard icon={<Droplets/>} title="पाणी बिल" onClick={() => setActiveTab('services')} />
             <QuickLinkCard icon={<AlertTriangle/>} title="तक्रार नोंदवा" onClick={() => setActiveTab('grievance')} color="red" />
             <QuickLinkCard icon={<Award/>} title="शासकीय योजना" onClick={() => setActiveTab('schemes')} />
             <QuickLinkCard icon={<Building2/>} title="बांधकाम परवाना" onClick={() => setActiveTab('services')} />
             <QuickLinkCard icon={<Search/>} title="स्टेटस ट्रॅकिंग" onClick={() => setActiveTab('services')} />
             <QuickLinkCard icon={<Video/>} title="लाईव्ह सभा" onClick={() => setActiveTab('sabha')} color="purple" />
             <QuickLinkCard icon={<ListChecks/>} title="कर्मचारी टास्क" onClick={() => setActiveTab('employees')} color="purple" />
             <QuickLinkCard icon={<BarChart3/>} title="कमांड डॅशबोर्ड" onClick={() => setActiveTab('dashboard')} color="blue" />
             <QuickLinkCard icon={<FileSignature/>} title="निविदा (Tenders)" onClick={() => setActiveTab('rti')} />
             <QuickLinkCard icon={<Scale/>} title="RTI माहिती" onClick={() => setActiveTab('rti')} />
         </div>
      </div>

      <div className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-12">
                <h2 className="text-3xl font-black text-blue-900 mb-2">सूचना आणि अद्यतने</h2>
                <div className="w-24 h-1 bg-blue-900 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-blue-600 flex items-start">
                        <div className="bg-white p-3 rounded-lg shadow-sm mr-4 shrink-0"><Building2 className="w-10 h-10 text-blue-800" /></div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">जळगाव मनपा बद्दल</h3>
                            <p className="text-sm text-gray-600 mb-3">आम्ही जळगाव शहराच्या सर्वांगीण विकासासाठी आणि पारदर्शक, कार्यक्षम सेवेसाठी कटिबद्ध आहोत.</p>
                            <button className="text-sm font-bold text-orange-600 flex items-center hover:underline">अधिक वाचा <ChevronRight className="w-4 h-4 ml-1" /></button>
                        </div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-green-600 flex items-start">
                        <div className="bg-white p-3 rounded-lg shadow-sm mr-4 shrink-0"><TreePine className="w-10 h-10 text-green-700" /></div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">मेहरुण तलाव सुशोभीकरण</h3>
                            <p className="text-sm text-gray-600 mb-3">शहरातील ऐतिहासिक मेहरुण तलावाचे पुनरुज्जीवन प्रकल्प सुरु आहे. नवीन जॉगिंग ट्रॅक आणि बोटिंग क्लब.</p>
                            <button className="text-sm font-bold text-orange-600 flex items-center hover:underline">अधिक वाचा <ChevronRight className="w-4 h-4 ml-1" /></button>
                        </div>
                    </div>
                </div>
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col h-full">
                    <NewsTabs />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

function QuickLinkCard({ icon, title, color="blue", onClick }) {
    const colors = { blue: 'text-blue-600', red: 'text-red-600', purple: 'text-purple-600' }
    return (
        <div onClick={onClick} className={`flex flex-col items-center justify-center p-6 rounded-lg border bg-white border-gray-200 hover:shadow-md cursor-pointer transition-all ${colors[color]}`}>
            <div className="mb-3">{React.cloneElement(icon, { className: "w-8 h-8" })}</div>
            <span className="text-xs font-bold text-gray-700 text-center">{title}</span>
        </div>
    )
}

function NewsTabs() {
    const [activeTab, setActiveTab] = useState('new'); 
    const newsData = {
        new: ["सागर पार्क सुशोभीकरण प्रकल्पाचे उद्घाटन संपन्न", "वर्ष २०२६-२७ मधील मालमत्ता कर भरण्यास सुरुवात", "पावसाळा पूर्व नालेसफाई कामांचे वेळापत्रक जाहीर"],
        media: ["जळगाव मनपाचे 'स्वच्छ सर्वेक्षण' मध्ये यश - लोकमत", "स्मार्ट सिटी प्रकल्प: आयुक्तांची पत्रकार परिषद"],
        highlight: ["गणपती विसर्जन मिरवणूक मार्ग बदल - पोलीस सूचना", "मतदार यादी पुनरीक्षण कार्यक्रम जाहीर"],
        popular: ["घरपट्टी ऑनलाईन कशी भरावी?", "जन्म दाखला मिळवण्याची प्रक्रिया"]
    };

    const tabBtnClass = (id, label, colorClass) => (
        <button onClick={() => setActiveTab(id)} className={`flex-1 py-3 text-sm font-bold text-center transition-colors ${activeTab === id ? `${colorClass} text-white` : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {label}
        </button>
    );

    return (
        <>
            <div className="flex border-b border-gray-200">
                {tabBtnClass('new', 'नवीन', 'bg-yellow-500')}
                {tabBtnClass('media', 'प्रसारमाध्यम', 'bg-blue-700')}
                {tabBtnClass('highlight', 'ठळक', 'bg-yellow-600')}
                {tabBtnClass('popular', 'लोकप्रिय', 'bg-yellow-500')}
            </div>
            <div className="p-6 flex-grow flex flex-col">
                <ul className="space-y-4 mb-4 flex-grow">
                    {newsData[activeTab].map((item, idx) => (
                        <li key={idx} className="border-b border-gray-100 pb-3 last:border-0 hover:bg-gray-50 p-2 rounded cursor-pointer">
                            <p className="text-sm font-medium text-gray-800">{item}</p>
                        </li>
                    ))}
                </ul>
                <button className="text-sm font-bold text-orange-600 flex items-center justify-end hover:underline">अधिक जाणून घ्या <ArrowRight className="w-4 h-4 ml-1" /></button>
            </div>
        </>
    );
}

// SERVICES TAB
function ServicesTab() {
  const [trackId, setTrackId] = useState('');
  const [trackStatus, setTrackStatus] = useState(null);

  const handleTrack = () => {
    if(!trackId) return;
    if (trackId.startsWith('APP-')) {
      setTrackStatus({ type: 'Application', status: 'कागदपत्रे तपासणी सुरु (Under Review)', department: 'आरोग्य विभाग', date: '२५ फेब्रुवारी २०२६', sla: '४ दिवस बाकी' });
    } else if (trackId.startsWith('CMP-')) {
      setTrackStatus({ type: 'Complaint', status: 'निराकरण झाले (Resolved)', department: 'पाणीपुरवठा विभाग', date: '२४ फेब्रुवारी २०२६', sla: 'SLA अंतर्गत सोडवली' });
    } else {
      alert("कृपया वैध ID टाका (उदा. APP-1234 किंवा CMP-9876)");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-gradient-to-r from-blue-900 to-slate-900 rounded-2xl p-8 mb-10 text-white shadow-lg relative overflow-hidden">
        <div className="absolute -right-10 -top-10 opacity-10"><Search className="w-64 h-64" /></div>
        <div className="relative z-10 max-w-3xl">
            <h2 className="text-2xl font-bold mb-2 flex items-center"><MapPin className="w-6 h-6 mr-3 text-orange-400" /> युनिव्हर्सल ट्रॅकिंग (स्थिती तपासा)</h2>
            <p className="text-blue-200 mb-6 text-sm">तुमचा अर्ज क्रमांक (APP-...) किंवा तक्रार क्रमांक (CMP-...) टाकून सद्यस्थिती त्वरित पहा.</p>
            <div className="flex flex-col sm:flex-row gap-3">
                <input type="text" value={trackId} onChange={(e) => setTrackId(e.target.value)}
                    placeholder="उदा. APP-2026-123 किंवा CMP-2026-894" 
                    className="flex-grow px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 font-mono text-sm shadow-inner" />
                <button onClick={handleTrack} className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-bold transition-colors shadow-md whitespace-nowrap text-sm flex items-center justify-center">
                    <Search className="w-4 h-4 mr-2" /> स्थिती शोधा
                </button>
            </div>
            {trackStatus && (
                <div className="mt-6 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between">
                    <div className="flex items-center mb-3 md:mb-0">
                        {trackStatus.type === 'Complaint' ? <AlertTriangle className="w-10 h-10 text-green-400 mr-3" /> : <FileText className="w-10 h-10 text-blue-400 mr-3" />}
                        <div>
                            <p className="text-xs text-gray-300 uppercase tracking-wider font-bold mb-1">{trackStatus.type === 'Complaint' ? 'तक्रार स्थिती' : 'अर्जाची स्थिती'}</p>
                            <p className="text-xl font-bold text-white">{trackStatus.status}</p>
                        </div>
                    </div>
                    <div className="text-left md:text-right w-full md:w-auto border-t md:border-t-0 border-white/10 pt-3 md:pt-0">
                        <p className="text-sm text-gray-300 mb-1">संबंधित विभाग: <span className="font-bold text-white">{trackStatus.department}</span></p>
                        <p className="text-sm text-gray-300 mb-2">शेवटचे अपडेट: <span className="font-bold text-white">{trackStatus.date}</span></p>
                        <p className="text-xs inline-block bg-white/20 px-2 py-1 rounded-md text-orange-300 font-bold">{trackStatus.sla}</p>
                    </div>
                </div>
            )}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gray-50 px-6 py-5 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">नागरिक सेवा (Citizen Services)</h2>
            <p className="text-gray-500 text-sm mt-1">सर्व सेवांसाठी Form + Document Upload + Online Payment ची सुविधा.</p>
        </div>
        <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <h3 className="text-base font-bold text-gray-800 flex items-center border-b pb-2"><Award className="w-5 h-5 mr-2 text-blue-600" /> प्रमाणपत्रे (Certificates)</h3>
                    <ul className="space-y-3">
                        <ServiceListItem title="जन्म प्रमाणपत्र (Birth Certificate)" badges={['Form', 'Upload', 'Auto Verify']} btnText="Apply" />
                        <ServiceListItem title="मृत्यू प्रमाणपत्र (Death Certificate)" badges={['Form', 'Upload']} btnText="Apply" />
                        <ServiceListItem title="विवाह नोंदणी (Marriage Registration)" badges={['Form', 'Upload', 'Payment']} btnText="Apply" />
                    </ul>
                </div>
                <div className="space-y-4">
                    <h3 className="text-base font-bold text-gray-800 flex items-center border-b pb-2"><Briefcase className="w-5 h-5 mr-2 text-blue-600" /> परवाने (Licenses)</h3>
                    <ul className="space-y-3">
                        <ServiceListItem title="श्वान परवाना (Dog License)" badges={['Form', 'Payment']} btnText="Apply" />
                        <ServiceListItem title="विक्रेता परवाना (Vendor License)" badges={['Form', 'Upload', 'Payment']} btnText="Apply" />
                        <ServiceListItem title="फेरीवाला परवाना (Hawker License)" badges={['Form', 'Upload']} btnText="Apply" />
                    </ul>
                </div>
                <div className="space-y-4">
                    <h3 className="text-base font-bold text-gray-800 flex items-center border-b pb-2"><Landmark className="w-5 h-5 mr-2 text-green-600" /> कर आणि बिले (Utility & Tax)</h3>
                    <ul className="space-y-3">
                        <ServiceListItem title="मालमत्ता कर (Property Tax)" badges={['Search', 'Online Payment']} btnText="Pay Now" color="green" />
                        <ServiceListItem title="पाणी बिल (Water Bill)" badges={['Search', 'Online Payment']} btnText="Pay Now" color="green" />
                        <ServiceListItem title="नवीन नळ कनेक्शन (Water Connection)" badges={['Form', 'Upload']} btnText="Apply" />
                    </ul>
                </div>
                <div className="space-y-4">
                    <h3 className="text-base font-bold text-gray-800 flex items-center border-b pb-2"><Building2 className="w-5 h-5 mr-2 text-orange-600" /> परवानग्या (Permits)</h3>
                    <ul className="space-y-3">
                        <ServiceListItem title="बांधकाम परवानगी (Building Permit)" badges={['Form', 'Upload', 'Tracking']} btnText="Apply" />
                        <ServiceListItem title="होर्डिंग परवानगी (Hoarding Permit)" badges={['Form', 'Upload', 'Payment']} btnText="Apply" />
                        <ServiceListItem title="इव्हेंट परवानगी (Event Permit)" badges={['Form', 'NOC Upload']} btnText="Apply" />
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

function ServiceListItem({ title, badges, btnText, color="blue" }) {
    const btnColors = { blue: 'bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white', green: 'bg-green-50 text-green-700 hover:bg-green-600 hover:text-white' };
    return (
        <li className="flex flex-col sm:flex-row justify-between sm:items-center p-3 hover:bg-gray-50 rounded-lg border border-gray-100 shadow-sm transition-all gap-3">
            <div>
                <span className="font-bold text-sm text-gray-800">{title}</span>
                <div className="flex flex-wrap gap-2 mt-2">
                    {badges.map((badge, idx) => {
                        let Icon = FileText;
                        if(badge.includes('Upload') || badge.includes('NOC')) Icon = Upload;
                        if(badge.includes('Verify')) Icon = CheckCircle2;
                        if(badge.includes('Payment') || badge.includes('Receipt')) Icon = CreditCard;
                        if(badge.includes('Search')) Icon = Search;
                        return (
                            <span key={idx} className="flex items-center text-[10px] font-bold uppercase tracking-wider bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                                <Icon className="w-3 h-3 mr-1" /> {badge}
                            </span>
                        )
                    })}
                </div>
            </div>
            <button className={`shrink-0 text-xs px-4 py-2 rounded-md font-bold transition-colors border border-transparent ${btnColors[color]}`}>{btnText}</button>
        </li>
    )
}

// GRIEVANCE TAB
function GrievanceTab() {
  const [step, setStep] = useState(1);
  const [complaintText, setComplaintText] = useState('');
  const [aiCategory, setAiCategory] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeComplaint = () => {
      if(!complaintText) return;
      setIsAnalyzing(true);
      setTimeout(() => {
          let cat = "इतर";
          if(complaintText.includes('पाणी') || complaintText.includes('water')) cat = "पाणीपुरवठा (Water Supply)";
          else if(complaintText.includes('कचरा') || complaintText.includes('स्वच्छता') || complaintText.includes('garbage')) cat = "घनकचरा व स्वच्छता (Sanitation)";
          else if(complaintText.includes('रस्ता') || complaintText.includes('खड्डे') || complaintText.includes('road')) cat = "रस्ते व खड्डे (Roads)";
          else if(complaintText.includes('लाईट') || complaintText.includes('streetlight')) cat = "स्ट्रीटलाईट (Streetlights)";
          setAiCategory(cat);
          setIsAnalyzing(false);
      }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex justify-center items-center"><AlertTriangle className="w-6 h-6 mr-2 text-red-500" /> स्मार्ट तक्रार निवारण (CMS)</h2>
          <p className="mt-2 text-sm text-gray-600 font-medium">AI-आधारित वर्गीकरण, GIS टॅगिंग आणि 100% रिझोल्यूशन ट्रॅकिंग</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-2/3 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 p-5 border-b border-gray-200 flex justify-between items-center">
                <h3 className="font-bold text-gray-800">नवीन तक्रार नोंदवा</h3>
                <div className="flex space-x-2">
                    {[1,2,3].map(n => (
                        <React.Fragment key={n}>
                            {n > 1 && <div className={`w-6 h-1 my-auto rounded-full ${step >= n ? 'bg-blue-600' : 'bg-gray-200'}`}></div>}
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${step >= n ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>{n}</span>
                        </React.Fragment>
                    ))}
                </div>
            </div>

            <div className="p-6">
                {step === 1 && (
                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">तुमची समस्या सविस्तर सांगा (Describe Issue)</label>
                            <textarea className="w-full border border-gray-300 rounded-lg p-3 h-24 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm" 
                                placeholder="उदा. गेल्या ४ दिवसांपासून आमच्या भागात पाणी आले नाहीये..."
                                value={complaintText} onChange={(e) => setComplaintText(e.target.value)}></textarea>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                            <div className="flex items-center text-purple-800">
                                <Bot className="w-6 h-6 mr-3 text-purple-600" />
                                <div>
                                    <p className="font-bold text-sm">AI Auto-Classification</p>
                                    <p className="text-[10px] opacity-80 mt-0.5">आर्टिफिशियल इंटेलिजन्स वापरून तक्रारीचा विभाग ओळखा.</p>
                                </div>
                            </div>
                            <button onClick={analyzeComplaint} disabled={isAnalyzing || !complaintText}
                                className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white px-4 py-2 rounded-md font-bold transition-colors flex items-center shrink-0 text-sm shadow-sm">
                                {isAnalyzing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />} AI Classify
                            </button>
                        </div>
                        {aiCategory && (
                            <div className="bg-green-50 border border-green-200 p-3 rounded-lg flex items-center">
                                <CheckCircle2 className="w-6 h-6 text-green-600 mr-3" />
                                <div>
                                    <p className="text-xs font-bold text-green-800">AI ने ओळखलेला विभाग:</p>
                                    <p className="font-bold text-base text-green-900">{aiCategory}</p>
                                </div>
                            </div>
                        )}
                        <div className="flex justify-end pt-3 border-t border-gray-100">
                            <button onClick={() => setStep(2)} disabled={!aiCategory} className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white px-6 py-2 rounded-md font-bold transition-colors text-sm">पुढे जा</button>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Photo / Video Upload</label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 cursor-pointer bg-gray-50/50">
                                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                <p className="text-gray-800 font-bold text-sm">पुरावा अपलोड करा</p>
                                <p className="text-xs text-gray-500 mt-1">कॅमेरा उघडा किंवा गॅलरीतून निवडा (Max 10MB)</p>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">GIS Tagging & Ward Auto-Detect</label>
                            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-center">
                                <div className="bg-blue-200 p-2.5 rounded-full mr-4"><Map className="w-5 h-5 text-blue-700" /></div>
                                <div>
                                    <p className="font-bold text-blue-900 text-sm mb-0.5">Current GPS Location</p>
                                    <p className="text-xs text-blue-700 mb-1.5">Lat: 21.0077° N, Long: 75.5626° E</p>
                                    <span className="text-[10px] bg-white px-2 py-0.5 rounded text-blue-800 font-bold border border-blue-200 uppercase">Auto Assigned: Ward 4</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between pt-3 border-t border-gray-100">
                            <button onClick={() => setStep(1)} className="text-gray-600 font-bold px-4 py-2 hover:bg-gray-100 rounded-md text-sm">मागे जा</button>
                            <button onClick={() => setStep(3)} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-bold shadow-sm text-sm">सबमिट करा</button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="text-center py-8">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle2 className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">तक्रार नोंदवली गेली!</h3>
                        <p className="text-sm text-gray-600 mb-6">ट्रॅकिंग क्रमांक: <strong className="block mt-1 text-lg text-blue-900 font-mono">CMP-2026-8942</strong></p>
                        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 max-w-sm mx-auto mb-6 text-left">
                            <div className="flex items-center mb-2"><Clock className="w-4 h-4 text-orange-600 mr-2 animate-pulse" /><span className="font-bold text-sm text-orange-900">SLA Timer Started</span></div>
                            <p className="text-xs text-orange-800 mb-2 font-medium">या तक्रारीचे निवारण <strong className="text-red-600">४८ तासांच्या आत</strong> करणे बंधनकारक आहे.</p>
                            <div className="w-full bg-orange-200 rounded-full h-2"><div className="bg-orange-500 h-2 rounded-full" style={{width: '5%'}}></div></div>
                        </div>
                        <button onClick={() => {setStep(1); setComplaintText(''); setAiCategory(null);}} className="text-blue-600 font-bold text-sm hover:underline">नवीन तक्रार नोंदवा</button>
                    </div>
                )}
            </div>
        </div>

        <div className="lg:w-1/3 space-y-6">
            <div className="bg-slate-800 rounded-xl p-6 text-white shadow-sm">
                <h3 className="text-base font-bold mb-3 flex items-center border-b border-white/20 pb-2"><Search className="w-4 h-4 mr-2 text-orange-400" /> स्थिती तपासा</h3>
                <div className="space-y-3">
                    <input type="text" placeholder="CMP-..." className="w-full px-3 py-2 rounded text-gray-900 focus:outline-none text-sm font-mono" />
                    <button className="w-full bg-orange-500 hover:bg-orange-600 font-bold py-2 rounded transition-colors text-sm">स्थिती पहा</button>
                </div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-base font-bold text-gray-900 mb-2 flex items-center"><ThumbsUp className="w-4 h-4 mr-2 text-blue-600" /> Citizen Feedback</h3>
                <p className="text-xs text-gray-500 mb-3">मागील तक्रार <span className="font-mono font-bold">CMP-8100</span> सोडवली गेली आहे. अभिप्राय द्या.</p>
                <div className="flex space-x-1 mb-3">
                    {[1,2,3,4,5].map(star => (<Star key={star} className={`w-6 h-6 cursor-pointer ${star <= 4 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />))}
                </div>
                <textarea className="w-full border border-gray-300 rounded p-2 text-xs h-16 mb-2 focus:outline-none" placeholder="अनुभव लिहा..."></textarea>
                <button className="w-full bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 font-bold py-2 rounded text-sm transition-colors">Submit</button>
            </div>
        </div>
      </div>
    </div>
  );
}

// SCHEMES TAB
function SchemesTab() {
    const [isChecking, setIsChecking] = useState(false);
    const [aiResult, setAiResult] = useState(null);
    const runEligibilityCheck = () => {
        setIsChecking(true);
        setTimeout(() => {
            setAiResult({ schemes: ["ज्येष्ठ नागरिक पेन्शन", "दिव्यांग कल्याण निधी"], message: "तुम्ही वरील २ योजनांसाठी पात्र आहात. खालील यादीतून अर्ज करू शकता." });
            setIsChecking(false);
        }, 1500);
    };
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 flex justify-center items-center"><Award className="w-6 h-6 mr-2 text-orange-500" /> सरकार व मनपा योजना</h2>
            <p className="mt-2 text-sm text-gray-600">पात्रता तपासा, आवश्यक कागदपत्रे जोडा आणि थेट ऑनलाइन अर्ज करा.</p>
        </div>
        <div className="bg-purple-50 rounded-xl p-6 border border-purple-200 mb-8 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-5"><Bot className="w-32 h-32" /></div>
            <div className="relative z-10">
                <h3 className="text-base font-bold text-purple-900 flex items-center mb-4"><Sparkles className="w-4 h-4 mr-2" /> AI Eligibility Checker</h3>
                <div className="flex flex-wrap gap-4 items-end">
                    <div className="w-full sm:w-auto flex-grow"><label className="block text-xs font-bold text-purple-800 mb-1">वय</label><input type="number" defaultValue="65" className="w-full p-2 rounded-md border border-purple-300 text-sm focus:outline-none" /></div>
                    <div className="w-full sm:w-auto flex-grow"><label className="block text-xs font-bold text-purple-800 mb-1">लिंग</label><select className="w-full p-2 rounded-md border border-purple-300 text-sm focus:outline-none"><option>पुरुष</option><option>स्त्री</option><option>इतर</option></select></div>
                    <div className="w-full sm:w-auto flex-grow"><label className="block text-xs font-bold text-purple-800 mb-1">वार्षिक उत्पन्न (₹)</label><input type="number" defaultValue="45000" className="w-full p-2 rounded-md border border-purple-300 text-sm focus:outline-none" /></div>
                    <div className="w-full sm:w-auto flex-grow"><label className="block text-xs font-bold text-purple-800 mb-1">प्रवर्ग</label><select className="w-full p-2 rounded-md border border-purple-300 text-sm focus:outline-none"><option>SC/ST</option><option>OBC</option><option>Open</option></select></div>
                    <button onClick={runEligibilityCheck} disabled={isChecking} className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-md text-sm transition-colors flex items-center justify-center shadow-sm">
                        {isChecking ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Search className="w-4 h-4 mr-2" />} AI चेक करा
                    </button>
                </div>
                {aiResult && (
                    <div className="mt-4 p-4 bg-white rounded-lg border border-green-200 shadow-sm">
                        <p className="font-bold text-sm text-green-700 mb-2 flex items-center"><CheckCircle2 className="w-4 h-4 mr-1"/> {aiResult.message}</p>
                        <div className="flex gap-2">{aiResult.schemes.map((s, i) => <span key={i} className="bg-green-100 text-green-800 text-xs font-bold px-2.5 py-1 rounded-full border border-green-200">{s}</span>)}</div>
                    </div>
                )}
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SchemeCard title="रमाई आवास योजना" desc="आर्थिक दुर्बल घटकांसाठी घरकुल बांधणीसाठी अनुदान योजना." status="Open" docs={['आधार कार्ड', 'उत्पन्नाचा दाखला', 'जागेचा पुरावा', 'रेशन कार्ड']} />
            <SchemeCard title="ज्येष्ठ नागरिक पेन्शन" desc="श्रावणबाळ राज्य निवृत्तीवेतन योजनेंतर्गत दरमहा आर्थिक सहाय्य." status="Open" docs={['आधार कार्ड', 'वयाचा दाखला (६५ वर्षे+)', 'उत्पन्नाचा दाखला']} highlight={aiResult && aiResult.schemes.includes("ज्येष्ठ नागरिक पेन्शन")} />
            <SchemeCard title="दिव्यांग कल्याण निधी" desc="दिव्यांग व्यक्तींना स्वयंरोजगारासाठी किंवा साहित्यासाठी आर्थिक मदत." status="Open" docs={['आधार कार्ड', 'दिव्यांग प्रमाणपत्र (UDID)', 'बँक पासबुक']} highlight={aiResult && aiResult.schemes.includes("दिव्यांग कल्याण निधी")} />
            <SchemeCard title="पंतप्रधान स्वनिधी योजना" desc="पथविक्रेत्यांसाठी (Street Vendors) खेळते भांडवल कर्ज योजना." status="Open" docs={['आधार कार्ड', 'विक्रेता प्रमाणपत्र / LOR', 'बँक खाते']} />
            <SchemeCard title="महिला बचत गट अनुदान" desc="शहरी उपजीविका अभियानांतर्गत बचत गटांना फिरता निधी व कर्ज." status="Closing Soon" docs={['बचत गट नोंदणी प्रमाणपत्र', 'बँक पासबुक', 'पॅन कार्ड']} />
        </div>
      </div>
    );
}

function SchemeCard({ title, desc, status, docs, highlight }) {
    const isOpen = status === 'Open' || status === 'Closing Soon';
    return (
      <div className={`bg-white rounded-xl shadow-sm border ${highlight ? 'border-purple-400 ring-2 ring-purple-100' : 'border-gray-200'} flex flex-col transition-all`}>
          <div className="p-5 flex-grow">
              <div className="flex justify-between items-start mb-4">
                  <div className={`p-2.5 rounded-lg ${highlight ? 'bg-purple-100 text-purple-700' : 'bg-blue-50 text-blue-600'}`}><Landmark className="w-5 h-5" /></div>
                  <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{status}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-xs text-gray-600 mb-4">{desc}</p>
              <div className="bg-gray-50 p-3 rounded border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-500 mb-2 uppercase">आवश्यक कागदपत्रे (Checklist)</p>
                  <ul className="text-xs text-gray-700 space-y-1 font-medium">
                      {docs.map((doc, idx) => (<li key={idx} className="flex items-start"><CheckCircle2 className="w-3 h-3 text-green-500 mr-1 mt-0.5 shrink-0"/> {doc}</li>))}
                  </ul>
              </div>
          </div>
          <div className="bg-gray-50 p-4 border-t border-gray-100">
              <button disabled={!isOpen} className={`w-full py-2 rounded-md font-bold text-sm transition-colors ${isOpen ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>Apply Online</button>
          </div>
      </div>
    )
}

// RTI TAB
function RtiTab() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 flex justify-center items-center"><Scale className="w-6 h-6 mr-2 text-blue-800" /> माहितीचा अधिकार (RTI Access)</h2>
                <p className="mt-2 text-sm text-gray-600">पारदर्शकता आणि जबाबदारी: RTI अर्ज दाखल करा किंवा सार्वजनिक माहिती पहा.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-bold text-gray-800 border-b pb-3 mb-5">नवीन RTI अर्ज दाखल करा</h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-700 mb-1">कोणत्या विभागासाठी माहिती हवी आहे?</label>
                                <select className="w-full border border-gray-300 rounded p-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"><option>बांधकाम विभाग</option><option>आरोग्य विभाग</option><option>कर संकलन</option><option>पाणीपुरवठा</option></select>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-700 mb-1">माहितीचा प्रकार</label>
                                <select className="w-full border border-gray-300 rounded p-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"><option>खर्चाचा तपशील</option><option>निविदा (Tender) माहिती</option><option>इतर</option></select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">हव्या असलेल्या माहितीचे सविस्तर वर्णन</label>
                            <textarea className="w-full border border-gray-300 rounded p-2 h-24 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"></textarea>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-lg flex items-center justify-between border border-blue-100">
                            <div><p className="font-bold text-blue-900 text-sm">RTI शुल्क (Fee): ₹१०</p><p className="text-[10px] text-blue-700">Online Payment is mandatory.</p></div>
                            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-bold flex items-center shadow-sm transition-colors"><CreditCard className="w-4 h-4 mr-2" /> Pay & Submit</button>
                        </div>
                    </div>
                </div>
                <div className="space-y-6">
                    <div className="bg-slate-800 rounded-xl p-6 text-white shadow-sm">
                        <h3 className="text-base font-bold mb-3 flex items-center border-b border-white/20 pb-2"><Layers className="w-4 h-4 mr-2" /> सार्वजनिक खुलासे (Disclosure)</h3>
                        <p className="text-[10px] text-slate-300 mb-4 uppercase tracking-wider font-bold">कलम ४ (१)(ब) नुसार स्वतःहून जाहीर केलेली माहिती.</p>
                        <ul className="space-y-2">
                            {["मनपा बजेट २०२५-२६", "चालू निविदा (Live Tenders)", "अधिकारी व कर्मचारी यादी"].map((item, i) => (
                                <li key={i} className="flex justify-between bg-white/10 p-2.5 rounded hover:bg-white/20 cursor-pointer transition-colors">
                                    <span className="text-xs font-bold flex items-center"><FileText className="w-3 h-3 mr-2 opacity-70" /> {item}</span>
                                    <FileDown className="w-4 h-4 opacity-70" />
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                        <h3 className="text-base font-bold text-gray-900 mb-2 flex items-center"><Scale className="w-4 h-4 mr-2 text-red-600"/> प्रथम अपील (First Appeal)</h3>
                        <p className="text-xs text-gray-500 mb-4">३० दिवसांत माहिती न मिळाल्यास किंवा असमाधानकारक माहिती मिळाल्यास अपील करा.</p>
                        <button className="w-full bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-bold py-2 rounded text-sm transition-colors">अपील दाखल करा</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// SABHA TAB (NEW)
function SabhaTab() {
    const [activeView, setActiveView] = useState('live');
    const meetings = [
        { id: 1, title: "साधारण सभा - फेब्रुवारी २०२६", date: "२५ फेब्रुवारी २०२६", time: "११:०० AM", status: "live", agenda: ["पाणीपुरवठा योजना मंजुरी", "रस्ते विकास निधी वितरण", "स्मार्ट सिटी अहवाल सादरीकरण"] },
        { id: 2, title: "विशेष सभा - स्मार्ट सिटी", date: "१५ फेब्रुवारी २०२६", time: "०३:०० PM", status: "recorded", agenda: ["स्मार्ट सिटी प्रकल्प आढावा", "निधी वापर अहवाल"] },
        { id: 3, title: "महापौर सभा - जानेवारी २०२६", date: "२०  जानेवारी २०२६", time: "११:०० AM", status: "recorded", agenda: ["वार्षिक बजेट चर्चा", "कर्मचारी बदल्या", "नागरिक तक्रार आढावा"] },
        { id: 4, title: "साधारण सभा - मार्च २०२६", date: "१५ मार्च २०२६", time: "११:०० AM", status: "upcoming", agenda: ["पुढील वर्षाचे नियोजन", "विकास कामांचा आढावा"] },
    ];

    const resolutions = [
        { id: "RES-2026-001", title: "अमृत योजना टप्पा २ - ₹४५ कोटी मंजुरी", date: "२५ फेब्रुवारी २०२६", votes: "४७ मते बाजूने | ८ विरोधात", status: "passed" },
        { id: "RES-2026-002", title: "शहर बस सेवा विस्तार - नवीन मार्ग", date: "२५ फेब्रुवारी २०२६", votes: "५२ मते बाजूने | ३ विरोधात", status: "passed" },
        { id: "RES-2026-003", title: "सीसीटीव्ही सर्वेक्षण प्रकल्प - टप्पा १", date: "१५ फेब्रुवारी २०२६", votes: "चर्चेत (Pending)", status: "pending" },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 flex justify-center items-center"><Video className="w-6 h-6 mr-2 text-purple-600" /> डिजिटल सभा (Digital Sabha)</h2>
                <p className="mt-2 text-sm text-gray-600">सभेचे थेट प्रक्षेपण, रेकॉर्डिंग, ठराव आणि इतिवृत्त एकाच ठिकाणी.</p>
            </div>

            {/* Tab Switcher */}
            <div className="bg-gray-100 p-1.5 rounded-xl flex space-x-1 mb-8 max-w-md mx-auto shadow-inner">
                {[['live','लाईव्ह / रेकॉर्डेड'],['resolutions','ठराव (Resolutions)'],['schedule','वेळापत्रक']].map(([id, label]) => (
                    <button key={id} onClick={() => setActiveView(id)} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${activeView === id ? 'bg-white text-purple-800 shadow' : 'text-gray-600 hover:text-gray-900'}`}>{label}</button>
                ))}
            </div>

            {activeView === 'live' && (
                <div className="space-y-6">
                    {/* Live Meeting Card */}
                    <div className="bg-gradient-to-r from-purple-900 to-blue-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                        <div className="absolute top-4 right-4 flex items-center bg-red-500 px-3 py-1 rounded-full">
                            <span className="w-2 h-2 bg-white rounded-full animate-pulse mr-2"></span>
                            <span className="text-xs font-black uppercase">LIVE</span>
                        </div>
                        <h3 className="text-xl font-black mb-1">साधारण सभा - फेब्रुवारी २०२६</h3>
                        <p className="text-purple-200 text-sm mb-4">आज, २५ फेब्रुवारी २०२६ | सकाळी ११:०० वाजता सुरु</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="bg-white/10 p-3 rounded-lg text-center"><p className="text-2xl font-black">५५</p><p className="text-xs text-purple-200">उपस्थित नगरसेवक</p></div>
                            <div className="bg-white/10 p-3 rounded-lg text-center"><p className="text-2xl font-black">०३</p><p className="text-xs text-purple-200">प्रलंबित विषय</p></div>
                            <div className="bg-white/10 p-3 rounded-lg text-center"><p className="text-2xl font-black">१:२५</p><p className="text-xs text-purple-200">सभा कालावधी</p></div>
                        </div>
                        <div className="bg-black/30 rounded-xl p-6 flex items-center justify-center h-40 mb-4 border border-white/10">
                            <div className="text-center">
                                <PlayCircle className="w-12 h-12 text-white opacity-80 mx-auto mb-2" />
                                <p className="text-sm text-white font-bold">थेट प्रक्षेपण पाहण्यासाठी क्लिक करा</p>
                                <p className="text-xs text-purple-300 mt-1">HD Stream Available</p>
                            </div>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-2">आजचा कार्यक्रम (Agenda)</p>
                            <div className="space-y-2">
                                {["पाणीपुरवठा योजना मंजुरी", "रस्ते विकास निधी वितरण", "स्मार्ट सिटी अहवाल सादरीकरण"].map((item, i) => (
                                    <div key={i} className="flex items-center bg-white/10 p-2 rounded">
                                        <span className="w-5 h-5 bg-purple-500 text-white rounded-full flex items-center justify-center text-[10px] font-black mr-2">{i+1}</span>
                                        <span className="text-sm">{item}</span>
                                        {i === 0 && <span className="ml-auto text-[10px] bg-green-500 px-2 py-0.5 rounded font-bold">चालू</span>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Past Recordings */}
                    <h3 className="text-lg font-bold text-gray-800">मागील सभांचे रेकॉर्डिंग</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {meetings.filter(m => m.status === 'recorded').map(m => (
                            <div key={m.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm">{m.title}</h4>
                                        <p className="text-xs text-gray-500 mt-1">{m.date} | {m.time}</p>
                                    </div>
                                    <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-1 rounded uppercase">Recorded</span>
                                </div>
                                <div className="flex gap-2 mt-3">
                                    <button className="flex-1 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 text-xs font-bold py-2 rounded transition-colors flex items-center justify-center"><PlayCircle className="w-3 h-3 mr-1"/> व्हिडिओ पहा</button>
                                    <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold py-2 rounded transition-colors flex items-center justify-center"><FileDown className="w-3 h-3 mr-1"/> इतिवृत्त</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeView === 'resolutions' && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                        <h3 className="font-bold text-gray-800">सभागृह ठराव (Council Resolutions) - २०२६</h3>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {resolutions.map(r => (
                            <div key={r.id} className="p-5 hover:bg-gray-50 transition-colors">
                                <div className="flex flex-col md:flex-row justify-between items-start gap-3">
                                    <div className="flex-grow">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs font-mono font-bold text-gray-500">{r.id}</span>
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${r.status === 'passed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                {r.status === 'passed' ? 'मंजूर' : 'प्रलंबित'}
                                            </span>
                                        </div>
                                        <p className="font-bold text-gray-900 text-sm">{r.title}</p>
                                        <p className="text-xs text-gray-500 mt-1">{r.date} | {r.votes}</p>
                                    </div>
                                    <button className="shrink-0 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold px-3 py-1.5 rounded transition-colors flex items-center">
                                        <FileDown className="w-3 h-3 mr-1"/> PDF
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeView === 'schedule' && (
                <div className="space-y-4">
                    {meetings.filter(m => m.status === 'upcoming').map(m => (
                        <div key={m.id} className="bg-white border border-blue-200 rounded-xl p-5 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="flex items-center">
                                <div className="bg-blue-100 text-blue-800 p-3 rounded-xl mr-4 text-center">
                                    <Calendar className="w-6 h-6 mx-auto" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{m.title}</h4>
                                    <p className="text-sm text-gray-500">{m.date} | {m.time}</p>
                                    <div className="flex flex-wrap gap-1 mt-2">
                                        {m.agenda.map((a, i) => <span key={i} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-medium">{a}</span>)}
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded transition-colors">रिमाइंडर लावा</button>
                            </div>
                        </div>
                    ))}
                    <div className="bg-gray-50 border border-dashed border-gray-300 rounded-xl p-8 text-center">
                        <Calendar className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm font-bold text-gray-600">पुढील सभेचे वेळापत्रक लवकरच जाहीर होईल</p>
                    </div>
                </div>
            )}
        </div>
    );
}

// EMPLOYEE TAB (NEW)
function EmployeeTab() {
    const [empView, setEmpView] = useState('tasks');

    const tasks = [
        { id: "TSK-001", title: "प्रभाग ९ - पाणीपुरवठा तक्रार तपासणी", dept: "पाणीपुरवठा", priority: "urgent", assignee: "रमेश जाधव", due: "आज, ५:०० PM", status: "pending" },
        { id: "TSK-002", title: "रस्ता दुरुस्ती - नेहरू चौक", dept: "बांधकाम", priority: "high", assignee: "सुनील पाटील", due: "उद्या, १२:०० PM", status: "in-progress" },
        { id: "TSK-003", title: "स्वच्छता मोहीम - बाजारपेठ क्षेत्र", dept: "स्वच्छता", priority: "normal", assignee: "अनिता शिंदे", due: "२७ फेब्रुवारी", status: "completed" },
        { id: "TSK-004", title: "RTI अर्ज प्रतिसाद - CMP-0992", dept: "प्रशासन", priority: "urgent", assignee: "विकास देशमुख", due: "आज, ३:०० PM", status: "overdue" },
    ];

    const attendance = [
        { name: "रमेश जाधव", dept: "पाणीपुरवठा", checkin: "०८:५२ AM", checkout: "-", status: "present" },
        { name: "सुनील पाटील", dept: "बांधकाम", checkin: "०९:०५ AM", checkout: "-", status: "present" },
        { name: "अनिता शिंदे", dept: "स्वच्छता", checkin: "-", checkout: "-", status: "absent" },
        { name: "विकास देशमुख", dept: "प्रशासन", checkin: "०९:३० AM", checkout: "-", status: "late" },
        { name: "प्रिया गायकवाड", dept: "आरोग्य", checkin: "०८:४५ AM", checkout: "-", status: "present" },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center"><Users className="w-7 h-7 mr-2 text-blue-800"/> कर्मचारी कार्यप्रणाली (Staff Portal)</h2>
                    <p className="text-sm text-gray-500 mt-1">टास्क व्यवस्थापन, उपस्थिती, कागदपत्रे व प्रशिक्षण एकाच ठिकाणी.</p>
                </div>
                <button className="mt-4 md:mt-0 bg-blue-900 hover:bg-blue-800 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center shadow-md transition-colors">
                    <Fingerprint className="w-4 h-4 mr-2" /> बायोमेट्रिक लॉगिन
                </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm text-center"><p className="text-3xl font-black text-blue-900">४२०</p><p className="text-xs font-bold text-gray-500 mt-1 uppercase">एकूण कर्मचारी</p></div>
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 shadow-sm text-center"><p className="text-3xl font-black text-green-700">३८७</p><p className="text-xs font-bold text-gray-500 mt-1 uppercase">उपस्थित (आज)</p></div>
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 shadow-sm text-center"><p className="text-3xl font-black text-red-600">०८</p><p className="text-xs font-bold text-gray-500 mt-1 uppercase">अनुपस्थित</p></div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 shadow-sm text-center"><p className="text-3xl font-black text-yellow-600">२५</p><p className="text-xs font-bold text-gray-500 mt-1 uppercase">प्रलंबित टास्क</p></div>
            </div>

            {/* View Switcher */}
            <div className="bg-gray-100 p-1 rounded-lg flex space-x-1 mb-6 max-w-sm shadow-inner">
                {[['tasks','टास्क'],['attendance','उपस्थिती'],['documents','कागदपत्रे']].map(([id, label]) => (
                    <button key={id} onClick={() => setEmpView(id)} className={`flex-1 py-2 rounded text-xs font-bold transition-all ${empView === id ? 'bg-white text-blue-900 shadow' : 'text-gray-600 hover:text-gray-900'}`}>{label}</button>
                ))}
            </div>

            {empView === 'tasks' && (
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                        <h3 className="font-bold text-gray-800 flex items-center"><ListChecks className="w-5 h-5 mr-2 text-blue-600"/> आजचे टास्क (Task Management)</h3>
                        <button className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded hover:bg-blue-700 transition-colors">+ नवीन टास्क</button>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {tasks.map(t => {
                            const statusConfig = {
                                pending: { label: 'प्रलंबित', cls: 'bg-yellow-100 text-yellow-700' },
                                'in-progress': { label: 'सुरू', cls: 'bg-blue-100 text-blue-700' },
                                completed: { label: 'पूर्ण', cls: 'bg-green-100 text-green-700' },
                                overdue: { label: 'उशीर!', cls: 'bg-red-100 text-red-700 animate-pulse' }
                            };
                            const priorityConfig = {
                                urgent: 'bg-red-500',
                                high: 'bg-orange-400',
                                normal: 'bg-green-400'
                            };
                            return (
                                <div key={t.id} className="p-5 hover:bg-gray-50 transition-colors">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-start gap-3 flex-grow">
                                            <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${priorityConfig[t.priority]}`}></div>
                                            <div>
                                                <p className="font-bold text-sm text-gray-900">{t.title}</p>
                                                <div className="flex flex-wrap gap-2 mt-1">
                                                    <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-bold">{t.dept}</span>
                                                    <span className="text-[10px] text-gray-500">→ {t.assignee}</span>
                                                    <span className="text-[10px] text-gray-500 flex items-center"><Clock className="w-3 h-3 mr-0.5"/>{t.due}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${statusConfig[t.status].cls}`}>{statusConfig[t.status].label}</span>
                                            <button className="text-blue-600 hover:underline text-xs font-bold">संपादित करा</button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {empView === 'attendance' && (
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                        <h3 className="font-bold text-gray-800 flex items-center"><UserCheck className="w-5 h-5 mr-2 text-green-600"/> बायोमेट्रिक उपस्थिती - आज</h3>
                        <span className="text-xs text-gray-500 font-bold">२५ फेब्रुवारी २०२६</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 font-bold text-xs uppercase border-b border-gray-200">
                                <tr><th className="px-6 py-3">कर्मचारी</th><th className="px-6 py-3">विभाग</th><th className="px-6 py-3">चेक-इन</th><th className="px-6 py-3">चेक-आउट</th><th className="px-6 py-3">स्थिती</th></tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {attendance.map((emp, i) => {
                                    const sc = { present: 'bg-green-100 text-green-700', absent: 'bg-red-100 text-red-700', late: 'bg-yellow-100 text-yellow-700' };
                                    const sl = { present: 'उपस्थित', absent: 'अनुपस्थित', late: 'उशिरा' };
                                    return (
                                        <tr key={i} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-3 font-bold text-gray-900">{emp.name}</td>
                                            <td className="px-6 py-3 text-gray-600">{emp.dept}</td>
                                            <td className="px-6 py-3 font-mono text-gray-700">{emp.checkin}</td>
                                            <td className="px-6 py-3 font-mono text-gray-400">{emp.checkout}</td>
                                            <td className="px-6 py-3"><span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${sc[emp.status]}`}>{sl[emp.status]}</span></td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {empView === 'documents' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        { title: "वेतन स्लिप (Pay Slip)", icon: <CreditCard className="w-6 h-6 text-green-600"/>, desc: "फेब्रुवारी २०२६ वेतन स्लिप उपलब्ध आहे.", btn: "डाउनलोड करा", color: "green" },
                        { title: "सेवा पुस्तक (Service Book)", icon: <FileText className="w-6 h-6 text-blue-600"/>, desc: "संपूर्ण सेवा इतिहास डिजिटल स्वरूपात.", btn: "पहा", color: "blue" },
                        { title: "रजा अर्ज (Leave Application)", icon: <Calendar className="w-6 h-6 text-orange-600"/>, desc: "रजेसाठी ऑनलाइन अर्ज करा. शिल्लक रजा: १२ दिवस.", btn: "अर्ज करा", color: "orange" },
                        { title: "प्रशिक्षण प्रमाणपत्रे", icon: <Award className="w-6 h-6 text-purple-600"/>, desc: "पूर्ण केलेल्या ऑनलाइन प्रशिक्षणाची प्रमाणपत्रे.", btn: "पहा", color: "purple" },
                    ].map((doc, i) => (
                        <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
                            <div className="flex items-center gap-4">
                                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">{doc.icon}</div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm">{doc.title}</h4>
                                    <p className="text-xs text-gray-500 mt-1">{doc.desc}</p>
                                </div>
                            </div>
                            <button className="shrink-0 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-bold px-3 py-2 rounded-lg transition-colors flex items-center">
                                <FileDown className="w-3 h-3 mr-1"/> {doc.btn}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

// DASHBOARD TAB
function DashboardTab() {
  const [role, setRole] = useState('commissioner'); 
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-gray-200 pb-4">
        <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 flex items-center"><BarChart3 className="w-8 h-8 mr-3 text-blue-900"/> कमांड आणि कंट्रोल डॅशबोर्ड</h2>
            <p className="mt-1 text-sm text-gray-500 font-bold uppercase tracking-wider">Data-Driven Live City Analytics (Jalgaon)</p>
        </div>
        <div className="mt-4 md:mt-0 bg-gray-200 p-1.5 rounded-lg flex space-x-1 shadow-inner">
            <button onClick={() => setRole('commissioner')} className={`px-5 py-2.5 rounded text-sm font-bold transition-all ${role === 'commissioner' ? 'bg-white text-blue-900 shadow-md border border-gray-200' : 'text-gray-600 hover:text-gray-900'}`}>आयुक्त (Comm.)</button>
            <button onClick={() => setRole('mayor')} className={`px-5 py-2.5 rounded text-sm font-bold transition-all ${role === 'mayor' ? 'bg-white text-orange-600 shadow-md border border-gray-200' : 'text-gray-600 hover:text-gray-900'}`}>महापौर (Mayor)</button>
            <button onClick={() => setRole('corporator')} className={`px-5 py-2.5 rounded text-sm font-bold transition-all ${role === 'corporator' ? 'bg-white text-green-700 shadow-md border border-gray-200' : 'text-gray-600 hover:text-gray-900'}`}>नगरसेवक</button>
        </div>
      </div>
      {role === 'commissioner' && <CommissionerDashboard />}
      {role === 'mayor' && <MayorDashboard />}
      {role === 'corporator' && <CorporatorDashboard />}
    </div>
  );
}

function CommissionerDashboard() {
    const wards = Array.from({length: 19}, (_, i) => i + 1);
    const redWards = [4, 9, 15];
    const yellowWards = [2, 7, 12, 18];
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <DashCard title="SLA उल्लंघन (Breaches)" value="१२ फाईल्स" trend="Urgent Action" color="red" icon={<Clock className="w-8 h-8 animate-pulse"/>} bg="bg-red-50" />
                <DashCard title="आजच्या तक्रारी (Live)" value="१४५" trend="45 Water Dept" color="blue" icon={<AlertTriangle className="w-8 h-8"/>} bg="bg-white" />
                <DashCard title="महसूल (Revenue)" value="₹ ८.५ लाख" trend="Property Tax 80%" color="green" icon={<Landmark className="w-8 h-8"/>} bg="bg-white" />
                <DashCard title="कर्मचारी उपस्थिती" value="९२%" trend="Biometric Synced" color="purple" icon={<Users className="w-8 h-8"/>} bg="bg-white" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-slate-900 rounded-2xl shadow-lg border border-slate-800 p-8 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 opacity-10 rounded-full blur-3xl"></div>
                        <h3 className="font-bold text-lg mb-6 flex items-center justify-between border-b border-slate-700 pb-3">
                            <span className="flex items-center"><MapPin className="w-5 h-5 mr-2 text-red-500"/> प्रभागनिहाय तक्रार हीटमॅप (19 Wards)</span>
                            <span className="text-xs bg-slate-800 px-3 py-1 rounded-full text-slate-300">Live AI Analysis</span>
                        </h3>
                        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-3 relative z-10">
                            {wards.map((wardNum) => {
                                let status = 'green';
                                let pending = Math.floor(Math.random() * 5);
                                if (redWards.includes(wardNum)) { status = 'red'; pending = 20 + wardNum; }
                                else if (yellowWards.includes(wardNum)) { status = 'yellow'; pending = 10 + wardNum; }
                                const bgClass = status === 'red' ? 'bg-red-500/20 border-red-500 text-red-100' : status === 'yellow' ? 'bg-yellow-500/20 border-yellow-500 text-yellow-100' : 'bg-green-500/20 border-green-500 text-green-100';
                                return (
                                    <div key={wardNum} className={`p-2 rounded-lg border flex flex-col items-center justify-center ${bgClass} hover:bg-opacity-40 transition-colors cursor-pointer`}>
                                        <span className="text-[10px] uppercase tracking-wider opacity-70">Ward</span>
                                        <span className="text-xl font-black">{wardNum}</span>
                                        <span className="text-[9px] mt-1 bg-black/30 px-1.5 py-0.5 rounded">{pending} Pen.</span>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="flex justify-end gap-6 mt-6 text-xs font-bold text-slate-400 uppercase">
                            <span className="flex items-center"><div className="w-3 h-3 bg-green-500 rounded-sm mr-2"></div> Normal</span>
                            <span className="flex items-center"><div className="w-3 h-3 bg-yellow-500 rounded-sm mr-2"></div> Warning</span>
                            <span className="flex items-center"><div className="w-3 h-3 bg-red-500 rounded-sm mr-2"></div> Critical</span>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl shadow border border-gray-200 overflow-hidden">
                        <div className="bg-red-50 px-6 py-4 border-b border-red-100 flex justify-between items-center">
                            <h3 className="font-bold text-red-800 flex items-center"><AlertTriangle className="w-5 h-5 mr-2"/> अति-तातडीच्या फाईल्स</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm whitespace-nowrap">
                                <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-200 text-xs uppercase">
                                    <tr><th className="px-6 py-3">Task ID</th><th className="px-6 py-3">विषय</th><th className="px-6 py-3">विभाग</th><th className="px-6 py-3">विलंब</th><th className="px-6 py-3">कृती</th></tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-gray-50 hover:bg-gray-50">
                                        <td className="px-6 py-3 font-mono font-bold text-gray-700">CMP-4412</td><td className="px-6 py-3 font-bold text-red-600">प्रभाग ९ पाणीपुरवठा बंद</td><td className="px-6 py-3">पाणीपुरवठा</td><td className="px-6 py-3 font-bold">+७२ तास</td>
                                        <td className="px-6 py-3"><button className="bg-red-100 text-red-700 px-3 py-1 rounded text-xs font-bold hover:bg-red-200">Show Cause</button></td>
                                    </tr>
                                    <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-3 font-mono font-bold text-gray-700">RTI-0992</td><td className="px-6 py-3 font-bold text-red-600">अतिक्रमण माहिती अप्राप्त</td><td className="px-6 py-3">अतिक्रमण</td><td className="px-6 py-3 font-bold">+४८ तास</td>
                                        <td className="px-6 py-3"><button className="bg-red-100 text-red-700 px-3 py-1 rounded text-xs font-bold hover:bg-red-200">Show Cause</button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="bg-white rounded-2xl shadow border border-gray-200 p-6">
                        <h3 className="font-bold text-gray-800 mb-6 border-b pb-3 flex items-center justify-between"><span>विभागनिहाय कामगिरी</span><BarChart3 className="w-5 h-5 text-gray-400"/></h3>
                        <div className="space-y-5">
                            <ProgressBar label="आरोग्य व स्वच्छता" val={94} color="green" />
                            <ProgressBar label="पाणीपुरवठा" val={88} color="blue" />
                            <ProgressBar label="कर संकलन" val={78} color="purple" />
                            <ProgressBar label="विद्युत विभाग" val={70} color="yellow" />
                            <ProgressBar label="रस्ते व बांधकाम" val={45} color="red" alert="अत्यंत खराब कामगिरी" />
                        </div>
                    </div>
                    <div className="bg-blue-50 rounded-2xl border border-blue-100 p-6 shadow-sm">
                        <h3 className="font-bold text-blue-900 mb-4 flex items-center"><PieChart className="w-5 h-5 mr-2"/> महसूल विश्लेषण (YTD)</h3>
                        <div className="space-y-4">
                            <div className="bg-white p-3 rounded-lg border border-blue-200 flex justify-between items-center shadow-sm">
                                <div><p className="text-[10px] uppercase font-bold text-gray-500">Property Tax Target</p><p className="font-black text-blue-900">₹ ५० कोटी</p></div>
                                <div className="text-right"><p className="text-[10px] uppercase font-bold text-green-600">Achieved</p><p className="font-black text-green-700">₹ ३८ कोटी (७६%)</p></div>
                            </div>
                            <div className="bg-white p-3 rounded-lg border border-blue-200 flex justify-between items-center shadow-sm">
                                <div><p className="text-[10px] uppercase font-bold text-gray-500">Water Tax Target</p><p className="font-black text-blue-900">₹ २० कोटी</p></div>
                                <div className="text-right"><p className="text-[10px] uppercase font-bold text-orange-600">Achieved</p><p className="font-black text-orange-700">₹ ९ कोटी (४५%)</p></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function MayorDashboard() {
    return (
        <div>
             <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                    <Users className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
                    <p className="text-sm font-bold opacity-90 uppercase tracking-wider mb-1">एकूण नगरसेवक</p>
                    <p className="text-5xl font-black">७५</p>
                    <p className="text-xs mt-3 bg-white/20 inline-block px-2 py-1 rounded">१९ प्रभाग (Wards)</p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow flex flex-col justify-center">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">सभागृह ठराव</p>
                    <div className="flex items-end"><span className="text-4xl font-black text-blue-900">३२</span><span className="text-sm font-bold text-gray-500 mb-1 ml-2">मंजूर (या वर्षी)</span></div>
                    <p className="text-xs text-orange-600 font-bold mt-2 flex items-center"><Clock className="w-3 h-3 mr-1"/> ०८ प्रलंबित अंमलबजावणी</p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow flex flex-col justify-center">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">नागरिक समाधान</p>
                    <div className="flex items-end mt-1"><span className="text-4xl font-black text-gray-900 leading-none">४.२</span><span className="text-gray-400 mb-1 ml-1 font-bold">/ ५.०</span></div>
                    <div className="flex mt-2 space-x-1">{[1,2,3,4].map(i=><Star key={i} className="w-5 h-5 text-yellow-400 fill-current"/>)}<Star className="w-5 h-5 text-gray-200 fill-current"/></div>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow flex flex-col justify-center">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">मोठे प्रकल्प</p>
                    <p className="text-4xl font-black text-green-600 leading-none mt-1">१२</p>
                    <p className="text-xs text-gray-600 mt-2 font-bold flex items-center"><Activity className="w-3 h-3 mr-1 text-green-500"/> ३ प्रकल्प पूर्णत्वाकडे</p>
                </div>
             </div>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                 <div className="bg-white rounded-2xl shadow border border-gray-200 overflow-hidden">
                     <div className="bg-gray-50 px-6 py-4 border-b border-gray-200"><h3 className="font-bold text-gray-800 flex items-center"><Award className="w-5 h-5 mr-2 text-orange-500"/> उत्कृष्ट प्रभाग व नगरसेवक</h3></div>
                     <div className="overflow-x-auto">
                         <table className="w-full text-sm text-left">
                             <thead className="bg-white text-gray-500 font-bold border-b border-gray-100 text-xs uppercase tracking-wider">
                                 <tr><th className="p-4">प्रभाग</th><th className="p-4">नगरसेवक नाव</th><th className="p-4 text-center">निवारण दर</th><th className="p-4 text-center">ग्रेड</th></tr>
                             </thead>
                             <tbody className="divide-y divide-gray-100 font-medium text-gray-800">
                                 {[{ward:'१२',name:'श्री. संदिप पाटील',rate:'९८%',grade:'A+',color:'green'},{ward:'०४',name:'सौ. अनिता शिंदे',rate:'९५%',grade:'A',color:'green'},{ward:'०९',name:'श्री. राहुल देशपांडे',rate:'८२%',grade:'B',color:'yellow'},{ward:'१५',name:'श्री. विकास चौधरी',rate:'५५%',grade:'C',color:'red'}].map((r,i)=>(
                                     <tr key={i} className={`hover:bg-${r.color}-50 transition-colors`}>
                                         <td className="p-4 font-bold">{r.ward}</td><td className="p-4">{r.name}</td>
                                         <td className={`p-4 text-center text-${r.color}-600 font-black`}>{r.rate}</td>
                                         <td className="p-4 text-center"><span className={`bg-${r.color}-100 text-${r.color}-800 px-3 py-1 rounded text-xs font-black`}>{r.grade}</span></td>
                                     </tr>
                                 ))}
                             </tbody>
                         </table>
                     </div>
                 </div>
                 <div className="space-y-8">
                     <div className="bg-white rounded-2xl shadow border border-gray-200 p-6">
                         <h3 className="font-bold text-gray-800 mb-5 border-b pb-3 flex items-center"><Landmark className="w-5 h-5 mr-2 text-blue-600"/> प्रभाग विकास निधी वापर</h3>
                         <div><div className="flex justify-between text-sm font-bold mb-1"><span>एकूण वाटप (All 19 Wards)</span><span>₹ १९ कोटी</span></div>
                         <div className="w-full bg-gray-100 rounded-full h-3"><div className="bg-blue-600 h-3 rounded-full" style={{width:'65%'}}></div></div>
                         <p className="text-xs text-gray-500 mt-1 text-right">६५% निधी वापरला (₹ १२.३ कोटी)</p></div>
                         <div className="mt-4 grid grid-cols-2 gap-4">
                             <div className="bg-green-50 p-3 rounded-lg border border-green-100 text-center"><p className="text-[10px] font-bold text-green-700 uppercase">Highest Utilizer</p><p className="font-black text-green-900 mt-1">Ward 4 (92%)</p></div>
                             <div className="bg-red-50 p-3 rounded-lg border border-red-100 text-center"><p className="text-[10px] font-bold text-red-700 uppercase">Lowest Utilizer</p><p className="font-black text-red-900 mt-1">Ward 15 (20%)</p></div>
                         </div>
                     </div>
                     <div className="bg-slate-900 rounded-2xl shadow p-6 text-white border border-slate-800">
                        <h3 className="font-bold mb-4 flex items-center border-b border-slate-700 pb-3"><Settings className="w-5 h-5 mr-2 text-orange-400"/> शहरातील मोठे प्रकल्प</h3>
                        <ul className="space-y-4">
                            <li className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/10">
                                <div><p className="font-bold text-white text-sm">अमृत योजना टप्पा २ (पाणी)</p><p className="text-[10px] text-slate-400 mt-1">Status: Pipeline Laying</p></div>
                                <span className="bg-yellow-500/20 text-yellow-300 border border-yellow-500/50 px-3 py-1 rounded text-xs font-bold">60% Done</span>
                            </li>
                            <li className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/10">
                                <div><p className="font-bold text-white text-sm">स्मार्ट रस्ते विकास (फेज १)</p><p className="text-[10px] text-slate-400 mt-1">Status: Tender Approval</p></div>
                                <span className="bg-blue-500/20 text-blue-300 border border-blue-500/50 px-3 py-1 rounded text-xs font-bold">Starting Soon</span>
                            </li>
                        </ul>
                     </div>
                 </div>
             </div>
        </div>
    )
}

function CorporatorDashboard() {
    return (
        <div>
             <div className="bg-blue-900 text-white rounded-xl p-6 mb-8 flex flex-col md:flex-row justify-between items-center shadow-md">
                 <div className="mb-4 md:mb-0 text-center md:text-left">
                     <h3 className="text-2xl font-black mb-1">प्रभाग क्र. ४ (शिवाजी नगर)</h3>
                     <p className="text-blue-200 text-sm font-medium">नगरसेवक: श्री. अविनाश पवार</p>
                 </div>
                 <div className="text-center md:text-right bg-blue-800 px-6 py-3 rounded-lg border border-blue-700">
                     <p className="text-[10px] uppercase font-bold text-blue-300 tracking-wider mb-1">प्रभाग लोकसंख्या</p>
                     <p className="text-2xl font-black">३२,५००</p>
                 </div>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                 {[{icon:<AlertTriangle/>,val:'१२',label:'प्रलंबित तक्रारी',color:'red',badge:'Action Needed'},{icon:<CheckCircle2/>,val:'४५',label:'सोडवलेल्या तक्रारी',color:'green'},{icon:<Landmark/>,val:'₹ ५०L',label:'विकास निधी (शिल्लक)',color:'blue'},{icon:<Users/>,val:'२८/३०',label:'सफाई कामगार उपस्थिती',color:'orange'}].map((c,i)=>(
                     <div key={i} className={`bg-white border border-${c.color}-200 p-6 rounded-2xl shadow-sm border-b-4 hover:shadow-md transition-all`}>
                         <div className="flex justify-between items-start mb-2">
                             <div className={`p-3 bg-${c.color}-50 text-${c.color}-600 rounded-lg`}>{React.cloneElement(c.icon, {className:"w-6 h-6"})}</div>
                             {c.badge && <span className={`text-[10px] font-bold text-${c.color}-600 bg-${c.color}-100 border border-${c.color}-200 px-2 py-1 rounded uppercase animate-pulse`}>{c.badge}</span>}
                         </div>
                         <p className="text-4xl font-black text-gray-900 mt-3">{c.val}</p>
                         <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-1">{c.label}</p>
                     </div>
                 ))}
             </div>
             <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                 <div className="p-5 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                    <h3 className="font-bold text-gray-800 text-base">प्रभागातील नागरिकांच्या ताज्या तक्रारी (Live Feed)</h3>
                    <button className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded font-bold">सर्व पहा</button>
                 </div>
                 <ul className="divide-y divide-gray-100">
                     <li className="flex items-center justify-between p-5 hover:bg-gray-50 transition-colors">
                         <div className="flex items-start">
                             <span className="bg-red-50 text-red-600 p-3 rounded-lg mr-4 border border-red-100"><Droplets className="w-6 h-6"/></span>
                             <div><p className="text-base font-bold text-gray-900 mb-1">पाणी येत नाही (गल्ली नं २)</p><p className="text-xs text-gray-500 font-medium">सुनील काळे • २ तासांपूर्वी • ID: CMP-8821</p></div>
                         </div>
                         <div className="text-right flex flex-col items-end">
                             <span className="text-[10px] font-bold bg-yellow-100 text-yellow-800 px-2 py-1 rounded mb-2 uppercase">Pending</span>
                             <button className="text-xs font-bold text-blue-600 hover:underline">Follow up</button>
                         </div>
                     </li>
                     <li className="flex items-center justify-between p-5 hover:bg-gray-50 transition-colors opacity-70">
                         <div className="flex items-start">
                             <span className="bg-gray-100 text-gray-600 p-3 rounded-lg mr-4 border border-gray-200"><Trash2 className="w-6 h-6"/></span>
                             <div><p className="text-base font-bold text-gray-900 mb-1 line-through text-gray-500">कचरा उचलला नाही (मेन रोड)</p><p className="text-xs text-gray-400 font-medium">अनिता पाटील • ४ तासांपूर्वी • ID: CMP-8815</p></div>
                         </div>
                         <span className="text-[10px] font-bold bg-green-100 text-green-700 border border-green-200 px-3 py-1.5 rounded uppercase">Resolved</span>
                     </li>
                 </ul>
             </div>
        </div>
    )
}

function DashCard({ title, value, trend, color, icon, bg }) {
    const textColors = { blue: 'text-blue-700', red: 'text-red-700', green: 'text-green-700', purple: 'text-purple-700' };
    return (
        <div className={`${bg} p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between`}>
            <div className="flex justify-between items-start mb-4">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{title}</p>
                <div className={`p-2 rounded-lg bg-white shadow-sm border border-gray-100 ${textColors[color]}`}>{icon}</div>
            </div>
            <div>
                <h3 className="text-4xl font-black text-gray-900 mb-2">{value}</h3>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-white border border-gray-200 ${textColors[color]}`}>{trend}</span>
            </div>
        </div>
    )
}

function ProgressBar({ label, val, color, alert }) {
    const colors = { blue: 'bg-blue-600', green: 'bg-green-500', orange: 'bg-orange-500', purple: 'bg-purple-500', yellow: 'bg-yellow-400', red: 'bg-red-500' };
    return (
        <div>
            <div className="flex justify-between mb-1.5">
                <span className="text-sm font-bold text-gray-700 flex items-center">{label} {alert && <AlertTriangle className="w-4 h-4 text-red-500 ml-2" title={alert}/>}</span>
                <span className="text-sm font-black text-gray-900">{val}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden border border-gray-200 shadow-inner">
                <div className={`${colors[color]} h-2.5 rounded-full transition-all duration-1000`} style={{ width: `${val}%` }}></div>
            </div>
        </div>
    )
}
