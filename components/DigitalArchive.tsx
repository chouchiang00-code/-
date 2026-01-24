import React, { useState, Suspense, useRef, useEffect } from 'react';
import { Box, RotateCw, ZoomIn, ZoomOut, Info, X, Share2, Layers, Cpu, Scan, Move3d, Loader2 } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stage, useTexture, Html, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { AIImage } from './AIImage';
import { generateNanoImage } from '../services/geminiService';

// Add type augmentation for React Three Fiber intrinsic elements
declare global {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any;
      boxGeometry: any;
      meshStandardMaterial: any;
      sphereGeometry: any;
    }
  }
}

interface Artifact {
  id: string;
  name: string;
  category: string;
  era: string;
  material: string;
  desc: string;
  details: string;
  image: string; // Deprecated
  prompt: string;
  modelType: 'scan' | 'modeling';
}

const artifacts: Artifact[] = [
  {
    id: 'a1',
    name: '西兰卡普 · 四十八勾纹',
    category: '土家织锦',
    era: '清末民初风格复原',
    material: '棉经丝纬',
    desc: '土家织锦中最具代表性的几何纹样，由四十八个钩状线条组成，象征家族繁衍、生生不息。',
    details: '此纹样采用“通经断纬”技法，反面挑织。蓝色代表天空，红色代表喜庆，黑色作为底色衬托，色彩对比强烈而和谐。',
    image: '',
    prompt: "Detailed texture of Xilankapu brocade with 48 hooks pattern, geometric, red blue and black, fabric texture",
    modelType: 'scan'
  },
  {
    id: 'a2',
    name: '双凤朝阳 · 苗银项圈',
    category: '民族银饰',
    era: '现代传承人手作',
    material: '999足银',
    desc: '苗族银饰锻制技艺代表作。双凤盘绕，寓意吉祥美好，展现了极高的錾刻工艺。',
    details: '经过熔银、锻打、拉丝、编结、錾刻等三十余道工序。银饰表面呈现出细腻的雪花纹理，光泽柔和。',
    image: '',
    prompt: "Intricate silver necklace with double phoenix design, shiny metal texture, high detail, studio shot",
    modelType: 'modeling'
  },
  {
    id: 'a3',
    name: '傩戏面具 · 开山莽将',
    category: '木雕工艺',
    era: '民国时期',
    material: '杨木、矿物颜料',
    desc: '恩施傩戏表演中使用的面具，表情夸张威严，用于驱鬼逐疫，祈求平安。',
    details: '面具雕刻粗犷中见细腻，眉眼高凸，涂以红、黑、金三色，具有强烈的神秘感和原始生命力。',
    image: '',
    prompt: "Wooden Nuo mask with fierce expression, red black and gold paint, carved wood texture",
    modelType: 'scan'
  },
  {
    id: 'a4',
    name: '富硒紫砂 · 提梁壶',
    category: '茶器',
    era: '当代',
    material: '富硒紫砂泥',
    desc: '利用恩施特有富硒陶土烧制，透气性好，能软化水质，适合冲泡恩施玉露。',
    details: '造型古朴，提梁设计便于提握。壶身刻有土家吊脚楼图案，兼具实用与观赏价值。',
    image: '',
    prompt: "Purple clay teapot with handle, engraved with stilt house pattern, rustic texture",
    modelType: 'modeling'
  },
  {
    id: 'a5',
    name: '土家背篓 · 细篾花背',
    category: '竹编技艺',
    era: '20世纪80年代',
    material: '高山楠竹',
    desc: '土家人生活中必不可少的工具，也是精美的竹编工艺品。',
    details: '选用生长三年以上的楠竹，破成细如发丝的竹篾。编织图案复杂，结构紧密，承重力强且轻便透气。',
    image: '',
    prompt: "Woven bamboo basket with intricate pattern, fine craftsmanship, natural material texture",
    modelType: 'scan'
  },
  {
    id: 'a6',
    name: '吊脚楼 · 榫卯结构单元',
    category: '传统建筑',
    era: '明清制式',
    material: '杉木',
    desc: '土家吊脚楼的核心结构展示，全木连接，无一颗铁钉。',
    details: '展示了“瓜柱”、“骑瓜梁”、“穿斗”等经典木构件的连接方式，体现了土家匠人对力学与美学的完美平衡。',
    image: '',
    prompt: "Wooden joinery structure of a traditional house, interlocking wood pieces, carpentry detail",
    modelType: 'modeling'
  }
];

