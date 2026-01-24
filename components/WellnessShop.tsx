import React, { useState } from 'react';
import { ShoppingBag, Search, Filter, Star, Sparkles, Utensils, Ticket, Palette, Ghost } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AIImage } from './AIImage';

type Category = 'all' | 'food' | 'wellness' | 'ich' | 'story';

interface Product {
  id: string;
  category: Category;
  title: string;
  subtitle: string;
  price: number;
  image: string; // Deprecated
  prompt: string;
  tags: string[];
  rating: number;
}

const categories: { id: Category; name: string; icon: React.ReactNode }[] = [
  { id: 'all', name: '全部甄选', icon: <Filter size={16}/> },
  { id: 'food', name: '富硒膳食', icon: <Utensils size={16}/> },
  { id: 'wellness', name: '康养套餐', icon: <Ticket size={16}/> },
  { id: 'ich', name: '非遗文创', icon: <Palette size={16}/> },
  { id: 'story', name: '剧情周边', icon: <Ghost size={16}/> },
];

const products: Product[] = [
  // 富硒食品
  { id: 'f1', category: 'food', title: '恩施玉露 · 明前茶', subtitle: '每千克含硒量≥0.5mg，蒸青工艺锁鲜', price: 368, image: '', prompt: 'Premium Enshi Yulu green tea leaves in elegant packaging, pine needle shape tea, steam rising, high quality studio shot', tags: ['地理标志', '富硒'], rating: 5.0 },
  { id: 'f2', category: 'food', title: '高山小土豆 (5kg)', subtitle: '海拔1200米种植，口感软糯，皮薄肉黄', price: 45, image: '', prompt: 'Fresh small yellow potatoes from Enshi high mountains, rustic wooden table background, natural lighting', tags: ['农场直采'], rating: 4.8 },
  { id: 'f3', category: 'food', title: '深山冷水红鳟鱼', subtitle: '真空急冻锁鲜，富含不饱和脂肪酸', price: 128, image: '', prompt: 'Fresh red trout fish on ice, premium seafood photography, studio lighting', tags: ['生鲜', '顺丰冷链'], rating: 4.9 },
  
  // 康养套餐
  { id: 'w1', category: 'wellness', title: '周末焕新 · 温泉卡', subtitle: '含三池疗愈体验 + 药膳自助餐 (单人)', price: 298, image: '', prompt: 'Relaxing hot spring ticket voucher, spa background with towel and orchid, wellness theme', tags: ['随时退', '电子票'], rating: 4.9 },
  { id: 'w2', category: 'wellness', title: '深度理疗 · 艾灸券', subtitle: '老中医亲诊，雷火神针调理 (3次)', price: 599, image: '', prompt: 'Traditional Chinese medicine moxibustion therapy session, smoke, calming atmosphere, professional setting', tags: ['需预约'], rating: 5.0 },
  
  // 非遗文创
  { id: 'i1', category: 'ich', title: '西兰卡普 · 电脑包', subtitle: '传统四十八勾纹样与现代毛毡工艺结合', price: 168, image: '', prompt: 'Modern laptop bag made with traditional Xilankapu fabric pattern, stylish product photography, white background', tags: ['手工', '设计奖'], rating: 4.7 },
  { id: 'i2', category: 'ich', title: '苗银手工手镯', subtitle: '999足银，纯手工锻打，拉丝工艺', price: 680, image: '', prompt: 'Handmade Miao silver bracelet, intricate engraving, shiny silver, jewelry photography', tags: ['非遗传承人'], rating: 4.8 },
  { id: 'i3', category: 'ich', title: '傩面具 · 桌面摆件', subtitle: '缩小版木雕工艺，辟邪祈福', price: 128, image: '', prompt: 'Small wooden Nuo mask ornament on a desk, traditional carving, colorful paint, cultural souvenir', tags: ['非遗'], rating: 4.6 },
  
  // 剧情周边
  { id: 's1', category: 'story', title: '廪君白虎 · 抱枕', subtitle: '《廪君寻硒记》官方Q版吉祥物', price: 88, image: '', prompt: 'Cute white tiger plush pillow, cartoon style, soft texture, merchandise photography', tags: ['独家', '亲肤'], rating: 4.9 },
  { id: 's2', category: 'story', title: '盐水女神 · 香薰礼盒', subtitle: '以剧中女神为灵感调制的海洋木质调', price: 228, image: '', prompt: 'Luxury aromatherapy diffuser gift set, ocean blue theme, elegant packaging, spa scent', tags: ['限定'], rating: 4.8 },
];

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();
        addToCart({
            id: product.id,
            title: product.title,
            price: product.price,
            type: 'product',
            image: `https://placehold.co/100x100?text=${product.title}` // Fallback for cart
        });
    };

    return (
        <div className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-xi-green/30 hover:shadow-xl transition-all duration-500 cursor-pointer flex flex-col h-full">
            <div className="relative aspect-[1/1] overflow-hidden bg-gray-50">
                <AIImage 
                    prompt={product.prompt}
                    aspectRatio="1:1"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                />
                
                {/* Overlay Action */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-end">
                    <button 
                        onClick={handleAddToCart}
                        className="bg-white text-xi-dark px-4 py-2 rounded-full text-xs font-bold hover:bg-xi-green hover:text-white transition-colors flex items-center shadow-lg active:scale-95 transform"
                    >
                        <ShoppingBag size={14} className="mr-2"/> 加入购物车
                    </button>
                    <div className="text-white text-xs flex items-center">
                        <Star size={12} className="fill-yellow-400 text-yellow-400 mr-1"/> {product.rating}
                    </div>
                </div>

                {/* Tags */}
                <div className="absolute top-3 left-3 flex flex-col gap-1">
                    {product.tags.map((tag, idx) => (
                        <span key={idx} className="bg-white/90 backdrop-blur text-xi-dark text-[10px] px-2 py-1 rounded-sm uppercase tracking-wider font-medium shadow-sm">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <div className="mb-1">
                     <span className="text-[10px] text-gray-400 uppercase tracking-widest">{categories.find(c => c.id === product.category)?.name}</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-xi-dark mb-2 group-hover:text-xi-green transition-colors">{product.title}</h3>
                <p className="text-sm text-gray-500 font-light leading-relaxed mb-4 flex-grow line-clamp-2">
                    {product.subtitle}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                    <div className="text-xl font-bold text-xi-wood">
                        <span className="text-xs font-normal mr-0.5">¥</span>{product.price}
                    </div>
                    <button className="text-gray-400 hover:text-xi-red transition-colors">
                        <Star size={18} />
                    </button>
                </div>
            </div>
        </div>
    )
}

const WellnessShop: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const { totalItems } = useCart();

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FAFAF8] pt-24 pb-16">
       
       {/* Header / Curator's Voice */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
           <div className="flex flex-col md:flex-row justify-between items-end border-b border-gray-200 pb-8">
               <div className="max-w-2xl">
                   <div className="inline-flex items-center text-xi-wood text-xs font-bold tracking-[0.2em] uppercase mb-3">
                        <Sparkles size={14} className="mr-2"/> Curated Selection
                   </div>
                   <h1 className="text-4xl md:text-5xl font-serif font-bold text-xi-dark mb-4">硒养 · 市集</h1>
                   <p className="text-gray-500 text-lg font-light leading-relaxed">
                       这不仅是商品，更是大山的馈赠与匠人的心血。<br/>
                       我们严选富硒产地与非遗传承人作品，为您打包一份“可以带走的康养生活”。
                   </p>
               </div>
               <div className="mt-6 md:mt-0 flex gap-4">
                   <div className="relative">
                       <input type="text" placeholder="搜索好物..." className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:border-xi-green w-48 transition-all focus:w-64"/>
                       <Search size={16} className="absolute left-3.5 top-2.5 text-gray-400"/>
                   </div>
                   <button className="relative p-2.5 bg-xi-dark text-white rounded-full hover:bg-xi-green transition-colors">
                       <ShoppingBag size={20}/>
                       {totalItems > 0 && (
                         <span className="absolute -top-1 -right-1 bg-xi-red text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-bounce">{totalItems}</span>
                       )}
                   </button>
               </div>
           </div>
       </div>

       {/* Category Tabs */}
       <div className="sticky top-20 z-40 bg-[#FAFAF8]/95 backdrop-blur-sm py-4 mb-8 border-b border-gray-200/50">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto scrollbar-hide">
               <div className="flex space-x-2 md:space-x-4 min-w-max">
                   {categories.map((cat) => (
                       <button
                           key={cat.id}
                           onClick={() => setActiveCategory(cat.id)}
                           className={`flex items-center px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                               activeCategory === cat.id
                                   ? 'bg-xi-dark text-white shadow-lg shadow-gray-200 scale-105'
                                   : 'bg-white text-gray-600 border border-gray-200 hover:border-xi-green hover:text-xi-green'
                           }`}
                       >
                           <span className="mr-2 opacity-80">{cat.icon}</span>
                           {cat.name}
                       </button>
                   ))}
               </div>
           </div>
       </div>

       {/* Product Grid */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
               {filteredProducts.map((product) => (
                   <ProductCard key={product.id} product={product} />
               ))}
           </div>

           {filteredProducts.length === 0 && (
               <div className="text-center py-20 text-gray-400">
                   <Ghost size={48} className="mx-auto mb-4 opacity-50"/>
                   <p>该分类下暂无商品，敬请期待新品上架。</p>
               </div>
           )}

           <div className="mt-16 text-center">
               <button className="px-8 py-3 border border-gray-300 text-gray-600 rounded-lg hover:border-xi-dark hover:text-xi-dark transition-all text-sm font-medium tracking-wide">
                   加载更多好物
               </button>
           </div>
       </div>

       {/* Collection Highlight (Banner) */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
           <div className="relative rounded-2xl overflow-hidden h-80 flex items-center">
               <AIImage 
                 prompt="Luxury gift set collection of tea and crafts, aesthetic layout, warm lighting, elegant"
                 aspectRatio="16:9"
                 className="absolute inset-0 w-full h-full object-cover" 
                 alt="Gift Collection" 
               />
               <div className="absolute inset-0 bg-gradient-to-r from-xi-dark/90 via-xi-dark/40 to-transparent"></div>
               <div className="relative z-10 p-12 max-w-xl">
                   <span className="text-xi-sand text-xs font-bold tracking-widest uppercase mb-2 block">Gift Collection</span>
                   <h2 className="text-3xl font-serif font-bold text-white mb-4">伴手礼 · 传递心意</h2>
                   <p className="text-gray-300 mb-8 font-light">
                       无论是一盒承载春天气息的恩施玉露，还是寓意吉祥的非遗摆件，都是送给家人朋友最好的健康祝福。
                   </p>
                   <button className="bg-white text-xi-dark px-8 py-3 rounded-full font-bold hover:bg-xi-green hover:text-white transition-colors">
                       查看礼盒专区
                   </button>
               </div>
           </div>
       </div>

    </div>
  );
};

export default WellnessShop;