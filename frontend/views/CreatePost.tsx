
import React, { useState, useRef } from 'react';
import { 
  ChevronLeft, 
  Send, 
  Type, 
  Image as ImageIcon, 
  Video, 
  Smile, 
  Hash, 
  ShieldCheck, 
  Paperclip, 
  Play, 
  Layers
} from 'lucide-react';

interface CreatePostProps {
  onBack: () => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ onBack }) => {
  const [content, setContent] = useState('');
  const [selectedType, setSelectedType] = useState('text');
  const [attachments, setAttachments] = useState<{name: string, type: string}[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentAccept, setCurrentAccept] = useState('');

  const types = [
    { id: 'text', label: 'Text', icon: <Type size={18} /> },
    { id: 'image', label: 'Image', icon: <ImageIcon size={18} /> },
    { id: 'video', label: 'Video', icon: <Video size={18} /> },
    { id: 'sticker', label: 'Sticker', icon: <Smile size={18} /> },
  ];

  const handleTriggerFile = (accept: string) => {
    setCurrentAccept(accept);
    setTimeout(() => {
      fileInputRef.current?.click();
    }, 0);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newFiles = Array.from(files).map(f => ({ name: f.name, type: f.type }));
      setAttachments(prev => [...prev, ...newFiles]);
    }
  };

  const attachmentOptions = [
    { id: 'image', label: 'Photo', icon: <ImageIcon size={20} />, color: 'text-blue-400', accept: 'image/*' },
    { id: 'video', label: 'Video', icon: <Play size={20} />, color: 'text-purple-400', accept: 'video/*' },
    { id: 'gif', label: 'GIF', icon: <Layers size={20} />, color: 'text-yellow-400', accept: 'image/gif' },
    { id: 'sticker', label: 'Sticker', icon: <Smile size={20} />, color: 'text-pink-400', accept: 'image/png,image/webp' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept={currentAccept}
        onChange={handleFileChange}
        multiple
      />
      
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="w-12 h-12 rounded-2xl bg-surface border border-white/5 flex items-center justify-center text-gray-400 hover:text-jade-500 hover:border-jade-900/20 transition-all shadow-lg active:scale-95"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold tracking-tight">Create Post</h1>
        <button 
          disabled={!content.trim() && attachments.length === 0}
          className={`px-8 py-3 rounded-2xl font-bold text-sm flex items-center gap-2 transition-all active:scale-95 ${
            (content.trim() || attachments.length > 0)
              ? 'bg-jade-600 text-white shadow-xl shadow-jade-900/30' 
              : 'bg-surface border border-white/5 text-gray-700 cursor-not-allowed'
          }`}
        >
          POST
          <Send size={16} />
        </button>
      </div>

      <div className="bg-surface border border-white/5 rounded-[2.5rem] p-6 space-y-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-jade-600/5 blur-[100px] pointer-events-none" />
        
        <div className="flex bg-black/40 p-1.5 rounded-2xl border border-white/5">
          {types.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                selectedType === type.id 
                  ? 'bg-surface text-off-white shadow-lg shadow-black/40 border border-white/5' 
                  : 'text-gray-600 hover:text-gray-400'
              }`}
            >
              {type.icon}
              <span className="hidden sm:inline">{type.label}</span>
            </button>
          ))}
        </div>

        <textarea 
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's the tea? No one will know it's you..."
          className="w-full h-48 bg-transparent resize-none text-xl font-medium focus:outline-none placeholder:text-gray-800 text-off-white"
        />

        {/* Attachments Section */}
        <div className="border-t border-white/5 pt-6">
          <div className="flex items-center gap-2 mb-4">
            <Paperclip size={14} className="text-gray-600" />
            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Add Attachments</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {attachmentOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleTriggerFile(opt.accept)}
                className="flex items-center gap-2.5 px-4 py-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-white/10 transition-all group"
              >
                <span className={`${opt.color} group-hover:scale-110 transition-transform`}>{opt.icon}</span>
                <span className="text-xs font-bold text-gray-400 group-hover:text-off-white">{opt.label}</span>
              </button>
            ))}
          </div>
          
          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {attachments.map((at, i) => (
                <div key={i} className="px-3 py-1.5 bg-jade-900/20 border border-jade-900/30 rounded-lg text-[10px] font-bold text-jade-500 uppercase flex items-center gap-2 animate-in zoom-in-95 duration-200">
                  <span className="truncate max-w-[120px]">{at.name}</span>
                  <button onClick={() => setAttachments(prev => prev.filter((_, idx) => idx !== i))} className="hover:text-red-400">✕</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-jade-400 hover:border-jade-900/30 transition-all">
            <Hash size={14} />
            Select Topic
          </button>
          <div className="flex items-center gap-2 px-6 py-3 bg-jade-900/5 border border-jade-900/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-jade-500">
            <ShieldCheck size={14} />
            Metadata Clean
          </div>
        </div>
      </div>

      <div className="bg-jade-950/10 border border-jade-900/10 rounded-[2.5rem] p-8 flex items-center gap-6 group">
        <div className="w-16 h-16 rounded-2xl bg-jade-600 flex items-center justify-center text-white flex-shrink-0 group-hover:scale-105 transition-transform shadow-lg shadow-jade-900/20">
          <ShieldCheck size={32} />
        </div>
        <div>
          <h3 className="text-lg font-bold mb-1">Anonymous Post Shield</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            Your location, IP, and device info are stripped before your post reaches the feed. Stay anonymous, stay safe.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
