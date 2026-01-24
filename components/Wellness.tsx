import React, { useState } from 'react';
import { generateWellnessAdvice, generateThinkingResponse } from '../services/geminiService';
import { Sparkles, ArrowRight, Activity, Coffee, Mountain, ShieldCheck, Droplets, Utensils, Check, Brain, HeartPulse, User, ToggleLeft, ToggleRight } from 'lucide-react';
import { AIImage } from './AIImage';

interface Package {
  title: string;
  subtitle: string;
  price: string;
  duration: string;
  features: string[];
  recommended: boolean;
}

const packages: Package[] = [
  {
    title: "周末轻氧 · 焕新",
    subtitle: "针对都市亚健康人群，快速缓解疲劳",
    price: "¥1,288",
    duration: "2天1晚",
    features: [
      "富硒温泉体验 (三池系统)",
      "富硒抗氧化营养餐 x3",
      "中医体质辨识检测",
      "森林冥想瑜伽 (60min)"
    ],
    recommended: false
  },
  {
    title: "深度硒疗 · 愈养",
    subtitle: "针对慢病调理与银发族，系统性康复",
    price: "¥3,680",
    duration: "5天4晚",
    features: [
      "专家级中医推拿/艾灸 (每日)",
      "定制富硒药膳调理方案",
      "24h 健康管家陪护",
      "非遗手工疗愈课程",
      "赠送富硒农产品礼包"
    ],
    recommended: true
  },
  {
    title: "家庭康养 · 旅居",
    subtitle: "适合全家出行的度假式康养",
    price: "¥8,800",
    duration: "7天6晚 (3人家庭)",
    features: [
      "独栋山景康养别墅",
      "全家体检与健康档案",
      "儿童自然教育托管",
      "专车接送机服务"
    ],
    recommended: false
  }
];

