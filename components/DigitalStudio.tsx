import React, { useState, useRef } from 'react';
import { generateCreativeImage, editImage, analyzeImage, generateVeoVideo } from '../services/geminiService';
import { AspectRatio, ImageSize } from '../types';
import { Sparkles, Image as ImageIcon, Download, Loader2, Maximize, Ratio, Wand2, ScanSearch, Upload, Film, PlayCircle } from 'lucide-react';

const aspectRatios: AspectRatio[] = ['1:1', '2:3', '3:2', '3:4', '4:3', '9:16', '16:9', '21:9'];
const imageSizes: ImageSize[] = ['1K', '2K', '4K'];

type Mode = 'generate' | 'edit' | 'analyze' | 'animate';

const DigitalStudio: React.FC = () => {
  const [mode, setMode] = useState<Mode>('generate');
  
  // Generate State
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [imageSize, setImageSize] = useState<ImageSize>('2K');
  
  // Edit, Analyze & Animate State
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState('');
  
  // Result State
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setGeneratedImage(null);
      setGeneratedVideo(null);
      setAnalysisResult(null);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        const base64Data = result.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setGeneratedImage(null);
    setGeneratedVideo(null);
    setAnalysisResult(null);

    try {
      if (mode === 'generate') {
        if (!prompt) throw new Error("请输入描述");
        const imageUrl = await generateCreativeImage(prompt, aspectRatio, imageSize);
        setGeneratedImage(imageUrl);
      } else if (mode === 'edit') {
        if (!selectedFile) throw new Error("请上传图片");
        if (!editPrompt) throw new Error("请输入修改指令");
        const base64 = await fileToBase64(selectedFile);
        const imageUrl = await editImage(base64, selectedFile.type, editPrompt);
        setGeneratedImage(imageUrl);
      } else if (mode === 'analyze') {
        if (!selectedFile) throw new Error("请上传图片");
        const base64 = await fileToBase64(selectedFile);
        const text = await analyzeImage(base64, selectedFile.type, editPrompt || "请分析这张图片，识别其中的文化元素或健康信息。");
        setAnalysisResult(text);
      } else if (mode === 'animate') {
        if (!selectedFile) throw new Error("请上传图片");
        const base64 = await fileToBase64(selectedFile);
        const videoUrl = await generateVeoVideo(base64, selectedFile.type, editPrompt || "Make it move cinematically");
        setGeneratedVideo(videoUrl);
      }
    } catch (err: any) {
      setError(err.message || "操作失败，请重试。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-xi-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-xi-green/10 rounded-full mb-4">
            <Sparkles className="text-xi-green" size={24} />
          </div>
          <h2 className="text-3xl font-serif font-bold text-xi-dark">AI 数字非遗工坊</h2>
          <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
            集成了 Google 最新视觉模型：Gemini 3 Pro, Nano Banana (编辑) 与 Veo (视频生成)。
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8 overflow-x-auto">
            <div className="bg-white p-1 rounded-full shadow-md border border-gray-100 flex min-w-max">
                <button 
                  onClick={() => setMode('generate')}
                  className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center ${mode === 'generate' ? 'bg-xi-dark text-white' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    <Sparkles size={16} className="mr-2"/> 创意绘图
                </button>
                <button 
                  onClick={() => setMode('edit')}
                  className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center ${mode === 'edit' ? 'bg-xi-dark text-white' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    <Wand2 size={16} className="mr-2"/> 智能修图
                </button>
                <button 
                  onClick={() => setMode('analyze')}
                  className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center ${mode === 'analyze' ? 'bg-xi-dark text-white' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    <ScanSearch size={16} className="mr-2"/> 视觉分析
                </button>
                <button 
                  onClick={() => setMode('animate')}
                  className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center ${mode === 'animate' ? 'bg-xi-dark text-white' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    <Film size={16} className="mr-2"/> 视频生成
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Controls Section */}
          <div className="bg-white rounded-2xl shadow-xl p-6 lg:col-span-1 border border-xi-sand h-fit">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* File Upload for Edit/Analyze/Animate */}
              {(mode === 'edit' || mode === 'analyze' || mode === 'animate') && (
                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {mode === 'animate' ? '上传参考图片' : '上传图片'}
                      </label>
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-xi-green hover:bg-xi-green/5 transition-colors"
                      >
                          {previewUrl ? (
                              <img src={previewUrl} alt="Preview" className="max-h-40 mx-auto rounded shadow-sm"/>
                          ) : (
                              <div className="flex flex-col items-center text-gray-400">
                                  <Upload size={32} className="mb-2"/>
                                  <span className="text-xs">点击上传 (JPG/PNG)</span>
                              </div>
                          )}
                          <input 
                             type="file" 
                             ref={fileInputRef} 
                             onChange={handleFileChange} 
                             className="hidden" 
                             accept="image/*"
                          />
                      </div>
                  </div>
              )}

              {/* Prompt Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                   {mode === 'generate' ? '创意描述 (Prompt)' : 
                    mode === 'edit' ? '修改指令 (Instruction)' : 
                    mode === 'animate' ? '视频描述 (Prompt)' :
                    '分析重点 (可选)'}
                </label>
                <textarea
                  value={mode === 'generate' ? prompt : editPrompt}
                  onChange={(e) => mode === 'generate' ? setPrompt(e.target.value) : setEditPrompt(e.target.value)}
                  placeholder={
                      mode === 'generate' ? "例如：一位穿着土家织锦服饰的少女在茶园采茶，清晨，云雾缭绕..." :
                      mode === 'edit' ? "例如：增加复古滤镜，去掉背景中的路人..." :
                      mode === 'animate' ? "例如：让画面动起来，镜头缓慢推进，光影流转..." :
                      "例如：分析这张图片中的非遗元素，或者识别食材的营养价值..."
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-xi-green focus:border-transparent min-h-[100px] resize-none text-sm"
                />
              </div>

              {/* Aspect Ratio & Size (Only for Generate) */}
              {mode === 'generate' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                      <Ratio size={16} /> 画幅比例
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {aspectRatios.map((ratio) => (
                        <button
                          type="button"
                          key={ratio}
                          onClick={() => setAspectRatio(ratio)}
                          className={`px-2 py-2 text-xs rounded-md border transition-all ${
                            aspectRatio === ratio
                              ? 'bg-xi-green text-white border-xi-green'
                              : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {ratio}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                      <Maximize size={16} /> 画质精度
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {imageSizes.map((size) => (
                        <button
                          type="button"
                          key={size}
                          onClick={() => setImageSize(size)}
                          className={`px-3 py-2 text-sm font-medium rounded-md border transition-all ${
                            imageSize === size
                              ? 'bg-xi-wood text-white border-xi-wood'
                              : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || (mode === 'generate' && !prompt) || ((mode === 'edit' || mode === 'analyze' || mode === 'animate') && !selectedFile)}
                className={`w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white transition-all ${
                  loading
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-xi-green hover:bg-xi-green/90 shadow-xi-green/30 hover:shadow-lg'
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                    {mode === 'animate' ? '视频生成中 (约1-2分钟)...' : '处理中...'}
                  </>
                ) : (
                  <>
                    {mode === 'animate' ? <Film className="mr-2 h-4 w-4" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    {mode === 'generate' ? '生成艺术画作' : 
                     mode === 'edit' ? '执行修改' : 
                     mode === 'animate' ? '生成 Veo 视频' : 
                     '开始分析'}
                  </>
                )}
              </button>
              
              <div className="text-xs text-gray-400 text-center space-y-1">
                 <p>Powered by Google Gemini Models:</p>
                 <p className="font-mono text-[10px]">
                     {mode === 'generate' ? 'gemini-3-pro-image-preview' :
                      mode === 'edit' ? 'gemini-2.5-flash-image (Nano Banana)' :
                      mode === 'animate' ? 'veo-3.1-fast-generate-preview' :
                      'gemini-3-pro-preview'}
                 </p>
              </div>
            </form>
          </div>

          {/* Result Section */}
          <div className="bg-white rounded-2xl shadow-xl p-6 lg:col-span-2 border border-xi-sand min-h-[500px] flex flex-col items-center justify-center relative overflow-hidden">
            {loading ? (
              <div className="text-center z-10">
                 <div className="relative w-20 h-20 mx-auto mb-4">
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-xi-green/20 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-xi-green rounded-full border-t-transparent animate-spin"></div>
                 </div>
                 <p className="text-xi-green font-medium animate-pulse">
                     {mode === 'animate' ? '正在渲染视频，请耐心等待...' : '正在处理您的请求...'}
                 </p>
                 <p className="text-gray-400 text-xs mt-2">Connecting to Google Cloud...</p>
              </div>
            ) : error ? (
              <div className="text-center px-4 z-10">
                 <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 text-red-500 mb-4">
                    <ImageIcon size={24} />
                 </div>
                 <h3 className="text-lg font-medium text-gray-900">操作失败</h3>
                 <p className="mt-2 text-gray-500 text-sm max-w-sm mx-auto">{error}</p>
                 <button 
                   onClick={() => setError(null)}
                   className="mt-4 text-xi-green hover:underline text-sm"
                 >
                   重试
                 </button>
              </div>
            ) : generatedVideo ? (
                <div className="w-full h-full flex flex-col items-center">
                    <div className="relative w-full max-w-lg aspect-video rounded-lg overflow-hidden shadow-2xl bg-black">
                         <video 
                            src={generatedVideo} 
                            controls 
                            autoPlay 
                            loop 
                            className="w-full h-full object-contain"
                         />
                    </div>
                    <a 
                      href={generatedVideo} 
                      download={`xi-yang-veo-${Date.now()}.mp4`}
                      className="mt-6 bg-xi-dark text-white px-6 py-2 rounded-full font-medium flex items-center hover:bg-xi-green transition-colors"
                    >
                      <Download size={18} className="mr-2" />
                      下载视频 (MP4)
                    </a>
                </div>
            ) : generatedImage ? (
              <div className="relative w-full h-full flex flex-col items-center">
                <div className="relative w-full h-full rounded-lg overflow-hidden shadow-2xl bg-black/5 group">
                   <img 
                      src={generatedImage} 
                      alt="Result" 
                      className="w-full h-full object-contain max-h-[600px]" 
                   />
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <a 
                        href={generatedImage} 
                        download={`xi-yang-result-${Date.now()}.png`}
                        className="bg-white text-gray-900 px-6 py-2 rounded-full font-medium flex items-center transform scale-90 group-hover:scale-100 transition-transform"
                      >
                        <Download size={18} className="mr-2" />
                        下载图片
                      </a>
                   </div>
                </div>
                {mode === 'generate' && (
                    <div className="mt-4 flex items-center space-x-4 text-xs text-gray-500">
                        <span className="flex items-center"><Ratio size={12} className="mr-1"/> {aspectRatio}</span>
                        <span className="flex items-center"><Maximize size={12} className="mr-1"/> {imageSize}</span>
                    </div>
                )}
              </div>
            ) : analysisResult ? (
              <div className="w-full h-full p-8 overflow-y-auto">
                 <h3 className="text-xl font-bold text-xi-dark mb-4 flex items-center">
                     <ScanSearch size={24} className="mr-2 text-xi-green"/> 分析报告
                 </h3>
                 <div className="prose prose-stone max-w-none text-gray-600 leading-relaxed whitespace-pre-line">
                     {analysisResult}
                 </div>
              </div>
            ) : (
              <div className="text-center text-gray-400">
                 <div className="inline-block p-4 rounded-full bg-gray-50 mb-4">
                    {mode === 'animate' ? <Film size={48} className="text-gray-300"/> : <ImageIcon size={48} className="text-gray-300" />}
                 </div>
                 <p>
                     {mode === 'analyze' ? '上传图片查看分析结果' : 
                      mode === 'animate' ? '上传图片以生成视频' :
                      '结果将在此处展示'}
                 </p>
                 {mode === 'generate' && <p className="text-sm mt-1">支持 1K/2K/4K 分辨率及多种画幅比例</p>}
              </div>
            )}
            
            {/* Background pattern decoration */}
            {!generatedImage && !analysisResult && !generatedVideo && !loading && (
               <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                    style={{backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '24px 24px'}}>
               </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default DigitalStudio;