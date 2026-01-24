import React, { useState } from 'react';
import { Clock, MapPin, Users, CheckCircle, Calendar, Star, Award, BookOpen, UserCheck, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { AIImage } from './AIImage';

interface TimelineItem {
  time: string;
  title: string;
  desc: string;
}

interface Course {
  id: number;
  tag: string;
  title: string;
  desc: string;
  duration: string;
  location: string;
  audience: string;
  price: number;
  image: string; // Deprecated
  prompt: string;
  outcomes: string[];
  timeline: TimelineItem[];
}

const courses: Course[] = [
  {
    id: 1,
    tag: "基础体验 (1日)",
    title: "茶道寻源 · 恩施玉露制作",
    desc: "走进世界硒都的高山茶园，体验中国传统蒸青绿茶的制作技艺，做一天快乐的茶农。",
    duration: "1天 (09:00 - 16:00)",
    location: "富硒茶园研学营地",
    audience: "企业团建 / 茶文化爱好者",
    price: 368,
    image: "",
    prompt: "Students picking tea leaves in a beautiful green tea plantation on a mountain in Enshi, morning light, photorealistic",
    outcomes: ["50g自制恩施玉露干茶", "专属茶礼包装", "茶艺入门体验"],
    timeline: [
      { time: "09:00", title: "晨露采茶", desc: "背上竹篓，学习“一芽一叶”采摘标准。" },
      { time: "11:00", title: "古法蒸青", desc: "体验独有的蒸青工艺，锁住茶叶鲜绿。" },
      { time: "14:00", title: "手工揉捻", desc: "整形揉捻，感受茶叶在指尖的变化。" },
      { time: "15:30", title: "品茗论道", desc: "冲泡自制新茶，学习茶席礼仪。" }
    ]
  },
  {
    id: 2,
    tag: "深度研学 (3日)",
    title: "匠心独运 · 土家织锦研修营",
    desc: "深入了解国家级非遗西兰卡普，从纹样解析到上机织造，在经纬之间感受土家人的数学智慧与色彩美学。",
    duration: "3天2晚",
    location: "土家织锦传承基地",
    audience: "设计专业学生 / 手工艺爱好者 (16岁+)",
    price: 1280,
    image: "",
    prompt: "Close up of hands working on a traditional wooden loom weaving colorful brocade, workshop setting, cultural heritage",
    outcomes: ["独立完成一幅织锦作品", "非遗研学结业证书", "大师亲笔签名合影"],
    timeline: [
      { time: "Day 1", title: "纹样与历史", desc: "参观非遗博物馆，解析四十八勾等经典纹样，学习配色原理。" },
      { time: "Day 2", title: "技艺实操", desc: "认识织机结构，学习通经断纬技法，上手试织基础纹样。" },
      { time: "Day 3", title: "作品创作", desc: "在传承人指导下完成个人作品，进行成果展示与结业仪式。" }
    ]
  },
  {
    id: 3,
    tag: "亲子研学 (半日)",
    title: "小小传承人 · 趣味非遗课",
    desc: "寓教于乐的亲子时光，通过趣味互动了解民族文化，亲手制作非遗玩具。",
    duration: "3.5小时",
    location: "硒养传薪 · 研学工坊",
    audience: "亲子家庭 (儿童 5-12岁)",
    price: 198,
    image: "",
    prompt: "Happy children making traditional crafts in a bright classroom, colorful paper and wood, smiling faces",
    outcomes: ["DIY非遗手作玩具", "小小传承人勋章", "亲子研学护照"],
    timeline: [
      { time: "13:30", title: "非遗故事会", desc: "听老师讲土司王的传说，换上民族服饰。" },
      { time: "14:30", title: "手作体验", desc: "竹编小船或绘制傩面具（二选一）。" },
      { time: "16:00", title: "成果走秀", desc: "展示自己的作品，分享创作心得。" }
    ]
  }
];

const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-xi-sand hover:border-xi-green/30 transition-all duration-300 mb-12">
            <div className="flex flex-col lg:flex-row">
                {/* Image Section */}
                <div className="lg:w-2/5 relative h-64 lg:h-auto">
                    <AIImage prompt={course.prompt} aspectRatio="4:3" className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4 bg-xi-wood text-white text-xs font-bold px-3 py-1.5 rounded-sm tracking-wider shadow-md">
                        {course.tag}
                    </div>
                </div>

                {/* Content Section */}
                <div className="lg:w-3/5 p-8 flex flex-col justify-between">
                    <div>
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-2xl font-serif font-bold text-xi-dark">{course.title}</h3>
                            <div className="text-xl font-bold text-xi-green whitespace-nowrap">
                                ¥{course.price} <span className="text-xs text-gray-500 font-normal">/人</span>
                            </div>
                        </div>
                        
                        <p className="text-gray-600 mb-6 leading-relaxed font-light">{course.desc}</p>

                        {/* Key Info Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 bg-xi-light/50 p-4 rounded-lg">
                            <div className="flex items-center text-sm text-gray-700">
                                <Clock size={16} className="text-xi-wood mr-2" />
                                <span>{course.duration}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-700">
                                <MapPin size={16} className="text-xi-wood mr-2" />
                                <span className="truncate">{course.location}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-700 col-span-2 md:col-span-1">
                                <Users size={16} className="text-xi-wood mr-2" />
                                <span className="truncate">{course.audience}</span>
                            </div>
                        </div>

                        {/* Outcomes (Preview) */}
                        <div className="mb-6">
                            <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                                <Award size={16} className="mr-2 text-xi-red"/> 研学收获
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {course.outcomes.map((outcome, idx) => (
                                    <span key={idx} className="px-3 py-1 bg-xi-green/5 text-xi-green text-xs rounded-full border border-xi-green/20">
                                        {outcome}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        <button 
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="text-xi-wood text-sm font-medium hover:text-xi-green flex items-center transition-colors"
                        >
                            {isExpanded ? '收起行程详情' : '查看完整行程'} 
                            {isExpanded ? <ChevronUp size={16} className="ml-1"/> : <ChevronDown size={16} className="ml-1"/>}
                        </button>
                        <button className="bg-xi-green text-white px-6 py-2.5 rounded-lg hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg text-sm font-medium">
                            立即预约
                        </button>
                    </div>
                </div>
            </div>

            {/* Expanded Timeline Section */}
            {isExpanded && (
                <div className="bg-gray-50 p-8 border-t border-gray-100 animate-fadeIn">
                    <h4 className="text-base font-bold text-xi-dark mb-6 flex items-center">
                        <Calendar size={18} className="mr-2 text-xi-wood"/> 行程安排
                    </h4>
                    <div className="relative border-l-2 border-xi-green/20 ml-3 space-y-8 pl-8 py-2">
                        {course.timeline.map((item, idx) => (
                            <div key={idx} className="relative">
                                <div className="absolute -left-[39px] bg-white border-2 border-xi-green w-5 h-5 rounded-full flex items-center justify-center">
                                    <div className="w-2 h-2 bg-xi-green rounded-full"></div>
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-baseline">
                                    <span className="text-xi-green font-bold text-sm min-w-[80px] mb-1 sm:mb-0">{item.time}</span>
                                    <div className="flex-1">
                                        <h5 className="text-sm font-bold text-gray-900">{item.title}</h5>
                                        <p className="text-sm text-gray-600 mt-1 leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

const Study: React.FC = () => {
  return (
    <div className="min-h-screen bg-xi-light pt-24 pb-16">
       
       {/* Hero / Header */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
            <span className="text-xi-green font-bold tracking-widest text-xs uppercase mb-2 block">Intangible Cultural Heritage Study</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-xi-dark font-serif mb-6">习艺 · 研学</h1>
            <p className="max-w-2xl mx-auto text-lg text-gray-600 font-light leading-relaxed">
              最好的传承是亲身体验。在这里，非遗不再是橱窗里的展品，而是手中的温度。
              <br/>专为学校、家庭及文化爱好者设计的沉浸式教育课程。
            </p>
       </div>

       {/* Values Section */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-xi-sand text-center">
                    <div className="w-12 h-12 bg-xi-light rounded-full flex items-center justify-center mx-auto mb-4 text-xi-wood">
                        <UserCheck size={24}/>
                    </div>
                    <h4 className="font-serif font-bold text-xi-dark mb-2">大师亲授</h4>
                    <p className="text-sm text-gray-500">国家级、省级传承人手把手教学，保证技艺纯正。</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-xi-sand text-center">
                    <div className="w-12 h-12 bg-xi-light rounded-full flex items-center justify-center mx-auto mb-4 text-xi-wood">
                        <BookOpen size={24}/>
                    </div>
                    <h4 className="font-serif font-bold text-xi-dark mb-2">系统课程</h4>
                    <p className="text-sm text-gray-500">结合STEAM教育理念，不仅学技艺，更学历史与科学。</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-xi-sand text-center">
                    <div className="w-12 h-12 bg-xi-light rounded-full flex items-center justify-center mx-auto mb-4 text-xi-wood">
                        <Award size={24}/>
                    </div>
                    <h4 className="font-serif font-bold text-xi-dark mb-2">官方证书</h4>
                    <p className="text-sm text-gray-500">完成课程颁发研学结业证书，优秀作品可入选数字馆。</p>
                </div>
           </div>
       </div>

       {/* Course List */}
       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-4">
                {courses.map(course => (
                    <CourseCard key={course.id} course={course} />
                ))}
            </div>
       </div>

       {/* Gallery / Learning Outcomes */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-16 border-t border-xi-wood/10">
           <h2 className="text-3xl font-serif font-bold text-xi-dark text-center mb-12">研学剪影</h2>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="relative group overflow-hidden rounded-lg aspect-square">
                    <AIImage prompt="Student looking focused while painting a mask, close up portrait" aspectRatio="1:1" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-sm font-bold">专注时刻</div>
                </div>
                <div className="relative group overflow-hidden rounded-lg aspect-square">
                    <AIImage prompt="Little girl pouring tea in traditional ceremony, smiling" aspectRatio="1:1" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-sm font-bold">小小茶艺师</div>
                </div>
                <div className="relative group overflow-hidden rounded-lg aspect-square">
                    <AIImage prompt="Finished colorful woven textile piece on a table" aspectRatio="1:1" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-sm font-bold">织锦作品</div>
                </div>
                <div className="relative group overflow-hidden rounded-lg aspect-square">
                    <AIImage prompt="Group of students holding certificates and smiling together" aspectRatio="1:1" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-sm font-bold">结业合影</div>
                </div>
           </div>
       </div>

       {/* Contact / CTA */}
       <div className="max-w-4xl mx-auto mt-16 px-4">
           <div className="bg-xi-green/10 rounded-2xl p-8 text-center border border-xi-green/20">
               <h3 className="text-xl font-bold text-xi-dark mb-2">定制专属研学方案</h3>
               <p className="text-gray-600 mb-6">学校团队、企业团建或私人定制，请联系我们的课程顾问。</p>
               <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                   <button className="bg-xi-green text-white px-8 py-3 rounded-full hover:bg-opacity-90 transition-all font-medium">
                       联系客服: 400-888-9999
                   </button>
                   <button className="bg-white text-xi-green border border-xi-green px-8 py-3 rounded-full hover:bg-xi-green/5 transition-all font-medium">
                       下载课程手册 (PDF)
                   </button>
               </div>
           </div>
       </div>
    </div>
  );
};

export default Study;