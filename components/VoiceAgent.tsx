import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, X, Activity, Volume2, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { ensureApiKey } from '../services/geminiService';

export const VoiceAgent: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isActive, setIsActive] = useState(false);
    const [status, setStatus] = useState<'idle' | 'connecting' | 'listening' | 'speaking'>('idle');
    const [volume, setVolume] = useState(0);

    // Audio Refs
    const inputContextRef = useRef<AudioContext | null>(null);
    const outputContextRef = useRef<AudioContext | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const processorRef = useRef<ScriptProcessorNode | null>(null);
    const nextStartTimeRef = useRef<number>(0);
    const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
    const sessionRef = useRef<any>(null);

    // Initialize Audio
    const initAudio = async () => {
        try {
            await ensureApiKey();
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            setStatus('connecting');
            
            const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            
            inputContextRef.current = inputCtx;
            outputContextRef.current = outputCtx;

            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            streamRef.current = stream;

            const sessionPromise = ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-12-2025',
                callbacks: {
                    onopen: () => {
                        console.log('Gemini Live Connected');
                        setStatus('listening');
                        
                        // Setup Input Streaming
                        const source = inputCtx.createMediaStreamSource(stream);
                        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
                        processorRef.current = processor;

                        processor.onaudioprocess = (e) => {
                            if (!isActive) return; // Stop sending if inactive
                            const inputData = e.inputBuffer.getChannelData(0);
                            
                            // Calculate volume for visualization
                            let sum = 0;
                            for (let i = 0; i < inputData.length; i++) sum += inputData[i] * inputData[i];
                            setVolume(Math.sqrt(sum / inputData.length) * 10);

                            const pcmBlob = createBlob(inputData);
                            sessionPromise.then((session) => {
                                session.sendRealtimeInput({ media: pcmBlob });
                            });
                        };

                        source.connect(processor);
                        processor.connect(inputCtx.destination);
                    },
                    onmessage: async (message: LiveServerMessage) => {
                        const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
                        
                        if (base64Audio && outputCtx) {
                            setStatus('speaking');
                            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
                            
                            const audioBuffer = await decodeAudioData(
                                decode(base64Audio),
                                outputCtx,
                                24000,
                                1
                            );

                            const source = outputCtx.createBufferSource();
                            source.buffer = audioBuffer;
                            source.connect(outputCtx.destination);
                            
                            source.onended = () => {
                                sourcesRef.current.delete(source);
                                if (sourcesRef.current.size === 0) setStatus('listening');
                            };

                            source.start(nextStartTimeRef.current);
                            nextStartTimeRef.current += audioBuffer.duration;
                            sourcesRef.current.add(source);
                        }
                    },
                    onclose: () => {
                        console.log('Live Session Closed');
                        setStatus('idle');
                    },
                    onerror: (e) => {
                        console.error('Live API Error', e);
                        setStatus('idle');
                    }
                },
                config: {
                    responseModalities: [Modality.AUDIO],
                    speechConfig: {
                        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
                    },
                    systemInstruction: "You are a helpful, culturally knowledgeable guide for the 'Xi Yang Chuan Xin' platform. You know about Enshi selenium wellness, Tujia brocade (Xilankapu), and traditional tea ceremonies. Keep answers brief and conversational."
                }
            });
            
            sessionRef.current = sessionPromise;
            setIsActive(true);

        } catch (error) {
            console.error("Failed to start voice agent", error);
            setStatus('idle');
            alert("Could not start Voice Agent. Please check microphone permissions.");
        }
    };

    const disconnect = () => {
        setIsActive(false);
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }
        if (processorRef.current && inputContextRef.current) {
            processorRef.current.disconnect();
        }
        if (inputContextRef.current) inputContextRef.current.close();
        if (outputContextRef.current) outputContextRef.current.close();
        if (sessionRef.current) {
            sessionRef.current.then((s: any) => s.close && s.close());
        }
        setStatus('idle');
        setVolume(0);
    };

    // Utils
    function createBlob(data: Float32Array) {
        const l = data.length;
        const int16 = new Int16Array(l);
        for (let i = 0; i < l; i++) {
            int16[i] = data[i] * 32768;
        }
        const bytes = new Uint8Array(int16.buffer);
        let binary = '';
        for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
        return {
            data: btoa(binary),
            mimeType: 'audio/pcm;rate=16000'
        };
    }

    function decode(base64: string) {
        const binaryString = atob(base64);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
        return bytes;
    }

    async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number) {
        const dataInt16 = new Int16Array(data.buffer);
        const frameCount = dataInt16.length / numChannels;
        const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
        for (let channel = 0; channel < numChannels; channel++) {
            const channelData = buffer.getChannelData(channel);
            for (let i = 0; i < frameCount; i++) {
                channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
            }
        }
        return buffer;
    }

    useEffect(() => {
        return () => disconnect();
    }, []);

    const toggleAgent = () => {
        if (isOpen) {
            setIsOpen(false);
            disconnect();
        } else {
            setIsOpen(true);
            initAudio();
        }
    };

    return (
        <>
            {/* Floating Trigger Button */}
            <button
                onClick={toggleAgent}
                className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center ${
                    isOpen ? 'bg-xi-red scale-110' : 'bg-xi-green hover:bg-xi-wood'
                } text-white`}
            >
                {isOpen ? <X size={24} /> : <Mic size={24} />}
            </button>

            {/* Agent Interface */}
            {isOpen && (
                <div className="fixed bottom-24 right-6 z-50 w-80 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-xi-green/20 overflow-hidden animate-fadeIn">
                    <div className="bg-gradient-to-r from-xi-green to-xi-wood p-4 flex items-center justify-between text-white">
                        <div className="flex items-center gap-2">
                            <Sparkles size={18} />
                            <span className="font-serif font-bold">AI 语音导览</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs bg-black/20 px-2 py-1 rounded-full">
                            <span className={`w-2 h-2 rounded-full ${status === 'idle' ? 'bg-gray-400' : 'bg-green-400 animate-pulse'}`}></span>
                            {status === 'connecting' ? '连接中...' : status === 'speaking' ? '讲解中' : '聆听中'}
                        </div>
                    </div>

                    <div className="p-6 flex flex-col items-center justify-center h-48 bg-gray-50/50">
                        {status === 'connecting' ? (
                            <Loader2 className="animate-spin text-xi-wood mb-2" size={32} />
                        ) : (
                            <div className="relative flex items-center justify-center w-24 h-24">
                                {/* Visualizer Rings */}
                                <div className="absolute inset-0 bg-xi-green/10 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
                                <div 
                                    className="absolute inset-0 bg-xi-green/20 rounded-full transition-transform duration-75"
                                    style={{ transform: `scale(${1 + volume})` }}
                                ></div>
                                <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-xi-green to-xi-wood rounded-full flex items-center justify-center text-white shadow-lg">
                                    {status === 'speaking' ? <Volume2 size={24} className="animate-bounce" /> : <Mic size={24} />}
                                </div>
                            </div>
                        )}
                        <p className="mt-6 text-sm text-gray-500 font-light text-center px-4">
                            {status === 'connecting' ? "正在连接 Gemini Live..." : 
                             status === 'speaking' ? "正在为您讲解..." : 
                             "请说话，我在听 (Live Mode)"}
                        </p>
                    </div>

                    <div className="p-3 bg-gray-100 text-[10px] text-gray-400 text-center border-t border-gray-200">
                        Powered by Gemini 2.5 Flash Native Audio
                    </div>
                </div>
            )}
        </>
    );
};
