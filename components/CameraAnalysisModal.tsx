
import React, { useEffect, useRef, useState } from 'react';
import { X, Camera, ShieldCheck, AlertCircle, Sparkles, Loader2, CheckCircle2, ArrowRight, Shield } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";

interface CameraAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface AnalysisResult {
  summary: string;
  glowScore: number;
  recommendations: string[];
  simulatedImageUrl?: string;
}

const CameraAnalysisModal: React.FC<CameraAnalysisModalProps> = ({ isOpen, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const startCamera = async () => {
    setError(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Erro ao acessar câmera:", err);
      setError("Não foi possível acessar sua câmera. Por favor, verifique as permissões do seu navegador.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  useEffect(() => {
    if (isOpen && !analysisResult) {
      startCamera();
    }
    return () => stopCamera();
  }, [isOpen, analysisResult]);

  const handleScan = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    setIsScanning(true);
    
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
      const base64Image = dataUrl.split(',')[1];
      setCapturedImage(dataUrl);

      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // 1. Análise de Texto (Gemini 3 Flash)
        const textAnalysisPromise = ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: [
            {
              parts: [
                { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
                { text: "Analise o rosto nesta imagem como um especialista em estética avançada. Identifique áreas que podem se beneficiar de cuidados (como olheiras, linhas de expressão, poros ou hidratação) e sugira 3 protocolos da Lumina (Limpeza, Glow, Botox ou Drenagem). Retorne apenas o JSON." }
              ]
            }
          ],
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                glowScore: { type: Type.NUMBER },
                recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["summary", "glowScore", "recommendations"]
            }
          }
        });

        // 2. Simulação de Imagem (Gemini 2.5 Flash Image)
        const imageSimulationPromise = ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [
              { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
              { text: "Edite esta imagem para simular o resultado de um tratamento estético facial de luxo. Melhore suavemente o brilho da pele (glow), suavize poros e olheiras, mantendo a aparência natural da pessoa. O resultado deve parecer uma pele extremamente saudável e hidratada." }
            ]
          }
        });

        const [textResponse, imageResponse] = await Promise.all([
          textAnalysisPromise,
          imageSimulationPromise
        ]);

        const textData = JSON.parse(textResponse.text || "{}");
        let simulatedUrl = undefined;

        // Extrair imagem simulada do Gemini 2.5
        for (const part of imageResponse.candidates[0].content.parts) {
          if (part.inlineData) {
            simulatedUrl = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
        }

        setAnalysisResult({
          ...textData,
          simulatedImageUrl: simulatedUrl
        });
        stopCamera();
      } catch (err) {
        console.error("Erro na análise IA:", err);
        setError("Ocorreu um erro durante a simulação. Tente novamente.");
      } finally {
        setIsScanning(false);
      }
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setCapturedImage(null);
    startCamera();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 md:p-6 overflow-y-auto">
      <div className="fixed inset-0 bg-gray-950/95 backdrop-blur-xl" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-6xl md:rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[600px] z-10 my-auto">
        
        {/* Lado Esquerdo: Câmera ou Visualizador de Resultados */}
        <div className="flex-1 bg-[#111827] relative flex items-center justify-center min-h-[400px] md:min-h-0">
          {analysisResult ? (
            <div className="w-full h-full flex flex-col">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-0 relative">
                {/* Comparativo Antes vs Depois (Simulado) */}
                <div className="relative h-full border-r border-white/5">
                  <img src={capturedImage!} alt="Antes" className="w-full h-full object-cover opacity-60" />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-[10px] text-white font-bold uppercase tracking-widest">Antes</div>
                </div>
                <div className="relative h-full">
                  <img src={analysisResult.simulatedImageUrl || capturedImage!} alt="Depois Simulado" className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-dry-rose rounded-full text-[10px] text-white font-bold uppercase tracking-widest">Resultado Simulado ✨</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          ) : error ? (
            <div className="text-white text-center p-12 space-y-6 max-w-sm">
              <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-500">
                <AlertCircle size={40} />
              </div>
              <p className="text-lg font-medium leading-relaxed">{error}</p>
              <button 
                onClick={startCamera} 
                className="w-full py-4 bg-dry-rose rounded-2xl font-bold shadow-lg shadow-dry-rose/20 hover:scale-[1.02] transition-transform"
              >
                Tentar Novamente
              </button>
            </div>
          ) : (
            <>
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 border-[30px] border-[#111827]/40 pointer-events-none"></div>
              
              {/* Moldura de Foco */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 border-2 border-white/20 rounded-[3.5rem] pointer-events-none">
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-dry-rose shadow-[0_0_30px_rgba(212,165,165,0.8)] ${isScanning ? 'animate-scan' : 'hidden'}`}></div>
                <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-dry-rose rounded-tl-xl"></div>
                <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-dry-rose rounded-tr-xl"></div>
                <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-dry-rose rounded-bl-xl"></div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-dry-rose rounded-br-xl"></div>
              </div>

              {!isScanning && stream && (
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
                  <button 
                    onClick={handleScan}
                    className="bg-white p-6 rounded-full hover:scale-110 transition-all group shadow-[0_0_50px_rgba(0,0,0,0.5)] active:scale-95"
                  >
                    <Camera size={32} className="text-gray-900 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              )}

              {isScanning && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center text-white space-y-6">
                  <Loader2 className="animate-spin text-dry-rose" size={56} />
                  <div className="text-center space-y-2">
                    <p className="font-bold tracking-widest uppercase text-sm">Escaneando sua pele...</p>
                    <p className="text-white/60 text-xs italic">Nossa IA está simulando o brilho ideal para você</p>
                  </div>
                </div>
              )}
            </>
          )}
          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Lado Direito: Dashboard de Análise */}
        <div className="w-full md:w-[450px] p-10 md:p-14 flex flex-col justify-center bg-white space-y-10 relative">
          <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-gray-900 transition-colors">
            <X size={28} />
          </button>

          {!analysisResult ? (
            <>
              <div className="space-y-6">
                <div className="flex items-center space-x-2 text-dry-rose/80 font-bold text-[10px] uppercase tracking-[0.3em]">
                  <Shield size={14} />
                  <span>Privacidade Garantida</span>
                </div>
                <div className="space-y-3">
                  <h3 className="text-4xl font-serif text-gray-900 leading-tight">Análise Facial <br/><span className="italic">Inteligente</span></h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Posicione seu rosto no centro da tela. Nossa tecnologia de IA irá analisar a textura e contornos para sugerir os melhores protocolos Lumina para você.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 rounded-full border border-gray-100 bg-gray-50 flex items-center justify-center font-bold text-gray-400 text-[10px] shrink-0 mt-1">1</div>
                  <p className="text-sm text-gray-600">Certifique-se de estar em um local iluminado.</p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 rounded-full border border-gray-100 bg-gray-50 flex items-center justify-center font-bold text-gray-400 text-[10px] shrink-0 mt-1">2</div>
                  <p className="text-sm text-gray-600">Remova óculos ou acessórios que cubram o rosto.</p>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <p className="text-[10px] text-gray-300 italic text-center leading-relaxed">
                  Nenhuma imagem é salva em nossos servidores durante este processo. Sua privacidade é nossa prioridade.
                </p>
              </div>
            </>
          ) : (
            <div className="space-y-8 animate-in slide-in-from-right duration-700">
               <div className="space-y-2">
                 <h3 className="text-2xl font-serif text-gray-900 italic">Seu Plano de Beleza</h3>
                 <p className="text-gray-500 text-sm italic">Glow Score: <span className="text-dry-rose font-bold">{analysisResult.glowScore}%</span></p>
                 <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-dry-rose animate-grow-width" style={{ width: `${analysisResult.glowScore}%` }}></div>
                 </div>
               </div>

               <div className="p-5 bg-nude/40 rounded-3xl border border-dry-rose/5">
                 <p className="text-sm text-gray-700 leading-relaxed font-medium italic">
                   "{analysisResult.summary}"
                 </p>
               </div>

               <div className="space-y-4">
                 <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">Tratamentos Sugeridos:</h4>
                 <div className="space-y-2">
                    {analysisResult.recommendations.map((rec, i) => (
                      <div key={i} className="flex items-center space-x-3 text-sm text-gray-700">
                        <CheckCircle2 size={16} className="text-dry-rose" />
                        <span>{rec}</span>
                      </div>
                    ))}
                 </div>
               </div>

               <div className="space-y-4 pt-6">
                 <button 
                  onClick={() => { onClose(); window.location.hash = '#contato'; }}
                  className="w-full bg-gray-900 text-white py-5 rounded-2xl font-bold flex items-center justify-center group shadow-xl hover:bg-black transition-all"
                 >
                   Falar com Consultora
                   <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                 </button>
                 <button onClick={handleReset} className="w-full text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-gray-900 transition-colors">
                   Refazer Scan
                 </button>
               </div>
            </div>
          )}
        </div>

      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes growWidth {
          from { width: 0; }
        }
        .animate-scan {
          animation: scan 3s ease-in-out infinite;
        }
        .animate-grow-width {
          animation: growWidth 1.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default CameraAnalysisModal;