// 3D Model Component (Simulated with Textures)
const Artifact3D: React.FC<{ artifact: Artifact; isScanning: boolean; textureUrl: string }> = ({ artifact, isScanning, textureUrl }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Use the generated dynamic texture
  const texture = useTexture(textureUrl);
  
  useFrame((state) => {
    if (meshRef.current) {
        // Subtle floating rotation
        if (!isScanning) {
            meshRef.current.rotation.y += 0.002;
        } else {
            meshRef.current.rotation.y += 0.05; // Spin fast when scanning
        }
    }
  });

  // Different geometry/material based on modelType
  if (artifact.modelType === 'modeling') {
      return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <mesh ref={meshRef} castShadow receiveShadow>
            {/* Simulate a complex shape with a knotted torus or box for demo */}
             <boxGeometry args={[2.5, 2.5, 2.5]} />
             <meshStandardMaterial 
                map={texture} 
                roughness={0.3} 
                metalness={0.1}
                bumpMap={texture}
                bumpScale={0.05}
             />
          </mesh>
        </Float>
      );
  }

  // 'scan' type gets a more raw, potentially distorted look
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={0.5}>
      <mesh ref={meshRef} castShadow receiveShadow>
         {/* Using a sphere for organic scanned items */}
         <sphereGeometry args={[1.8, 64, 64]} />
         <MeshDistortMaterial 
            map={texture} 
            distort={0.3} 
            speed={1.5} 
            roughness={0.8}
         />
      </mesh>
    </Float>
  );
};

const Loader = () => {
    return (
        <Html center>
            <div className="flex flex-col items-center justify-center text-xi-green">
                <Loader2 className="animate-spin w-8 h-8 mb-2" />
                <span className="text-xs font-mono tracking-widest">LOADING 3D ASSETS...</span>
            </div>
        </Html>
    )
}

