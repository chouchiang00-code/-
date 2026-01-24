import React from 'react';
import { ICHItem } from '../types';
import { AIImage } from './AIImage';

// Modified data to include prompts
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
  }
];

const ICHShowcase: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-xi-dark font-serif sm:text-4xl">
            非遗 · 匠心传承
          </h2>
          <p className="mt-4 text-lg text-gray-500 font-light">
            每一项非遗，都是时间的礼物。在这里，看见活态的文化。
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
          {ichData.map((item) => (
            <div key={item.id} className="group relative bg-xi-light rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-xi-sand">
              <div className="relative h-64 overflow-hidden">
                 <AIImage 
                    prompt={item.prompt} 
                    aspectRatio="4:3"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                 />
                 <div className="absolute top-4 left-4 bg-xi-red/90 text-white text-xs px-3 py-1 rounded-full">
                    {item.tag}
                 </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-xi-dark font-serif mb-2">{item.title}</h3>
                <p className="text-sm text-xi-green mb-3 font-medium">{item.master}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <button className="text-xi-wood font-medium text-sm hover:text-xi-green transition-colors border-b border-xi-wood/30 pb-0.5 hover:border-xi-green">
                  预约研学体验 &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ICHShowcase;