import React from 'react';
import { Ticket, Calendar, MapPin, Clock, Music, Flame, Users, Wine, ShoppingBag, Star, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AIImage } from './AIImage';

interface Act {
  id: number;
  title: string;
  subtitle: string;
  desc: string;
  image: string; // Deprecated
  prompt: string;
}

const acts: Act[] = [
  {
    id: 1,
    title: "第一幕：混沌·起源",
    subtitle: "The Origin",
    desc: "清江水畔，迷雾缭绕。廪君降世，带领巴人部落在蛮荒中寻找生存的希望。巨型水幕投影重现上古洪荒。",
    image: "",
    prompt: "Mythical ancient tribe chief born from the river mist, ethereal atmosphere, cinematic lighting, epic fantasy style"
  },
  {
    id: 2,
    title: "第二幕：女神·情劫",
    subtitle: "The Goddess",
    desc: "遭遇盐水女神的阻拦与爱慕。并在“盐”与“硒”的抉择中，演绎一场凄美绝伦的空中威亚双人舞。",
    image: "",
    prompt: "Two dancers performing aerial silk dance, one male one female goddess, dramatic lighting, romantic and tragic"
  },
  {
    id: 3,
    title: "第三幕：寻硒·神迹",
    subtitle: "The Discovery",
    desc: "廪君射日，驱散迷雾。在深山溶洞中发现发光的“硒泉”。激光与全息投影打造奇幻的地下矿宫。",
    image: "",
    prompt: "A hero shooting an arrow at the sun in a mystical cave with glowing crystals and water, laser effects, fantasy"
  },
  {
    id: 4,
    title: "第四幕：共生·繁衍",
    subtitle: "The Symbiosis",
    desc: "巴人定居，种植富硒茶粮。吊脚楼拔地而起，三百名演员还原土家织锦、打糍粑的盛大劳作场景。",
    image: "",
    prompt: "Large group of people in traditional clothes working in a village with stilt houses, festive atmosphere, vibrant colors"
  },
  {
    id: 5,
    title: "第五幕：薪火·狂欢",
    subtitle: "The Celebration",
    desc: "篝火燃起，摆手舞动。全场观众与演员共舞，从历史走回现代，感受非遗的生生不息。",
    image: "",
    prompt: "Huge bonfire at night with hundreds of people dancing in circles, sparks flying, joyous celebration"
  }
];

