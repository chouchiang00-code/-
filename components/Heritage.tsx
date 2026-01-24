import React from 'react';
import { ICHItem } from '../types';
import { Box, Layers, Play, ChevronRight, ScanLine, Database, Glasses } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AIImage } from './AIImage';

const ichData: (ICHItem & { prompt: string })[] = [
  {
    id: '1',
    title: '土家织锦 (西兰卡普)',
    description: '中国五大织锦之一，色彩艳丽，图案古朴，承载着土家族的历史记忆与民族情感。',
    image: '',
    prompt: 'Xilankapu brocade fabric texture, colorful geometric patterns, traditional craft, close up, high quality',
    master: '田大师 · 国家级传承人',
    tag: '传统技艺'
  },
  {
    id: '2',
    title: '恩施玉露制作技艺',
    description: '中国传统蒸青针形绿茶的典型代表，形如松针，汤色清澈，富含硒元素。',
    image: '',
    prompt: 'Enshi Yulu green tea brewing in a glass cup, pine needle shape tea leaves, clear green liquid, zen atmosphere',
    master: '张大师 · 省级传承人',
    tag: '传统制茶'
  },
  {
    id: '3',
    title: '土家摆手舞',
    description: '土家族古老的传统舞蹈，再现了土家先民生产、生活和战斗的场面。',
    image: '',
    prompt: 'Group of people performing Tujia Baishou dance in traditional clothing, outdoors, festive motion, blurred background',
    master: '李大师 · 市级传承人',
    tag: '民俗舞蹈'
  },
  {
    id: '4',
    title: '苗族银饰锻制技艺',
    description: '以大、重、多为美，工艺流程复杂，纹样丰富，展现了苗族独特的审美观。',
    image: '',
    prompt: 'Miao silver headdress and jewelry, shiny silver, intricate details, traditional craftsmanship, close up',
    master: '王大师 · 市级传承人',
    tag: '传统技艺'
  },
  {
    id: '5',
    title: '土家吊脚楼营造',
    description: '依山而建，飞檐翘角，是土家族人与自然和谐共生的建筑智慧结晶。',
    image: '',
    prompt: 'Traditional Tujia Stilt House (Diaojiaolou) wooden architecture, mountains in background, scenic view',
    master: '刘大师 · 省级传承人',
    tag: '传统建筑'
  },
  {
    id: '6',
    title: '南剧',
    description: '恩施地区的地方戏曲剧种，唱腔高亢婉转，表演质朴生动。',
    image: '',
    prompt: 'Chinese opera performer in traditional makeup and costume, Nanju opera style, dramatic lighting',
    master: '陈大师 · 县级传承人',
    tag: '传统戏剧'
  }
];

