import React from 'react';

const About: React.FC = () => {
    return (
        <div className="min-h-screen bg-xi-light pt-24 pb-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="w-16 h-16 bg-xi-wood text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-serif">
                        缘
                    </div>
                    <h1 className="text-4xl font-extrabold text-xi-dark font-serif mb-8">缘起 · 硒养传薪</h1>
                </div>

                <div className="prose prose-lg prose-stone mx-auto font-light text-gray-700">
                    <p className="lead text-xl md:text-2xl font-serif text-xi-green text-center mb-10">
                        "让古老的非遗在数字时代重获新生，让富硒的土地滋养现代人的身心。"
                    </p>
                    <p>
                        硒养传薪诞生于湖北恩施这片神奇的土地。这里是世界硒都，也是土家、苗、侗等少数民族文化的聚宝盆。然而，随着现代化的冲击，许多珍贵的非物质文化遗产正面临失传的风险；与此同时，都市人对健康生活和精神疗愈的需求日益增长。
                    </p>
                    <p>
                        我们致力于构建一个连接传统的过去与数字未来的桥梁。通过高保真数字化采集、AI 创意生成、沉浸式演艺与研学体验，我们将非遗“活化”；结合得天独厚的富硒康养资源，我们为用户提供身心合一的疗愈方案。
                    </p>
                    <h3>我们的愿景</h3>
                    <p>
                        成为中国领先的非遗康养数字生态平台，让文化可见，让健康可得。
                    </p>
                </div>
                
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center border-t border-xi-sand pt-12">
                    <div>
                        <div className="text-3xl font-bold text-xi-wood mb-2">50+</div>
                        <div className="text-sm text-gray-500">合作传承人</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-xi-wood mb-2">100+</div>
                        <div className="text-sm text-gray-500">非遗数字藏品</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-xi-wood mb-2">10k+</div>
                        <div className="text-sm text-gray-500">研学服务人次</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-xi-wood mb-2">30+</div>
                        <div className="text-sm text-gray-500">富硒康养基地</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;