const DigitalArchive: React.FC = () => {
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);
  const [textureUrl, setTextureUrl] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    if (selectedArtifact) {
        setTextureUrl(null);
        // Generate a texture for the 3D model using Nano Banana
        generateNanoImage(selectedArtifact.prompt + ", seamless texture, material pattern, high quality, flat lighting", "1:1")
            .then(url => setTextureUrl(url))
            .catch(err => {
                console.error("Failed to generate texture", err);
                // Fallback could be handled here
            });
    }
  }, [selectedArtifact]);

  const handleRotate = () => {
      // Auto-rotate toggle or manual 45 deg step
      if (controlsRef.current) {
          controlsRef.current.azimuthAngle += Math.PI / 4;
          controlsRef.current.update();
      }
  };

  const handleZoomIn = () => {
      if (controlsRef.current) {
         controlsRef.current.dollyOut(1.1); // reverse naming in OrbitControls, dollyIn moves closer
         controlsRef.current.update();
      }
  };

  const handleZoomOut = () => {
      if (controlsRef.current) {
          controlsRef.current.dollyIn(1.1); 
          controlsRef.current.update();
      }
  };
  
  const handleScan = () => {
      setIsScanning(true);
      setTimeout(() => setIsScanning(false), 2000);
  }

  return (
    <div className="min-h-screen bg-[#111] text-gray-200 pt-20 font-sans selection:bg-xi-green selection:text-white">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-white/10">
        <div className="flex flex-col md:flex-row justify-between items-end">
          <div>
            <div className="flex items-center space-x-2 text-xi-green mb-2">
                <Box size={20} />
                <span className="text-xs font-bold tracking-[0.3em] uppercase">3D Digital Collection Library</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-wide">
              非遗 · 数字藏品库
            </h1>
            <p className="mt-4 text-gray-400 max-w-2xl font-light">
               通过高保真三维扫描与数字孪生技术，永久保存恩施土家族文化遗产的形态与灵魂。
               <br/>点击藏品，开启全息交互检视体验。
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex gap-4">
              <div className="px-4 py-2 border border-white/20 rounded-full text-xs text-gray-400 flex items-center">
                  <Scan size={14} className="mr-2 text-xi-green"/> 已收录藏品: 1,204 件
              </div>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artifacts.map((item) => (
            <div 
              key={item.id}
              onClick={() => setSelectedArtifact(item)}
              className="group relative bg-[#1a1a1a] rounded-lg overflow-hidden border border-white/5 hover:border-xi-green/50 transition-all duration-300 cursor-pointer hover:shadow-[0_0_30px_rgba(44,95,45,0.2)]"
            >
               {/* Image Thumbnail */}
               <div className="h-80 overflow-hidden relative">
                   <AIImage prompt={item.prompt} aspectRatio="1:1" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                   <div className="absolute top-4 right-4 bg-black/60 backdrop-blur px-2 py-1 text-[10px] text-white rounded border border-white/10 uppercase tracking-wider flex items-center">
                      <Move3d size={12} className="mr-1 text-xi-green"/> 3D View
                   </div>
                   <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent opacity-80"></div>
               </div>

               {/* Card Content */}
               <div className="absolute bottom-0 left-0 w-full p-6">
                  <div className="text-xi-green text-xs font-bold tracking-widest uppercase mb-1">{item.category}</div>
                  <h3 className="text-xl font-serif font-bold text-white mb-2 group-hover:text-xi-green transition-colors">{item.name}</h3>
                  <div className="flex items-center text-xs text-gray-500 space-x-4">
                      <span>{item.era}</span>
                      <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                      <span>{item.material}</span>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3D Viewer Modal (Overlay) */}
      {selectedArtifact && (
        <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex items-center justify-center animate-fadeIn">
           
           {/* Close Button */}
           <button 
             onClick={() => setSelectedArtifact(null)}
             className="absolute top-6 right-6 p-2 bg-white/10 rounded-full hover:bg-white/20 hover:text-white text-gray-400 transition-colors z-50"
           >
             <X size={24} />
           </button>

           <div className="w-full h-full max-w-7xl mx-auto flex flex-col lg:flex-row p-4 lg:p-12 gap-8">
              
              {/* Viewer Area */}
              <div className="lg:w-2/3 h-[50vh] lg:h-full relative bg-[#0a0a0a] rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center group">
                  {/* Simulated Grid Background */}
                  <div className="absolute inset-0 opacity-20 pointer-events-none" 
                       style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px'}}>
                  </div>
                  
                  {/* R3F Canvas */}
                  <div className="w-full h-full relative z-10">
                    {textureUrl ? (
                        <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>
                            <Suspense fallback={<Loader />}>
                                <Stage environment="city" intensity={0.5} contactShadow={false}>
                                    <Artifact3D artifact={selectedArtifact} isScanning={isScanning} textureUrl={textureUrl} />
                                </Stage>
                                <OrbitControls ref={controlsRef} makeDefault autoRotate={false} />
                            </Suspense>
                        </Canvas>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-xi-green">
                            <Loader2 className="animate-spin w-10 h-10 mb-4" />
                            <span className="text-sm font-mono tracking-widest animate-pulse">GENERATING 3D TEXTURE...</span>
                        </div>
                    )}
                  </div>

                  {/* Scanning Overlay Effect */}
                  {isScanning && (
                      <div className="absolute inset-0 bg-xi-green/10 pointer-events-none z-20 flex flex-col justify-between">
                         <div className="w-full h-1 bg-xi-green shadow-[0_0_20px_rgba(44,95,45,0.8)] animate-scan-down"></div>
                         <div className="absolute top-4 left-4 text-xi-green text-xs font-mono tracking-widest">ANALYZING STRUCTURE...</div>
                      </div>
                  )}

                  {/* Viewer Controls UI */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center space-x-4 bg-[#1a1a1a]/80 backdrop-blur px-6 py-3 rounded-full border border-white/10 shadow-xl z-30">
                      <button onClick={handleRotate} className="p-2 hover:bg-white/10 rounded-full text-gray-300 hover:text-white tooltip" title="Rotate 45°">
                          <RotateCw size={20} />
                      </button>
                      <div className="w-[1px] h-6 bg-white/20"></div>
                      <button onClick={handleZoomOut} className="p-2 hover:bg-white/10 rounded-full text-gray-300 hover:text-white" title="Zoom Out">
                          <ZoomOut size={20} />
                      </button>
                      <button onClick={handleZoomIn} className="p-2 hover:bg-white/10 rounded-full text-gray-300 hover:text-white" title="Zoom In">
                          <ZoomIn size={20} />
                      </button>
                      <div className="w-[1px] h-6 bg-white/20"></div>
                      <button onClick={handleScan} className="p-2 hover:bg-white/10 rounded-full text-xi-green hover:text-green-400" title="Scan Structure">
                          <Layers size={20} />
                      </button>
                  </div>
              </div>

              {/* Info Sidebar */}
              <div className="lg:w-1/3 flex flex-col h-full overflow-y-auto custom-scrollbar">
                 <div className="mb-8">
                     <span className="text-xi-green text-xs font-bold tracking-[0.2em] uppercase block mb-2">{selectedArtifact.category}</span>
                     <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">{selectedArtifact.name}</h2>
                     
                     <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-white/5 p-3 rounded border border-white/5">
                            <span className="text-gray-500 text-xs uppercase block mb-1">年代 / Era</span>
                            <span className="text-gray-200 text-sm font-medium">{selectedArtifact.era}</span>
                        </div>
                        <div className="bg-white/5 p-3 rounded border border-white/5">
                            <span className="text-gray-500 text-xs uppercase block mb-1">材质 / Material</span>
                            <span className="text-gray-200 text-sm font-medium">{selectedArtifact.material}</span>
                        </div>
                     </div>

                     <div className="space-y-6">
                         <div>
                             <h4 className="flex items-center text-white font-bold mb-2">
                                 <Info size={16} className="mr-2 text-xi-green"/> 文化摘要
                             </h4>
                             <p className="text-gray-400 text-sm leading-relaxed font-light">
                                 {selectedArtifact.desc}
                             </p>
                         </div>
                         <div>
                             <h4 className="flex items-center text-white font-bold mb-2">
                                 <Cpu size={16} className="mr-2 text-xi-green"/> 工艺解析
                             </h4>
                             <p className="text-gray-400 text-sm leading-relaxed font-light">
                                 {selectedArtifact.details}
                             </p>
                         </div>
                     </div>
                 </div>

                 <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between">
                     <div className="text-xs text-gray-500">
                         <div>数字资产编号: ICH-{selectedArtifact.id.toUpperCase()}-2024</div>
                         <div>扫描精度: 0.05mm</div>
                     </div>
                     <button className="flex items-center px-4 py-2 bg-xi-green hover:bg-opacity-90 text-white rounded text-sm font-medium transition-colors">
                         <Share2 size={16} className="mr-2"/> 分享藏品
                     </button>
                 </div>
              </div>
           </div>
        </div>
      )}

      <style>{`
          @keyframes scan-down {
              0% { top: 0%; opacity: 0; }
              10% { opacity: 1; }
              90% { opacity: 1; }
              100% { top: 100%; opacity: 0; }
          }
          .animate-scan-down {
              animation: scan-down 2s linear infinite;
              position: absolute;
              left: 0;
              width: 100%;
          }
      `}</style>

    </div>
  );
};

export default DigitalArchive;