const Heritage: React.FC = () => {
  return (
    <div className="bg-[#FDFCF8] min-h-screen">
      
      {/* 1. Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0 bg-xi-dark">
            <AIImage 
                prompt="Interior of a modern museum displaying traditional chinese crafts, dramatic lighting, moody atmosphere"
                aspectRatio="16:9"
                className="w-full h-full object-cover opacity-40 grayscale"
                alt="Heritage Hero"
            />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <span className="text-xi-sand/60 tracking-[0.3em] uppercase text-sm mb-4 border-b border-xi-sand/20 pb-2">Intangible Cultural Heritage</span>
            <h1 className="text-5xl md:text-7xl font-serif text-white font-bold mb-6 tracking-wide">
                薪火 · 传承
            </h1>
            <p className="max-w-xl text-gray-300 font-light leading-relaxed text-lg">
                这是一场关于时间的艺术。我们记录的不仅是技艺，更是民族的记忆与灵魂。
            </p>
        </div>
      </div>

      {/* 2. Spotlight */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Left: Visuals */}
            <div className="lg:w-1/2 relative">
                <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl border-4 border-white/50">
                    <AIImage 
                      prompt="High detailed close up of Xilankapu traditional pattern, 48 hooks design, red and blue threads, macro photography"
                      aspectRatio="4:3"
                      className="w-full h-auto object-cover" 
                      alt="Spotlight"
                    />
                </div>
                {/* Decorative Elements */}
                <div className="absolute top-10 -left-10 w-full h-full border border-xi-wood/20 -z-0 hidden lg:block"></div>
                <div className="absolute -bottom-10 -right-10 bg-xi-light p-6 shadow-xl max-w-xs z-20 hidden lg:block border border-gray-100">
                    <h4 className="font-serif font-bold text-xi-dark mb-2">经典纹样：四十八勾</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">
                        土家织锦中最具代表性的几何纹样，象征着生生不息与家族繁衍。蓝色代表天空，红色代表热情。
                    </p>
                </div>
            </div>

            {/* Right: Narrative */}
            <div className="lg:w-1/2">
                <div className="inline-block px-3 py-1 bg-xi-red/10 text-xi-red text-xs font-bold tracking-widest mb-6 rounded-sm">
                    国家级非物质文化遗产 | No. 001
                </div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-xi-dark mb-8">
                    土家织锦<br/>
                    <span className="text-2xl text-xi-wood italic">西兰卡普 (Xilankapu)</span>
                </h2>
                <div className="prose prose-lg text-gray-600 font-light mb-10">
                    <p>
                        “西兰”是铺盖，“卡普”是花。西兰卡普，即土家人的“花铺盖”。
                        它以丝、棉、麻为原料，采用“通经断纬”的古老技法反面挑织而成。
                    </p>
                    <p>
                        每一寸锦面，都需要织女数万次的穿梭。其色彩热烈狂放，图案多取材于生活，如“老鼠娶亲”、“喜鹊闹梅”，
                        被誉为“高度浓缩的土家文化”。
                    </p>
                </div>
                
                <div className="grid grid-cols-2 gap-8 border-t border-gray-200 pt-8 mb-8">
                    <div>
                        <div className="text-3xl font-serif font-bold text-xi-dark mb-1">2006</div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider">入选首批国家级名录</div>
                    </div>
                    <div>
                        <div className="text-3xl font-serif font-bold text-xi-dark mb-1">400+</div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider">流传经典纹样</div>
                    </div>
                </div>

                <Link to="/archive" className="group flex items-center text-xi-dark font-medium border-b-2 border-xi-dark pb-1 hover:text-xi-green hover:border-xi-green transition-all w-fit">
                    进入数字藏品库 <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"/>
                </Link>
            </div>
        </div>
      </section>

      {/* 3. Inheritors */}
      <section className="bg-xi-dark text-white py-24 relative overflow-hidden">
         {/* Background Texture */}
         <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")'}}></div>
         
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">守艺人</h2>
                <p className="text-gray-400 font-light max-w-2xl mx-auto">
                    技艺是活态的，因为它流淌在人的血液里。
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="relative">
                    <AIImage 
                      prompt="Portrait of an old wise chinese master craftsman in traditional clothing, looking at a loom, dramatic lighting, black and white photography style"
                      aspectRatio="3:4"
                      className="w-full h-[500px] object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" 
                      alt="Master"
                    />
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-8">
                         <div className="flex items-center gap-4">
                             <div className="bg-white/20 backdrop-blur p-2 rounded-full">
                                <Play size={24} fill="white" className="text-white" />
                             </div>
                             <span className="text-sm font-light tracking-widest">观看访谈纪录片</span>
                         </div>
                    </div>
                </div>
                
                <div className="space-y-8">
                    <div>
                        <h3 className="text-3xl font-serif font-bold mb-2">田大师</h3>
                        <p className="text-xi-green text-sm tracking-widest uppercase mb-4">国家级非遗传承人 · 土家织锦</p>
                        <blockquote className="text-xl font-light text-gray-300 italic border-l-2 border-xi-green pl-6 py-2 mb-6">
                            "织锦不仅是织布，更是在编织时间。我这一辈子，就只做这一件事，把它做透，传下去。"
                        </blockquote>
                        <p className="text-gray-400 leading-relaxed">
                            田氏家族织锦技艺已传承五代。从6岁起随母习艺，田大师不仅熟练掌握传统技法，
                            更致力于整理失传纹样。她走遍恩施八县市，收集了近百种古老纹样残片，并将其数字化复原。
                        </p>
                    </div>

                    <div className="bg-white/5 p-6 rounded-lg border border-white/10">
                        <h4 className="font-serif font-bold mb-4 flex items-center">
                            <Layers size={18} className="mr-2 text-xi-wood" /> 传承谱系
                        </h4>
                        <div className="flex items-center justify-between text-sm text-gray-400">
                            <div className="text-center">
                                <div className="w-2 h-2 bg-xi-wood rounded-full mx-auto mb-2"></div>
                                第一代<br/>田氏先祖
                            </div>
                            <div className="h-[1px] bg-white/20 flex-1 mx-2"></div>
                            <div className="text-center">
                                <div className="w-2 h-2 bg-xi-wood rounded-full mx-auto mb-2"></div>
                                第三代<br/>祖母
                            </div>
                            <div className="h-[1px] bg-white/20 flex-1 mx-2"></div>
                            <div className="text-center text-white font-bold">
                                <div className="w-3 h-3 bg-xi-green rounded-full mx-auto mb-2 animate-pulse"></div>
                                第五代<br/>田大师
                            </div>
                            <div className="h-[1px] bg-white/20 flex-1 mx-2"></div>
                            <div className="text-center">
                                <div className="w-2 h-2 bg-gray-600 rounded-full mx-auto mb-2"></div>
                                新生代<br/>研学学徒
                            </div>
                        </div>
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* 4. Digital Preservation */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                    <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-2 block">Digital Preservation</span>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-xi-dark">数字记忆工程</h2>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Cards remain same content, no images to replace inside cards */}
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 group hover:border-blue-200 transition-colors">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <ScanLine size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-xi-dark mb-3 font-serif">高精度采集</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        利用激光扫描与摄影测量技术，对非遗实物（如织锦、银饰、吊脚楼）进行微米级三维建模，永久保存其形态数据。
                    </p>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 group hover:border-blue-200 transition-colors">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <Database size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-xi-dark mb-3 font-serif">纹样基因库</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        构建土家族、苗族纹样矢量数据库。通过 AI 标注，解析每一个纹样背后的文化寓意，供设计师与研究者调用。
                    </p>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 group hover:border-blue-200 transition-colors">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <Glasses size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-xi-dark mb-3 font-serif">全息交互体验</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        戴上 VR 眼镜，身临其境地走进百年前的土司城，或在 AR 中亲自体验织锦的经纬穿梭，让历史触手可及。
                    </p>
                </div>
            </div>
            
            <Link to="/archive" className="mt-12 block rounded-2xl overflow-hidden relative h-64 bg-xi-dark group cursor-pointer">
                <AIImage 
                    prompt="Futuristic holographic interface displaying 3D digital artifacts of cultural heritage, dark blue tech style"
                    aspectRatio="16:9"
                    className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" 
                    alt="Archive"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                     <div className="border border-white/30 bg-white/10 backdrop-blur-md px-8 py-4 rounded-full flex items-center text-white group-hover:bg-white group-hover:text-xi-dark transition-all duration-300">
                        <Box className="mr-3" size={20}/>
                        <span className="font-medium tracking-wide">浏览非遗 3D 数字藏品库</span>
                     </div>
                </div>
            </Link>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-xi-dark mb-4">非遗图谱</h2>
            <div className="w-20 h-1 bg-xi-wood mx-auto"></div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
          {ichData.map((item) => (
            <div key={item.id} className="group relative bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
              <div className="relative h-72 overflow-hidden">
                 <AIImage 
                    prompt={item.prompt}
                    aspectRatio="4:3"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt={item.title}
                 />
                 <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-xi-dark text-xs font-bold px-3 py-1 tracking-widest uppercase">
                    {item.tag}
                 </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-xl font-bold text-xi-dark font-serif mb-3 group-hover:text-xi-wood transition-colors">{item.title}</h3>
                <p className="text-xs text-gray-400 mb-4 uppercase tracking-wider">传承人：{item.master}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3 font-light">
                  {item.description}
                </p>
                <button className="text-xi-wood text-xs font-bold uppercase tracking-widest hover:text-xi-green transition-colors flex items-center">
                  Read More <ChevronRight size={14} className="ml-1"/>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Heritage;