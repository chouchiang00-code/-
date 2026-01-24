import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, PlayCircle, Mountain, Sparkles, Users, ArrowRight, Flower, GraduationCap, Heart, Drama } from 'lucide-react';
import { AIImage } from './AIImage';

const HomeLanding: React.FC = () => {
  return (
    <div className="bg-xi-light">
      
      {/* 1. 顶部沉浸式 Banner (Immersive Hero) */}
      <section className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <AIImage 
            prompt="Panoramic landscape of Enshi Grand Canyon in China, misty mountains, lush green forests, river flowing, cinematic lighting, photorealistic 8k" 
            aspectRatio="16:9"
            className="w-full h-full object-cover opacity-90"
            alt="恩施山城全景"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto mt-16">
          <div className="mb-6 inline-flex items-center space-x-2 border border-white/30 bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-xi-green rounded-full animate-pulse"></span>
            <span className="text-xs tracking-widest uppercase font-medium">Digital Heritage & Wellness Platform</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight tracking-tight mb-8 drop-shadow-lg">
            <span className="block mb-2">传非遗之技</span>
            <span className="block mb-2 text-xi-sand/90">养身心之本</span>
            <span className="block">续民族之魂</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl font-light text-gray-200 mb-12 tracking-wide leading-relaxed">
            在世界硒都的山水间，我们以数字科技重塑非遗记忆。
            <br className="hidden md:block"/>
            一场跨越千年的对话，一次身心归零的疗愈之旅。
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/heritage" className="group relative px-8 py-4 bg-xi-green text-white rounded-sm font-medium overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(44,95,45,0.6)]">
              <span className="relative z-10 flex items-center">
                探寻非遗 <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <button className="flex items-center space-x-3 text-white hover:text-xi-green transition-colors group">
              <PlayCircle size={48} strokeWidth={1} className="group-hover:scale-110 transition-transform"/>
              <span className="text-sm tracking-widest font-light text-left">
                观看纪录片<br/>
                <span className="font-serif italic text-xs opacity-70">The Soul of Selenium</span>
              </span>
            </button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent mx-auto"></div>
        </div>
      </section>

      {/* 2. 平台使命模块 (Mission & Vision) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-xi-wood/20">
          
          <div className="px-4 py-4">
            <div className="w-12 h-12 bg-xi-light border border-xi-wood/30 rounded-full flex items-center justify-center text-xi-wood mb-6 mx-auto md:mx-0">
              <Sparkles size={20} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-xi-dark mb-4">为何数字化？</h3>
            <p className="text-gray-600 font-light leading-relaxed">
              古老的技艺不应只封存在博物馆。通过高保真3D扫描与AI生成技术，我们将西兰卡普的经纬与吊脚楼的榫卯永久留存，让非遗在数字世界“活”起来。
            </p>
          </div>

          <div className="px-4 py-4">
            <div className="w-12 h-12 bg-xi-light border border-xi-wood/30 rounded-full flex items-center justify-center text-xi-wood mb-6 mx-auto md:mx-0">
              <Mountain size={20} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-xi-dark mb-4">硒养的价值</h3>
            <p className="text-gray-600 font-light leading-relaxed">
              恩施拥有全球罕见的独立硒矿床。富硒土壤孕育的茶与食材，结合土家族传统的自然疗法，构建了独特的“外治内养”康养体系。
            </p>
          </div>

          <div className="px-4 py-4">
            <div className="w-12 h-12 bg-xi-light border border-xi-wood/30 rounded-full flex items-center justify-center text-xi-wood mb-6 mx-auto md:mx-0">
              <Flower size={20} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-xi-dark mb-4">融合创新</h3>
            <p className="text-gray-600 font-light leading-relaxed">
              打破边界。我们将“非遗研学”植入“康养旅居”，让您在体验织锦、制茶的过程中，既修习了技艺，又治愈了身心。
            </p>
          </div>

        </div>
      </section>

      {/* 3. 核心板块入口 (Core Pillars) */}
      <section className="bg-xi-dark text-xi-light py-24">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4">
            <div>
              <span className="text-xi-green uppercase tracking-[0.2em] text-sm font-bold">Discover</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4">四大核心业态</h2>
            </div>
            <div className="hidden md:block w-32 h-[1px] bg-xi-light/30 mb-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-auto lg:h-[600px]">
            
            {/* Card 1: Heritage */}
            <Link to="/heritage" className="group relative overflow-hidden h-[400px] lg:h-full border border-white/10 rounded-sm">
              <AIImage 
                prompt="Traditional Miao ethnic silver jewelry necklace, intricate details, shiny silver, dark background, museum lighting"
                aspectRatio="3:4"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
                alt="Heritage" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-xi-green text-xs font-bold tracking-widest uppercase mb-2 block">01</span>
                <h3 className="text-3xl font-serif font-bold mb-3">非遗传承</h3>
                <p className="text-gray-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-500 line-clamp-2">
                  数字化织锦、银饰与建筑技艺，见证匠心。
                </p>
              </div>
            </Link>

            {/* Card 2: Study */}
            <Link to="/study" className="group relative overflow-hidden h-[400px] lg:h-full border border-white/10 rounded-sm">
              <AIImage 
                prompt="Close up of hands weaving colorful Tujia brocade on a wooden loom, traditional craft, warm atmosphere"
                aspectRatio="3:4"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
                alt="Study" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-xi-green text-xs font-bold tracking-widest uppercase mb-2 block">02</span>
                <h3 className="text-3xl font-serif font-bold mb-3">非遗研学</h3>
                <p className="text-gray-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-500 line-clamp-2">
                  亲子与专业进修，亲手触摸历史的温度。
                </p>
              </div>
            </Link>

            {/* Card 3: Performance */}
            <Link to="/performance" className="group relative overflow-hidden h-[400px] lg:h-full border border-white/10 rounded-sm">
              <AIImage 
                prompt="Outdoor stage performance at night with dramatic lighting, actors in traditional costumes, water reflection"
                aspectRatio="3:4"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
                alt="Performance" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-xi-green text-xs font-bold tracking-widest uppercase mb-2 block">03</span>
                <h3 className="text-3xl font-serif font-bold mb-3">沉浸演艺</h3>
                <p className="text-gray-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-500 line-clamp-2">
                  《廪君寻硒记》大型实景剧，重现土司传奇。
                </p>
              </div>
            </Link>

            {/* Card 4: Wellness Products */}
            <Link to="/shop" className="group relative overflow-hidden h-[400px] lg:h-full border border-white/10 rounded-sm">
              <AIImage 
                prompt="Traditional chinese tea set with green tea, bamboo background, peaceful zen atmosphere, high quality product photography"
                aspectRatio="3:4"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
                alt="Shop" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-xi-green text-xs font-bold tracking-widest uppercase mb-2 block">04</span>
                <h3 className="text-3xl font-serif font-bold mb-3">富硒康养</h3>
                <p className="text-gray-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-500 line-clamp-2">
                  可以带走的健康，富硒茶、药膳与文创产品。
                </p>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* 4. 特色体验展示 (Featured Experiences) - Z-Pattern */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {/* Feature 1 */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 relative group">
              <div className="absolute -inset-4 bg-xi-wood/10 rounded-tr-[4rem] -z-10 group-hover:bg-xi-wood/20 transition-colors duration-500"></div>
              <AIImage 
                prompt="Master teaching student how to weave on a traditional loom, warm sunlight, cultural heritage workshop"
                aspectRatio="4:3"
                className="rounded-lg shadow-xl w-full object-cover" 
                alt="Brocade Workshop"
              />
            </div>
            <div className="lg:w-1/2">
              <span className="text-xi-red font-bold tracking-widest text-xs uppercase mb-2 block">Workshop</span>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-xi-dark mb-6">西兰卡普织造工坊</h3>
              <p className="text-lg text-gray-600 font-light mb-8 leading-relaxed">
                在这里，时间是慢的。坐在古老的木质织机前，听梭子穿梭的声音。
                我们在传承人手把手的指导下，将五彩丝线编织成寓意吉祥的“土家之花”。这不仅是技艺的学习，更是耐心的修行。
              </p>
              <Link to="/study" className="text-xi-wood font-medium flex items-center hover:underline">
                预约体验课程 <ArrowRight size={18} className="ml-2"/>
              </Link>
            </div>
          </div>

          {/* Feature 2 (Reversed) */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 relative group">
               <div className="absolute -inset-4 bg-xi-green/10 rounded-bl-[4rem] -z-10 group-hover:bg-xi-green/20 transition-colors duration-500"></div>
               <AIImage 
                prompt="Natural hot spring pool in a forest setting, steam rising, peaceful and relaxing, nature wellness"
                aspectRatio="4:3"
                className="rounded-lg shadow-xl w-full object-cover" 
                alt="Selenium Spring"
               />
            </div>
            <div className="lg:w-1/2">
              <span className="text-xi-green font-bold tracking-widest text-xs uppercase mb-2 block">Therapy</span>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-xi-dark mb-6">硒泉疗愈 · 三池系统</h3>
              <p className="text-lg text-gray-600 font-light mb-8 leading-relaxed">
                引入珍稀高山富硒冷泉与热泉，独创“净身、静心、镜神”三池疗愈系统。
                配合恩施玉露茶浴与艾草熏蒸，让富硒矿物质深层滋养肌肤，缓解都市焦虑。
              </p>
              <Link to="/wellness" className="text-xi-green font-medium flex items-center hover:underline">
                查看疗愈套餐 <ArrowRight size={18} className="ml-2"/>
              </Link>
            </div>
          </div>
          
           {/* Feature 3 */}
           <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 relative group">
              <div className="absolute -inset-4 bg-blue-50 rounded-tr-[4rem] -z-10 group-hover:bg-blue-100 transition-colors duration-500"></div>
              <AIImage 
                prompt="Futuristic digital art gallery displaying traditional cultural patterns, glowing holograms, high tech museum"
                aspectRatio="4:3"
                className="rounded-lg shadow-xl w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                alt="AI Design"
              />
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold rounded shadow">Gemini Pro Vision</div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-2 block">Innovation</span>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-xi-dark mb-6">AI 非遗创意工坊</h3>
              <p className="text-lg text-gray-600 font-light mb-8 leading-relaxed">
                当古老图腾遇上生成式人工智能。输入您的情感描述或梦境，
                AI 将提取非遗美学元素，为您定制独一无二的数字艺术品，甚至可以直接定制为实体丝巾或文创周边。
              </p>
              <Link to="/digital" className="text-blue-600 font-medium flex items-center hover:underline">
                立即尝试 AI 设计 <Sparkles size={18} className="ml-2"/>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 5. 用户人群入口 (Pathways) */}
      <section className="bg-white py-24 border-t border-xi-sand/30">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-xi-dark">为您定制的旅程</h2>
          <p className="text-gray-500 mt-4 font-light">无论您是谁，都能在这里找到心灵的栖息地</p>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <GraduationCap size={32}/>, title: "研学人群", desc: "学校社团 · 技能进修", link: "/study" },
            { icon: <Heart size={32}/>, title: "康养人群", desc: "银发族 · 亚健康调理", link: "/wellness" },
            { icon: <Users size={32}/>, title: "亲子家庭", desc: "寓教于乐 · 周末度假", link: "/study" },
            { icon: <Drama size={32}/>, title: "文化爱好者", desc: "深度人文 · 摄影采风", link: "/heritage" },
          ].map((item, idx) => (
             <Link key={idx} to={item.link} className="flex flex-col items-center p-8 bg-xi-light rounded-xl border border-transparent hover:border-xi-green hover:shadow-lg transition-all duration-300 group">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-xi-wood mb-4 group-hover:bg-xi-green group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold font-serif text-xi-dark mb-2">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.desc}</p>
             </Link>
          ))}
        </div>
      </section>

      {/* 6. 品牌背书 (Endorsement) */}
      <section className="bg-xi-dark text-white/50 py-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
           {/* Mock Logos - In real app, use SVG images */}
           <div className="text-xl font-serif font-bold border-2 border-current p-2">国家非遗保护中心</div>
           <div className="text-xl font-serif font-bold border-2 border-current p-2">世界硒都研究院</div>
           <div className="text-xl font-serif font-bold border-2 border-current p-2">中国康养旅游协会</div>
           <div className="text-xl font-serif font-bold border-2 border-current p-2">湖北美术学院</div>
        </div>
        <div className="text-center mt-12 text-sm font-light tracking-widest">
           — 政策支持 · 大师领衔 · 院校合作 —
        </div>
      </section>

    </div>
  );
};

export default HomeLanding;