const Performance: React.FC = () => {
  const { addToCart } = useCart();

  const handleBookTicket = (ticketName: string, price: number) => {
     addToCart({
         id: `ticket-${Date.now()}`,
         title: `演出票：${ticketName}`,
         price: price,
         type: 'ticket'
     });
     alert(`已添加一张 ${ticketName} 到购物车`);
  };

  return (
    <div className="min-h-screen bg-xi-dark text-xi-sand font-serif overflow-x-hidden">
       
       {/* 1. Hero Section: Cinematic Poster Style - Visual Spec: Linjun Mythical Figure */}
       <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
          {/* Background Video Placeholder */}
          <div className="absolute inset-0 z-0">
             <AIImage 
               prompt="Linjun Mythical Figure standing on a cliff overlooking Enshi Grand Canyon Mist, Epic Theatrical Poster style, dark and red theme" 
               aspectRatio="16:9"
               className="w-full h-full object-cover opacity-60" 
             />
             <div className="absolute inset-0 bg-gradient-to-t from-xi-dark via-xi-dark/50 to-transparent"></div>
             <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-xi-dark"></div>
          </div>
          
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
             <div className="inline-block border border-xi-red/50 bg-xi-red/10 text-xi-red px-4 py-1 mb-6 tracking-[0.5em] text-sm font-sans uppercase backdrop-blur-sm">
                Large-scale Immersive Theatre
             </div>
             <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-wider drop-shadow-2xl">
                廪君<span className="text-xi-red">寻硒</span>记
             </h1>
             <p className="text-xl md:text-2xl text-gray-300 font-light tracking-widest mb-12">
                以山水为幕 · 借天地为台 · 溯巴人祖源
             </p>
             
             <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <button 
                    onClick={() => document.getElementById('tickets')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-xi-red text-white px-10 py-4 rounded-sm hover:bg-red-700 transition-all font-sans font-bold tracking-widest shadow-[0_0_30px_rgba(200,60,35,0.4)]"
                >
                   立即选座购票
                </button>
                <div className="flex items-center text-sm text-gray-400 font-sans">
                   <Clock size={16} className="mr-2"/> 每晚 20:00 开演
                   <span className="mx-4">|</span>
                   <MapPin size={16} className="mr-2"/> 恩施大峡谷 · 实景剧场
                </div>
             </div>

             <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
                <ChevronDown size={32} />
             </div>
          </div>
       </div>

       {/* 2. Worldview Introduction */}
       <section className="py-24 relative">
          <div className="max-w-5xl mx-auto px-6 text-center">
             <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white"><span className="text-xi-red">剧情</span> · 世界观</h2>
             <p className="text-lg md:text-xl leading-relaxed text-gray-400 font-light mb-12 max-w-3xl mx-auto">
                这不仅仅是一场演出，更是一次穿越四千年的灵魂对话。
                <br/><br/>
                故事取材于土家族最古老的《廪君传说》。我们运用现代光影科技，重构了那段人神共存的蛮荒岁月。
                在这里，您将目睹先祖廪君如何化身为白虎，战胜盐水女神的柔情羁绊，
                在绝境中寻得“生命之光”（硒），繁衍出坚韧不拔的土家民族。
             </p>
             <div className="grid grid-cols-3 gap-4 md:gap-12 text-center font-sans text-sm text-gray-500 uppercase tracking-widest border-t border-white/10 pt-12">
                <div>
                   <div className="text-3xl text-white font-serif mb-2">360°</div>
                   沉浸式旋转舞台
                </div>
                <div>
                   <div className="text-3xl text-white font-serif mb-2">600+</div>
                   演职人员阵容
                </div>
                <div>
                   <div className="text-3xl text-white font-serif mb-2">4D</div>
                   山水实景特效
                </div>
             </div>
          </div>
       </section>

       {/* 3. Five Acts Visualization (Vertical Scroll) */}
       <section className="py-24 bg-black/30 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-20">
                <h2 className="text-4xl font-bold text-white mb-2">五幕 · 史诗</h2>
                <div className="w-1 h-20 bg-gradient-to-b from-xi-red to-transparent mx-auto mt-8"></div>
             </div>

             <div className="space-y-32">
                {acts.map((act, index) => (
                   <div key={act.id} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 group`}>
                      {/* Image Side */}
                      <div className="md:w-1/2 relative">
                         <div className="absolute inset-0 bg-xi-red/20 transform translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
                         <AIImage prompt={act.prompt} aspectRatio="4:3" className="w-full shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700" />
                         <div className="absolute top-0 right-0 bg-black/80 text-white px-4 py-2 font-sans font-bold text-xl">
                            0{act.id}
                         </div>
                      </div>
                      
                      {/* Text Side */}
                      <div className="md:w-1/2 text-center md:text-left">
                         <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{act.title}</h3>
                         <p className="text-xi-red text-sm tracking-[0.3em] uppercase mb-6 font-sans">{act.subtitle}</p>
                         <p className="text-gray-400 text-lg leading-relaxed font-light">
                            {act.desc}
                         </p>
                      </div>
                   </div>
                ))}
             </div>
          </div>
       </section>

       {/* 4. Interaction Guide */}
       <section className="py-24 bg-gradient-to-b from-xi-dark to-[#1a0f0f]">
          <div className="max-w-6xl mx-auto px-4 text-center">
             <h2 className="text-3xl font-bold text-white mb-16">您，也是剧中人</h2>
             
             <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white/5 p-8 rounded-lg border border-white/10 hover:border-xi-red/50 transition-colors group">
                   <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6 group-hover:text-xi-red transition-colors">
                      <Users size={32} />
                   </div>
                   <h4 className="text-xl font-bold mb-4">换装入戏</h4>
                   <p className="text-gray-400 font-light text-sm">
                      入场前领取土家传统服饰（西兰卡普披肩），获得专属部落身份牌，根据身份参与不同剧情分支。
                   </p>
                </div>

                <div className="bg-white/5 p-8 rounded-lg border border-white/10 hover:border-xi-red/50 transition-colors group">
                   <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6 group-hover:text-xi-red transition-colors">
                      <Wine size={32} />
                   </div>
                   <h4 className="text-xl font-bold mb-4">摔碗敬酒</h4>
                   <p className="text-gray-400 font-light text-sm">
                      在第四幕长桌宴环节，体验土家族最豪迈的“摔碗酒”，喝下富硒糯米酒，摔碎陶碗岁岁平安。
                   </p>
                </div>

                <div className="bg-white/5 p-8 rounded-lg border border-white/10 hover:border-xi-red/50 transition-colors group">
                   <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6 group-hover:text-xi-red transition-colors">
                      <Flame size={32} />
                   </div>
                   <h4 className="text-xl font-bold mb-4">篝火狂欢</h4>
                   <p className="text-gray-400 font-light text-sm">
                      尾声不再是谢幕，而是狂欢的开始。所有观众步入舞台中央，围着篝火跳起摆手舞。
                   </p>
                </div>
             </div>
          </div>
       </section>

       {/* 5. Ticketing & Schedule */}
       <section id="tickets" className="py-24 px-4 bg-xi-light text-xi-dark font-sans">
          <div className="max-w-6xl mx-auto">
             <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">演出票务</h2>
                <p className="text-gray-600">座位有限，建议提前3天预订</p>
             </div>

             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Standard Ticket */}
                <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-xl transition-shadow relative overflow-hidden flex flex-col">
                   <h3 className="text-2xl font-bold text-gray-900 mb-2">普通观演席</h3>
                   <div className="text-4xl font-bold text-xi-wood mb-6">¥198</div>
                   <ul className="space-y-3 mb-8 text-gray-600 text-sm flex-grow">
                      <li className="flex items-center"><Ticket size={16} className="mr-2 text-gray-400"/> A/B区 标准坐席</li>
                      <li className="flex items-center"><Star size={16} className="mr-2 text-gray-400"/> 包含往返摆渡车</li>
                      <li className="flex items-center"><Calendar size={16} className="mr-2 text-gray-400"/> 改签需提前24小时</li>
                   </ul>
                   <button 
                        onClick={() => handleBookTicket('普通观演席', 198)}
                        className="w-full py-3 border-2 border-xi-wood text-xi-wood font-bold rounded-lg hover:bg-xi-wood hover:text-white transition-colors"
                   >
                      预订
                   </button>
                </div>

                {/* VIP Ticket */}
                <div className="bg-xi-dark text-white rounded-xl p-8 shadow-2xl transform md:-translate-y-4 relative overflow-hidden border border-xi-green/30 flex flex-col">
                   <div className="absolute top-0 right-0 bg-xi-red text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">Most Popular</div>
                   <h3 className="text-2xl font-bold mb-2">沉浸互动席</h3>
                   <div className="text-4xl font-bold text-xi-green mb-6">¥298</div>
                   <ul className="space-y-3 mb-8 text-gray-300 text-sm flex-grow">
                      <li className="flex items-center"><Ticket size={16} className="mr-2 text-xi-green"/> 内场核心互动区</li>
                      <li className="flex items-center"><Users size={16} className="mr-2 text-xi-green"/> 含民族服饰换装体验</li>
                      <li className="flex items-center"><Wine size={16} className="mr-2 text-xi-green"/> 赠送摔碗酒体验券</li>
                   </ul>
                   <button 
                        onClick={() => handleBookTicket('沉浸互动席', 298)}
                        className="w-full py-3 bg-xi-green text-white font-bold rounded-lg hover:bg-opacity-90 transition-colors shadow-lg shadow-xi-green/20"
                   >
                      立即抢座
                   </button>
                </div>

                {/* VIP Ticket */}
                <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-xl transition-shadow relative overflow-hidden flex flex-col">
                   <h3 className="text-2xl font-bold text-gray-900 mb-2">至尊包厢</h3>
                   <div className="text-4xl font-bold text-xi-wood mb-6">¥688</div>
                   <ul className="space-y-3 mb-8 text-gray-600 text-sm flex-grow">
                      <li className="flex items-center"><Ticket size={16} className="mr-2 text-gray-400"/> 独立观景包厢 (含茶歇)</li>
                      <li className="flex items-center"><Star size={16} className="mr-2 text-gray-400"/> 专属通道 & 演员合影</li>
                      <li className="flex items-center"><ShoppingBag size={16} className="mr-2 text-gray-400"/> 赠送非遗文创礼包</li>
                   </ul>
                   <button 
                        onClick={() => handleBookTicket('至尊包厢', 688)}
                        className="w-full py-3 border-2 border-xi-wood text-xi-wood font-bold rounded-lg hover:bg-xi-wood hover:text-white transition-colors"
                   >
                      预订
                   </button>
                </div>
             </div>
          </div>
       </section>

       {/* 6. Merchandise (Cultural Gifts) */}
       <section className="py-16 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-white font-serif">剧场限定文创</h3>
                <button className="text-sm text-gray-400 hover:text-white flex items-center">前往文创商城 <ShoppingBag size={16} className="ml-2"/></button>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                   { name: "白虎图腾项链", price: 128, prompt: "Silver necklace with white tiger totem pendant, intricate detail, jewelry photography" },
                   { name: "西兰卡普披肩", price: 368, prompt: "Xilankapu shawl drape on mannequin, colorful pattern, textile detail" },
                   { name: "摔碗酒纪念陶碗", price: 45, prompt: "Rustic ceramic bowl for wine drinking, traditional style, on wooden table" },
                   { name: "廪君Q版手办", price: 88, prompt: "Cute chibi figure of Linjun ancient warrior, toy style" },
                ].map((item, idx) => (
                   <div key={idx} className="group cursor-pointer" onClick={() => handleBookTicket(item.name, item.price)}>
                      <div className="overflow-hidden rounded-md mb-3 bg-white/5 relative h-48">
                         <AIImage prompt={item.prompt} aspectRatio="1:1" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"/>
                      </div>
                      <h4 className="text-gray-200 font-sans text-sm">{item.name}</h4>
                      <p className="text-xi-red font-bold mt-1">¥{item.price}</p>
                   </div>
                ))}
             </div>
          </div>
       </section>

    </div>
  );
};

export default Performance;