const Wellness: React.FC = () => {
    const [advice, setAdvice] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [thinkingMode, setThinkingMode] = useState(false);

    const getAdvice = async () => {
        setLoading(true);
        try {
            const prompt = "请从中医角度，结合富硒饮食，给中老年人一条简短的、关于心脑血管或关节养护的建议。语气要亲切、专业。";
            let text;
            if (thinkingMode) {
                text = await generateThinkingResponse("Identify the key benefits of selenium for cardiovascular health in elderly people, cross-reference with Traditional Chinese Medicine principles for 'blood stasis', and formulate a comprehensive wellness plan. Provide the final output as a concise, friendly advice paragraph in Chinese.");
            } else {
                // Uses Flash Lite for fast responses
                text = await generateWellnessAdvice(prompt);
            }
            setAdvice(text);
        } catch (e) {
            setAdvice("系统繁忙，请稍后再试。");
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-[#F5F7F5] pt-20 font-sans">
            
            {/* 1. Hero Section */}
            <div className="relative h-[50vh] bg-xi-green overflow-hidden">
                <AIImage 
                  prompt="Selenium rich natural hot spring in a lush green forest in Enshi, steam rising, peaceful healing atmosphere, soft lighting" 
                  aspectRatio="16:9"
                  className="w-full h-full object-cover opacity-60" 
                  alt="Wellness Hero" 
                />
                <div className="absolute inset-0 bg-gradient-to-r from-xi-green/90 to-transparent flex items-center">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                        <div className="max-w-2xl text-white">
                            <div className="flex items-center space-x-2 mb-4 bg-white/20 backdrop-blur-md w-fit px-4 py-1 rounded-full">
                                <ShieldCheck size={18} className="text-white" />
                                <span className="text-sm tracking-widest font-medium">世界硒都 · 官方认证基地</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
                                科学补硒，<br/>文化养心。
                            </h1>
                            <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed">
                                依托全球罕见的独立硒矿床资源，融合土家中医智慧。<br/>
                                为您提供“外治内养”的全龄段生命疗愈方案。
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Science Section */}
            <div className="bg-white py-16 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="text-center mb-12">
                        <h2 className="text-3xl font-serif font-bold text-xi-dark mb-4">为什么是“硒”？</h2>
                        <p className="text-gray-500 text-lg">生命之火 · 抗癌之王 · 长寿元素</p>
                     </div>
                     <div className="grid md:grid-cols-3 gap-8">
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-xl">
                            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                                <ShieldCheck size={32}/>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">增强免疫力</h3>
                            <p className="text-gray-600 leading-relaxed">硒是人体免疫系统的重要“催化剂”，帮助中老年人构建身体防护墙。</p>
                        </div>
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-xl">
                            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
                                <HeartPulse size={32}/>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">心脑血管养护</h3>
                            <p className="text-gray-600 leading-relaxed">维持心血管系统正常结构和功能，科学补硒有益于调节血压与血脂。</p>
                        </div>
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-xl">
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                <Brain size={32}/>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">延缓衰老</h3>
                            <p className="text-gray-600 leading-relaxed">强效抗氧化剂，清除体内自由基，让身体机能保持年轻态。</p>
                        </div>
                     </div>
                </div>
            </div>

            {/* 3. Three-Pool System */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2">
                        <span className="text-xi-green font-bold tracking-widest text-sm uppercase mb-2 block">Selenium Spring Therapy</span>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-xi-dark mb-8">三池疗愈系统</h2>
                        <div className="space-y-8 relative">
                            {/* Vertical Line */}
                            <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gray-200"></div>

                            <div className="relative flex items-start group cursor-pointer">
                                <div className="w-12 h-12 rounded-full bg-white border-4 border-xi-green z-10 flex items-center justify-center text-xi-green font-bold text-lg shadow-sm group-hover:bg-xi-green group-hover:text-white transition-colors">1</div>
                                <div className="ml-6">
                                    <h3 className="text-xl font-bold text-xi-dark mb-2">净身 · 中温富硒汤</h3>
                                    <p className="text-gray-600">38℃-40℃。初入汤池，洗去凡尘浮躁，打开身体毛孔，促进微循环。</p>
                                </div>
                            </div>

                            <div className="relative flex items-start group cursor-pointer">
                                <div className="w-12 h-12 rounded-full bg-white border-4 border-xi-wood z-10 flex items-center justify-center text-xi-wood font-bold text-lg shadow-sm group-hover:bg-xi-wood group-hover:text-white transition-colors">2</div>
                                <div className="ml-6">
                                    <h3 className="text-xl font-bold text-xi-dark mb-2">静心 · 高温艾草汤</h3>
                                    <p className="text-gray-600">42℃。辅以恩施陈年艾叶，驱寒祛湿。闭目养神，感受汗水带走体内湿气。</p>
                                </div>
                            </div>

                            <div className="relative flex items-start group cursor-pointer">
                                <div className="w-12 h-12 rounded-full bg-white border-4 border-blue-400 z-10 flex items-center justify-center text-blue-400 font-bold text-lg shadow-sm group-hover:bg-blue-400 group-hover:text-white transition-colors">3</div>
                                <div className="ml-6">
                                    <h3 className="text-xl font-bold text-xi-dark mb-2">镜神 · 冷泉收敛</h3>
                                    <p className="text-gray-600">20℃。高山富硒冷泉瞬间收敛毛孔，锁住能量。神清气爽，如镜面般平静。</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-1/2">
                        <div className="grid grid-cols-2 gap-4">
                            <AIImage 
                              prompt="Close up detail of a natural selenium rich hot spring pool water, ripples, steam" 
                              aspectRatio="4:3"
                              className="rounded-2xl shadow-lg w-full h-64 object-cover transform translate-y-8" 
                              alt="Spring" 
                            />
                            <AIImage 
                              prompt="Person meditating in a quiet bamboo forest near Enshi, peaceful, back view, zen" 
                              aspectRatio="4:3"
                              className="rounded-2xl shadow-lg w-full h-64 object-cover" 
                              alt="Meditation" 
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. TCM & Diet */}
            <section className="bg-xi-light py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-serif font-bold text-xi-dark">内调 · 外治</h2>
                        <p className="text-gray-600 mt-4 text-lg">结合土家医药非遗与现代营养学</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Card 1: TCM */}
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-xi-sand hover:shadow-xl transition-shadow flex flex-col md:flex-row gap-6">
                            <div className="w-full md:w-1/3">
                                <AIImage 
                                  prompt="Traditional Chinese medicine therapy scene, acupuncture or moxibustion, warm lighting, professional" 
                                  aspectRatio="3:4"
                                  className="w-full h-48 object-cover rounded-lg" 
                                  alt="TCM" 
                                />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-3">
                                    <Activity className="text-xi-wood" size={24} />
                                    <h3 className="text-2xl font-serif font-bold text-xi-dark">中医硒疗</h3>
                                </div>
                                <p className="text-gray-600 mb-4 leading-relaxed">
                                    特聘老中医坐诊，提供“富硒艾灸”、“雷火神针”等非遗疗法。
                                    通过经络传导，将热能与药物渗透至脏腑，特别适合风湿关节痛与体寒人群。
                                </p>
                                <ul className="text-sm text-gray-500 space-y-2">
                                    <li className="flex items-center"><Check size={14} className="mr-2 text-xi-green"/> 个性化把脉问诊</li>
                                    <li className="flex items-center"><Check size={14} className="mr-2 text-xi-green"/> 土家草药热敷</li>
                                </ul>
                            </div>
                        </div>

                         {/* Card 2: Diet */}
                         <div className="bg-white rounded-2xl p-8 shadow-sm border border-xi-sand hover:shadow-xl transition-shadow flex flex-col md:flex-row gap-6">
                            <div className="w-full md:w-1/3">
                                <AIImage 
                                  prompt="Healthy selenium rich meal set, small potatoes, fish, vegetables, wooden tray, appetizing food photography" 
                                  aspectRatio="3:4"
                                  className="w-full h-48 object-cover rounded-lg" 
                                  alt="Diet" 
                                />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-3">
                                    <Utensils className="text-xi-green" size={24} />
                                    <h3 className="text-2xl font-serif font-bold text-xi-dark">富硒膳食</h3>
                                </div>
                                <p className="text-gray-600 mb-4 leading-relaxed">
                                    食材均采自基地自有富硒农场。小土豆、冷水鱼、高山蔬菜... 
                                    顺应节气，烹饪“低油、低盐、高营养”的养生餐，吃出健康。
                                </p>
                                <ul className="text-sm text-gray-500 space-y-2">
                                    <li className="flex items-center"><Check size={14} className="mr-2 text-xi-green"/> 每日营养指标公示</li>
                                    <li className="flex items-center"><Check size={14} className="mr-2 text-xi-green"/> 糖尿病/高血压专供餐</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Packages */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-16">
                    <h2 className="text-3xl font-serif font-bold text-xi-dark">康养旅居方案</h2>
                    <p className="text-gray-600 mt-4 text-lg">透明价格 · 纯净体验 · 无隐形消费</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {packages.map((pkg, idx) => (
                        <div key={idx} className={`relative bg-white rounded-2xl p-8 border transition-all duration-300 flex flex-col ${pkg.recommended ? 'border-xi-green shadow-xl scale-105 z-10' : 'border-gray-200 shadow-sm hover:shadow-lg'}`}>
                            {pkg.recommended && (
                                <div className="absolute top-0 inset-x-0 -mt-4 flex justify-center">
                                    <span className="bg-xi-green text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                                        店长推荐 · 最受欢迎
                                    </span>
                                </div>
                            )}
                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-xi-dark font-serif">{pkg.title}</h3>
                                <p className="text-gray-500 text-sm mt-2 h-10">{pkg.subtitle}</p>
                            </div>
                            <div className="mb-8 pb-8 border-b border-gray-100">
                                <span className="text-4xl font-bold text-xi-wood">{pkg.price}</span>
                                <span className="text-gray-400"> / {pkg.duration}</span>
                            </div>
                            <ul className="space-y-4 mb-8 flex-1">
                                {pkg.features.map((feat, fIdx) => (
                                    <li key={fIdx} className="flex items-start">
                                        <div className="bg-xi-green/10 p-1 rounded-full mr-3 mt-0.5">
                                            <Check size={12} className="text-xi-green" />
                                        </div>
                                        <span className="text-gray-700 text-sm">{feat}</span>
                                    </li>
                                ))}
                            </ul>
                            <button className={`w-full py-3 rounded-lg font-bold transition-colors ${pkg.recommended ? 'bg-xi-green text-white hover:bg-xi-green/90' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                                立即预订
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* 6. AI Advisor Section */}
            <section className="bg-xi-dark py-16 text-white mt-12">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-6 text-xi-green">
                        <Sparkles size={32} />
                    </div>
                    <h2 className="text-3xl font-serif font-bold mb-4">数字中医 · 智能顾问</h2>
                    
                    {/* Deep Thinking Toggle */}
                    <div className="flex items-center justify-center space-x-3 mb-6">
                         <span className={`text-sm ${!thinkingMode ? 'text-white font-bold' : 'text-gray-500'}`}>快速响应 (Flash Lite)</span>
                         <button onClick={() => setThinkingMode(!thinkingMode)}>
                             {thinkingMode ? <ToggleRight size={40} className="text-xi-green"/> : <ToggleLeft size={40} className="text-gray-500"/>}
                         </button>
                         <span className={`text-sm ${thinkingMode ? 'text-xi-green font-bold' : 'text-gray-500'}`}>深度思考模式 (Pro)</span>
                    </div>

                    <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                        {thinkingMode 
                         ? "启用 Gemini 3 Pro 深度推理模型，提供更全面、符合中医理论体系的定制化诊疗建议。" 
                         : "不确定哪种方案适合您？基于 Google Gemini 知识库，为您提供个性化的饮食与起居建议。"}
                    </p>
                    
                    <div className="bg-white/5 rounded-2xl p-8 backdrop-blur-sm border border-white/10 text-left">
                        <div className="min-h-[100px] mb-6 text-lg font-light leading-relaxed text-gray-200 whitespace-pre-line">
                            {loading ? (
                                <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-2">
                                    <span className="animate-pulse">{thinkingMode ? "正在深度推演中医辩证逻辑..." : "正在把脉分析..."}</span>
                                    {thinkingMode && <span className="text-xs text-xi-green">Thinking Budget: 32k tokens</span>}
                                </div>
                            ) : (
                                advice ? advice : "点击下方按钮，获取今日份的老年人心脑血管养护建议。"
                            )}
                        </div>
                        <div className="text-center">
                            <button 
                                onClick={getAdvice}
                                disabled={loading}
                                className="bg-xi-green text-white px-8 py-3 rounded-full hover:bg-opacity-90 transition-all font-bold shadow-lg shadow-xi-green/20"
                            >
                                {loading ? '分析中...' : '咨询 AI 专家'}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Wellness;