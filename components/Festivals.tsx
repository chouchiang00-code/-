import React from 'react';
import { Calendar } from 'lucide-react';
import { AIImage } from './AIImage';

const Festivals: React.FC = () => {
    return (
        <div className="min-h-screen bg-xi-light pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-xi-red font-bold tracking-widest text-xs uppercase mb-2 block">Culture & Festivals</span>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-xi-dark font-serif mb-6">雅集 · 节庆</h1>
                    <p className="max-w-2xl mx-auto text-lg text-gray-600 font-light">
                        每一次相聚，都是文化的狂欢。女儿会、赶年节...在节日里读懂这方水土。
                    </p>
                </div>

                <div className="relative border-l-2 border-xi-sand ml-4 md:ml-1/2 space-y-12">
                    {[
                        { date: "农历七月十二", name: "恩施女儿会", desc: "土家族的情人节，赶场相亲，对歌传情。", prompt: "Young Tujia people singing folk songs outdoors, traditional festival dating scene, romantic atmosphere" },
                        { date: "农历腊月二十四", name: "土家赶年", desc: "比汉族提前一天过年，吃团圆饭，跳摆手舞。", prompt: "Large family gathering eating reunion dinner, lots of food, red decorations, festive chinese new year atmosphere" },
                        { date: "农历三月初三", name: "三月三", desc: "踏青、对歌、吃地菜煮鸡蛋。", prompt: "People walking in green fields in spring, holding boiled eggs, flowers blooming, bright sunlight" }
                    ].map((fest, idx) => (
                        <div key={idx} className="relative flex flex-col md:flex-row items-center">
                            <div className="absolute left-[-9px] md:left-auto md:right-1/2 md:mr-[-9px] w-4 h-4 rounded-full bg-xi-red border-4 border-white shadow-sm"></div>
                            
                            <div className={`md:w-1/2 p-4 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:order-last'}`}>
                                <span className="inline-flex items-center text-xi-wood text-sm font-bold mb-2">
                                    <Calendar size={14} className="mr-1"/> {fest.date}
                                </span>
                                <h3 className="text-2xl font-serif font-bold text-xi-dark mb-2">{fest.name}</h3>
                                <p className="text-gray-600 text-sm">{fest.desc}</p>
                            </div>
                            
                            <div className={`md:w-1/2 p-4 ${idx % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}>
                                <AIImage prompt={fest.prompt} aspectRatio="4:3" className="rounded-lg shadow-md w-full md:w-64 h-40 object-cover inline-block" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Festivals;