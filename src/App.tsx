import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, FileText, Mic, Clapperboard, Hash, Search, Type, Video, Loader2, Key, AlertCircle, Volume2, Download, Twitter, Facebook, Share2, Square } from 'lucide-react';
import { scripts, ScriptData } from './data';
import { GoogleGenAI } from '@google/genai';

declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

export default function App() {
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const has = await window.aistudio.hasSelectedApiKey();
        setHasKey(has);
      } else {
        setHasKey(true); // Fallback if not in AI Studio
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasKey(true);
    }
  };

  if (hasKey === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-100">
        <Loader2 className="w-8 h-8 animate-spin text-stone-500" />
      </div>
    );
  }

  if (!hasKey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-100 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center space-y-6">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto">
            <Key className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-stone-900 mb-2">API Key Required</h1>
            <p className="text-stone-600 mb-4">
              To generate high-quality Pixar-style videos using Veo, you must select a paid Google Cloud API key.
            </p>
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline text-sm block mb-4">
              Learn more about billing and paid projects
            </a>
          </div>
          <button
            onClick={handleSelectKey}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
          >
            Select API Key
          </button>
        </div>
      </div>
    );
  }

  return <MainApp resetKey={() => setHasKey(false)} />;
}

function MainApp({ resetKey }: { resetKey: () => void }) {
  const [activeScript, setActiveScript] = useState(scripts[0]);
  const [videos, setVideos] = useState<Record<string, string>>({});
  const [generating, setGenerating] = useState<Record<string, boolean>>({});
  const [progressMsg, setProgressMsg] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState<Record<string, string>>({});
  const [playingAudio, setPlayingAudio] = useState<Record<string, boolean>>({});
  const [activeSubtitle, setActiveSubtitle] = useState<string | null>(null);
  const [isPlayingFull, setIsPlayingFull] = useState<boolean>(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const isCancelledRef = useRef<boolean>(false);

  const stopFullVideo = () => {
    isCancelledRef.current = true;
    if (currentSourceRef.current) {
      currentSourceRef.current.stop();
    }
    setIsPlayingFull(false);
    setActiveSubtitle(null);
  };

  const handlePlayFullVideo = async (script: ScriptData) => {
    if (isPlayingFull) return;
    setIsPlayingFull(true);
    isCancelledRef.current = false;
    setActiveSubtitle("Buffering audio...");

    try {
      // @ts-ignore
      const apiKey = (typeof process !== 'undefined' && process.env?.API_KEY) || (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) || '';
      const ai = new GoogleGenAI({ apiKey: apiKey });

      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const audioContext = audioContextRef.current;

      const fetchAudio = async (text: string) => {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash-preview-tts",
          contents: [{ parts: [{ text }] }],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: script.voiceName },
              },
            },
          },
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (!base64Audio) throw new Error("No audio data returned");

        const binaryString = window.atob(base64Audio);
        const bytes = new Uint8Array(binaryString.length);
        for (let j = 0; j < binaryString.length; j++) {
          bytes[j] = binaryString.charCodeAt(j);
        }
        
        let audioBuffer: AudioBuffer;
        try {
          audioBuffer = await audioContext.decodeAudioData(bytes.buffer.slice(0));
        } catch (e) {
          const int16Array = new Int16Array(bytes.buffer);
          audioBuffer = audioContext.createBuffer(1, int16Array.length, 24000);
          const channelData = audioBuffer.getChannelData(0);
          for (let j = 0; j < int16Array.length; j++) {
            channelData[j] = int16Array[j] / 32768.0;
          }
        }
        return audioBuffer;
      };

      let nextBufferPromise = fetchAudio(script.dialogue[0].text);

      for (let i = 0; i < script.dialogue.length; i++) {
        if (isCancelledRef.current) break;
        
        const audioBuffer = await nextBufferPromise;
        
        if (i + 1 < script.dialogue.length) {
          nextBufferPromise = fetchAudio(script.dialogue[i + 1].text);
        }
        
        if (isCancelledRef.current) break;
        
        setActiveSubtitle(script.dialogue[i].text);
        
        await new Promise<void>((resolve) => {
          const source = audioContext.createBufferSource();
          source.buffer = audioBuffer;
          source.connect(audioContext.destination);
          source.onended = () => resolve();
          currentSourceRef.current = source;
          source.start(0);
        });
      }

    } catch (error: any) {
      console.error("Full Video Playback Error:", error);
      if (error.message?.includes("Requested entity was not found") || error.message?.includes("API key not valid")) {
         resetKey();
      } else {
         alert(`Failed to play video with audio: ${error.message}`);
      }
    } finally {
      setIsPlayingFull(false);
      setActiveSubtitle(null);
      currentSourceRef.current = null;
    }
  };

  const handleGenerateVideo = async (script: ScriptData) => {
    try {
      setGenerating(prev => ({ ...prev, [script.id]: true }));
      setErrorMsg(prev => ({ ...prev, [script.id]: '' }));
      setProgressMsg(prev => ({ ...prev, [script.id]: 'Initializing video generation...' }));

      // @ts-ignore
      const apiKey = (typeof process !== 'undefined' && process.env?.API_KEY) || (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) || '';
      const ai = new GoogleGenAI({ apiKey: apiKey });

      const actions = script.dialogue.map(d => d.action).filter(Boolean).join(', ');
      const prompt = `Pixar-style 3D animation. ${script.sceneDescription} The character ${script.character} is highly animated and expressive. Specific actions to include: ${actions}. Cinematic lighting, dynamic camera movements, engaging and energetic tone.`;

      setProgressMsg(prev => ({ ...prev, [script.id]: 'Submitting prompt to Veo...' }));

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          resolution: '1080p',
          aspectRatio: '16:9'
        }
      });

      setProgressMsg(prev => ({ ...prev, [script.id]: 'Generating video... This may take a few minutes.' }));

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        setProgressMsg(prev => ({ ...prev, [script.id]: 'Still generating... Pixar magic takes time! ✨' }));
        operation = await ai.operations.getVideosOperation({operation: operation});
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!downloadLink) {
        throw new Error("No video URI returned from the operation.");
      }

      setProgressMsg(prev => ({ ...prev, [script.id]: 'Downloading your video...' }));

      const response = await fetch(downloadLink, {
        method: 'GET',
        headers: {
          'x-goog-api-key': apiKey || '',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to download video: ${response.statusText}`);
      }

      const blob = await response.blob();
      const videoUrl = URL.createObjectURL(blob);

      setVideos(prev => ({ ...prev, [script.id]: videoUrl }));
    } catch (error: any) {
      console.error("Video generation error:", error);
      if (error.message?.includes("Requested entity was not found") || error.message?.includes("API key not valid")) {
         resetKey();
      } else {
         setErrorMsg(prev => ({ ...prev, [script.id]: `Failed to generate video: ${error.message}` }));
      }
    } finally {
      setGenerating(prev => ({ ...prev, [script.id]: false }));
      setProgressMsg(prev => ({ ...prev, [script.id]: '' }));
    }
  };

  const handlePlayAudio = async (script: ScriptData, text: string, idx: number) => {
    const lineKey = `${script.id}-${idx}`;
    if (playingAudio[lineKey]) return;

    try {
      setPlayingAudio(prev => ({ ...prev, [lineKey]: true }));
      
      // @ts-ignore
      const apiKey = (typeof process !== 'undefined' && process.env?.API_KEY) || (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) || '';
      const ai = new GoogleGenAI({ apiKey: apiKey });

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text }] }],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: script.voiceName },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        throw new Error("No audio data returned");
      }

      const binaryString = window.atob(base64Audio);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      let audioBuffer: AudioBuffer;
      try {
        audioBuffer = await audioContext.decodeAudioData(bytes.buffer.slice(0));
      } catch (e) {
        const int16Array = new Int16Array(bytes.buffer);
        audioBuffer = audioContext.createBuffer(1, int16Array.length, 24000);
        const channelData = audioBuffer.getChannelData(0);
        for (let i = 0; i < int16Array.length; i++) {
          channelData[i] = int16Array[i] / 32768.0;
        }
      }

      const source = audioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContext.destination);
      source.onended = () => {
        setPlayingAudio(prev => ({ ...prev, [lineKey]: false }));
      };
      source.start(0);

    } catch (error: any) {
      console.error("TTS Error:", error);
      setPlayingAudio(prev => ({ ...prev, [lineKey]: false }));
      if (error.message?.includes("Requested entity was not found") || error.message?.includes("API key not valid")) {
         resetKey();
      } else {
         alert(`Failed to generate audio: ${error.message}`);
      }
    }
  };

  const handleExport = (format: 'txt' | 'json') => {
    let content = '';
    let filename = `${activeScript.id}.${format}`;
    let mimeType = 'text/plain';

    if (format === 'json') {
      content = JSON.stringify(activeScript, null, 2);
      mimeType = 'application/json';
    } else {
      content = `TITLE: ${activeScript.title}
STARRING: ${activeScript.character}

HOOK (First 3 Seconds):
"${activeScript.hook}"

SCENE DESCRIPTION:
${activeScript.sceneDescription}

VOICE TONE:
${activeScript.voiceTone}

DIALOGUE:
${activeScript.dialogue.map(line => `${line.speaker}${line.action ? ` (${line.action})` : ''}: ${line.text}`).join('\n\n')}

ON-SCREEN CAPTIONS:
${activeScript.captions.map(c => `- ${c}`).join('\n')}

SEO METADATA:
Title: ${activeScript.seoTitle}
Description: ${activeScript.seoDescription}
Tags: ${activeScript.seoTags.join(', ')}
`;
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleShare = (platform: 'twitter' | 'facebook') => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Check out this animated health short: ${activeScript.title} starring ${activeScript.character}!`);
    const hashtags = activeScript.seoTags.map(tag => tag.replace('#', '')).join(',');

    let shareUrl = '';
    if (platform === 'twitter') {
      shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}&hashtags=${hashtags}`;
    } else if (platform === 'facebook') {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 font-sans flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-80 bg-white border-r border-stone-200 flex-shrink-0 flex flex-col h-auto md:h-screen sticky top-0 z-10">
        <div className="p-6 border-b border-stone-200">
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">Pixar Shorts</h1>
          <p className="text-sm text-stone-500 mt-1">Health & Wellness Series</p>
        </div>
        <div className="flex-1 overflow-x-auto md:overflow-y-auto p-4 flex md:flex-col gap-2">
          {scripts.map((script) => (
            <button
              key={script.id}
              onClick={() => setActiveScript(script)}
              className={`flex items-center gap-4 p-3 rounded-xl text-left transition-all flex-shrink-0 md:flex-shrink ${
                activeScript.id === script.id
                  ? `${script.lightColor} ${script.ringColor} ring-2 shadow-sm`
                  : 'hover:bg-stone-50'
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-sm ${script.color}`}>
                {script.emoji}
              </div>
              <div className="hidden md:block">
                <div className="font-semibold text-stone-900">{script.character}</div>
                <div className="text-xs text-stone-500 truncate w-40">{script.title}</div>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScript.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="max-w-5xl mx-auto space-y-8"
          >
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-lg ${activeScript.color}`}>
                  {activeScript.emoji}
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-900">
                    {activeScript.title}
                  </h2>
                  <p className={`text-lg font-medium mt-2 ${activeScript.textColor}`}>
                    Starring {activeScript.character}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 mr-2">
                  <button
                    onClick={() => handleShare('twitter')}
                    className="p-2 text-stone-400 hover:text-[#1DA1F2] hover:bg-stone-100 rounded-full transition-colors"
                    title="Share on Twitter"
                  >
                    <Twitter className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleShare('facebook')}
                    className="p-2 text-stone-400 hover:text-[#4267B2] hover:bg-stone-100 rounded-full transition-colors"
                    title="Share on Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </button>
                </div>
                <div className="w-px h-8 bg-stone-200 mr-2 hidden md:block"></div>
                <button
                  onClick={() => handleExport('txt')}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 rounded-lg shadow-sm hover:bg-stone-50 text-sm font-semibold text-stone-700 transition-colors"
                >
                  <Download className="w-4 h-4" /> TXT
                </button>
                <button
                  onClick={() => handleExport('json')}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 rounded-lg shadow-sm hover:bg-stone-50 text-sm font-semibold text-stone-700 transition-colors"
                >
                  <Download className="w-4 h-4" /> JSON
                </button>
              </div>
            </header>

            {/* Hook */}
            <section className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 relative overflow-hidden">
              <div className={`absolute left-0 top-0 bottom-0 w-2 ${activeScript.color}`} />
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-2 flex items-center gap-2">
                <Play className="w-4 h-4" /> The Hook (First 3 Seconds)
              </h3>
              <p className="text-xl md:text-2xl font-medium text-stone-900 italic">
                "{activeScript.hook}"
              </p>
            </section>

            {/* Video Generation Section */}
            <section className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-4 flex items-center gap-2">
                <Video className="w-4 h-4" /> Generated Video
              </h3>

              {videos[activeScript.id] ? (
                <div className="relative rounded-xl overflow-hidden bg-black aspect-video shadow-inner">
                  <video
                    src={videos[activeScript.id]}
                    controls={!isPlayingFull}
                    autoPlay
                    loop
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Subtitle Overlay */}
                  <AnimatePresence>
                    {activeSubtitle && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute bottom-8 left-0 right-0 px-8 text-center pointer-events-none"
                      >
                        <span 
                          className="bg-black/75 text-white text-xl md:text-2xl font-bold px-4 py-2 rounded-lg inline-block shadow-lg"
                          style={{ textShadow: '2px 2px 0 #000' }}
                        >
                          {activeSubtitle}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Play/Stop Controls */}
                  {!isPlayingFull ? (
                    <button 
                      onClick={() => handlePlayFullVideo(activeScript)} 
                      className="absolute top-4 right-4 bg-white/90 text-stone-900 px-4 py-2 rounded-lg font-bold shadow-lg flex items-center gap-2 hover:bg-white transition-colors"
                    >
                       <Play className="w-4 h-4" /> Play with Audio & Subtitles
                    </button>
                  ) : (
                    <button 
                      onClick={stopFullVideo} 
                      className="absolute top-4 right-4 bg-red-500/90 text-white px-4 py-2 rounded-lg font-bold shadow-lg flex items-center gap-2 hover:bg-red-500 transition-colors"
                    >
                       <Square className="w-4 h-4" /> Stop
                    </button>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-stone-200 rounded-xl bg-stone-50 text-center">
                  {generating[activeScript.id] ? (
                    <div className="space-y-4">
                      <Loader2 className="w-8 h-8 animate-spin text-blue-500 mx-auto" />
                      <p className="text-stone-600 font-medium">{progressMsg[activeScript.id]}</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${activeScript.lightColor} ${activeScript.textColor}`}>
                        <Clapperboard className="w-8 h-8" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-stone-900">Bring this script to life!</h4>
                        <p className="text-stone-500 max-w-md mx-auto mt-1">
                          Generate a Pixar-style animated video using Google's Veo model. This process takes a few minutes.
                        </p>
                      </div>
                      {errorMsg[activeScript.id] && (
                        <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg text-sm text-left max-w-md mx-auto">
                          <AlertCircle className="w-5 h-5 flex-shrink-0" />
                          <p>{errorMsg[activeScript.id]}</p>
                        </div>
                      )}
                      <button
                        onClick={() => handleGenerateVideo(activeScript)}
                        disabled={generating[activeScript.id]}
                        className="bg-stone-900 hover:bg-stone-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center gap-2 mx-auto"
                      >
                        <Play className="w-4 h-4" /> Generate Video
                      </button>
                    </div>
                  )}
                </div>
              )}
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Script */}
              <div className="lg:col-span-2 space-y-8">
                <section className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-6 flex items-center gap-2">
                    <FileText className="w-4 h-4" /> Dialogue Script
                  </h3>
                  <div className="space-y-6">
                    {activeScript.dialogue.map((line, idx) => (
                      <div key={idx} className="flex gap-4">
                        <div className="flex-shrink-0 mt-1">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${activeScript.lightColor}`}>
                            {activeScript.emoji}
                          </div>
                        </div>
                        <div>
                          <div className="font-bold text-stone-900 flex items-center gap-2">
                            {line.speaker}
                            <button
                              onClick={() => handlePlayAudio(activeScript, line.text, idx)}
                              disabled={playingAudio[`${activeScript.id}-${idx}`]}
                              className={`p-1 rounded-full hover:bg-stone-100 transition-colors ${playingAudio[`${activeScript.id}-${idx}`] ? 'text-blue-500' : 'text-stone-400 hover:text-stone-600'}`}
                              title="Play dialogue"
                            >
                              {playingAudio[`${activeScript.id}-${idx}`] ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                <Volume2 className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                          {line.action && (
                            <div className="text-sm text-stone-500 italic mb-1">({line.action})</div>
                          )}
                          <div className="text-stone-800 leading-relaxed">{line.text}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-4 flex items-center gap-2">
                    <Clapperboard className="w-4 h-4" /> Scene Description
                  </h3>
                  <p className="text-stone-700 leading-relaxed">
                    {activeScript.sceneDescription}
                  </p>
                </section>
              </div>

              {/* Right Column: Meta */}
              <div className="space-y-8">
                <section className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-4 flex items-center gap-2">
                    <Mic className="w-4 h-4" /> Voice Tone
                  </h3>
                  <p className="text-stone-700 font-medium">
                    {activeScript.voiceTone}
                  </p>
                </section>

                <section className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-4 flex items-center gap-2">
                    <Type className="w-4 h-4" /> On-Screen Captions
                  </h3>
                  <ul className="space-y-2">
                    {activeScript.captions.map((caption, idx) => (
                      <li key={idx} className="bg-stone-100 px-3 py-2 rounded-lg text-sm font-bold text-stone-800 text-center uppercase tracking-wide">
                        {caption}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="bg-stone-900 rounded-2xl p-6 shadow-sm text-stone-300">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-4 flex items-center gap-2">
                    <Search className="w-4 h-4" /> SEO Metadata
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs text-stone-500 uppercase tracking-wider mb-1">Title</div>
                      <div className="text-white font-medium">{activeScript.seoTitle}</div>
                    </div>
                    <div>
                      <div className="text-xs text-stone-500 uppercase tracking-wider mb-1">Description</div>
                      <div className="text-sm leading-relaxed">{activeScript.seoDescription}</div>
                    </div>
                    <div>
                      <div className="text-xs text-stone-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Hash className="w-3 h-3" /> Tags
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeScript.seoTags.map((tag, idx) => (
                          <span key={idx} className="bg-stone-800 text-stone-300 px-2 py-1 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
