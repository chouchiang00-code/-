import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-xi-dark text-xi-sand py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">硒养传薪</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              致力于非物质文化遗产的数字化保护与传承，结合富硒康养资源，打造身心疗愈的综合性文化平台。让传统回归生活，让健康触手可及。
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-white mb-4">快速导航</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-xi-green transition-colors">关于我们</a></li>
              <li><a href="#" className="hover:text-xi-green transition-colors">非遗研学</a></li>
              <li><a href="#" className="hover:text-xi-green transition-colors">康养商城</a></li>
              <li><a href="#" className="hover:text-xi-green transition-colors">数字展厅</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-white mb-4">联系我们</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>商务合作: partner@xiyang.com</li>
              <li>客户服务: 400-888-9999</li>
              <li>地址: 湖北省恩施土家族苗族自治州</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
          <p>&copy; 2024 Xi Yang Chuan Xin. All rights reserved. 非遗数字化保护工程.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;