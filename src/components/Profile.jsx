import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Camera, 
  Save, 
  CheckCircle2, 
  Shield, 
  Briefcase,
  X,
  Zap,
  RefreshCw,
  Image as ImageIcon,
  Trash2,
  Smile
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export const Profile = () => {
  const { state, updateProfile } = useFinance();
  const [formData, setFormData] = useState({ ...state.user });
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [showImageOptions, setShowImageOptions] = useState(false);
  const [isCameraLoading, setIsCameraLoading] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const streamRef = useRef(null);

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const startCamera = async () => {
    setIsCameraLoading(true);
    setShowCamera(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 400, height: 400, facingMode: 'user' } 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access denied:", err);
      alert("Please grant camera permission to take a photo.");
      setShowCamera(false);
    } finally {
      setIsCameraLoading(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setShowCamera(false);
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      const context = canvas.getContext('2d');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const photoData = canvas.toDataURL('image/jpeg');
      setFormData(prev => ({ ...prev, avatar: photoData }));
      stopCamera();
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatar: reader.result }));
        if (showCamera) stopCamera();
      };
      reader.readAsDataURL(file);
    }
  };

  // Cleanup camera on unmount
  useEffect(() => {
    return () => stopCamera();
  }, []);

  const avatarOptions = [
    'Ritik', 'Abhishek', 'Sanjana', 'Anjali', 'Vikram', 'Priya'
  ].map(seed => `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`);

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <motion.header 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-black tracking-tight flex items-center gap-3">
          <User className="text-brand" /> Profile & Account
        </h2>
        <p className="text-muted-foreground font-medium">Manage your personal identity and security settings.</p>
      </motion.header>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mb-12"
      >
        <div className="h-48 w-full premium-gradient rounded-3xl overflow-hidden opacity-80 shadow-2xl">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
        </div>
        
        <div className="absolute -bottom-8 left-8 flex items-end gap-6 px-4">
          <div className="relative group">
            <div className="w-32 h-32 rounded-3xl premium-gradient p-[3px] shadow-2xl">
              <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[21px] overflow-hidden group-hover:opacity-80 transition-opacity">
                <img 
                  src={formData.avatar} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2">
              <button 
                onClick={() => setShowImageOptions(!showImageOptions)}
                className="p-3 bg-brand text-white rounded-2xl shadow-xl border-4 border-white dark:border-slate-900 hover:scale-110 active:scale-95 transition-all z-10"
                title="Change Profile Photo"
              >
                <Camera size={20} />
              </button>

              <AnimatePresence>
                {showImageOptions && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 10 }}
                    className="absolute bottom-full right-0 mb-4 w-56 glass-card p-2 bg-white/90 dark:bg-slate-900/90 shadow-2xl border-brand/20 z-50 overflow-hidden"
                  >
                    <div className="p-3 mb-2 border-b border-brand/5">
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Select Source</p>
                    </div>
                    <button 
                      onClick={() => {
                        startCamera();
                        setShowImageOptions(false);
                      }}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-brand/10 text-foreground transition-all group"
                    >
                      <Camera size={18} className="group-hover:text-brand" />
                      <span className="text-xs font-bold">Take Live Photo</span>
                    </button>
                    <button 
                      onClick={() => {
                        fileInputRef.current.click();
                        setShowImageOptions(false);
                      }}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-brand/10 text-foreground transition-all group"
                    >
                      <ImageIcon size={18} className="group-hover:text-brand" />
                      <span className="text-xs font-bold">Upload from Gallery</span>
                    </button>
                    <button 
                      onClick={() => {
                        document.getElementById('avatar-options').scrollIntoView({ behavior: 'smooth' });
                        setShowImageOptions(false);
                      }}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-brand/10 text-foreground transition-all group"
                    >
                      <Smile size={18} className="group-hover:text-brand" />
                      <span className="text-xs font-bold">Pick an Avatar</span>
                    </button>
                    <button 
                      onClick={() => {
                        setFormData(prev => ({ ...prev, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=Default` }));
                        setShowImageOptions(false);
                      }}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-rose-500/10 text-rose-500 transition-all group border-t border-brand/5 mt-2 pt-3"
                    >
                      <Trash2 size={18} />
                      <span className="text-xs font-bold">Reset to Default</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          <div className="mb-4">
            <h2 className="text-3xl font-black tracking-tighter text-foreground drop-shadow-sm">
              {formData.name}
            </h2>
            <p className="text-muted-foreground font-bold flex items-center gap-2">
              <Shield size={14} className="text-brand" /> {state.role === 'admin' ? 'Administrator' : 'Viewer Account'}
            </p>
          </div>
        </div>
      </motion.div>

      {showSuccess && (
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed top-8 right-8 z-[100] bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-bold"
        >
          <CheckCircle2 size={24} />
          Profile updated successfully!
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16 px-4">
        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-8">
            <h3 className="text-xl font-black mb-8 flex items-center gap-3">
              <User className="text-brand" /> Personal Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 bg-brand-light rounded-2xl border border-brand/10 font-bold focus:ring-2 focus:ring-brand/30 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email Address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 bg-brand-light rounded-2xl border border-brand/10 font-bold focus:ring-2 focus:ring-brand/30 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Phone Number</label>
                <div className="relative">
                  <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 bg-brand-light rounded-2xl border border-brand/10 font-bold focus:ring-2 focus:ring-brand/30 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Location</label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input 
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 bg-brand-light rounded-2xl border border-brand/10 font-bold focus:ring-2 focus:ring-brand/30 outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">About Me</label>
              <textarea 
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={4}
                className="w-full p-4 bg-brand-light rounded-2xl border border-brand/10 font-bold focus:ring-2 focus:ring-brand/30 outline-none transition-all resize-none"
              />
            </div>

            <div className="mt-10 flex justify-end">
              <button 
                onClick={handleSave}
                className="px-10 py-4 premium-gradient text-white rounded-2xl font-black shadow-lg shadow-brand/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
              >
                <Save size={20} /> Save Profile Changes
              </button>
            </div>
          </div>
        </div>

        {/* Avatar Selection Area */}
        <div className="space-y-6" id="avatar-options">
          <div className="glass-card p-8 h-full">
            <h3 className="text-xl font-black mb-6 flex items-center gap-3">
              <Camera className="text-brand" /> Avatar Style
            </h3>
            <p className="text-xs text-muted-foreground font-bold mb-8 uppercase tracking-widest">Select your digital representative</p>
            
            <div className="grid grid-cols-2 gap-4">
              {avatarOptions.map((url, i) => (
                <button
                  key={i}
                  onClick={() => setFormData(prev => ({ ...prev, avatar: url }))}
                  className={`relative p-1 rounded-2xl border-2 transition-all group ${
                    formData.avatar === url ? 'border-brand bg-brand/5' : 'border-transparent hover:bg-brand-light'
                  }`}
                >
                  <img src={url} alt="Option" className="w-full h-full rounded-xl" />
                  {formData.avatar === url && (
                    <div className="absolute top-2 right-2 bg-brand text-white rounded-full p-1 shadow-lg">
                      <CheckCircle2 size={12} />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-12 p-6 rounded-3xl bg-brand/5 border border-brand/10">
              <div className="flex items-center gap-4 mb-4">
                <Briefcase className="text-brand" size={24} />
                <h4 className="font-black text-sm uppercase tracking-tighter">Pro Tip</h4>
              </div>
              <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                Consistency is key. Use a professional and recognizable avatar to build trust with your financial collaborators.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden File Input for Gallery */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
        accept="image/*" 
        className="hidden" 
      />

      {/* Hidden Canvas for Capture */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Modern Camera Modal */}
      <AnimatePresence>
        {showCamera && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-card max-w-md w-full p-8 border-brand/20 bg-white/90 dark:bg-slate-900/90 shadow-2xl relative"
            >
              <button 
                onClick={stopCamera}
                className="absolute top-4 right-4 p-2 text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
              >
                <X size={20} />
              </button>

              <div className="text-center mb-8">
                <h3 className="text-2xl font-black tracking-tighter">Live Capture</h3>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-1">Ready for your close-up?</p>
              </div>

              <div className="relative aspect-square rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 border-4 border-brand/20 shadow-inner">
                {isCameraLoading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-brand">
                    <RefreshCw className="animate-spin" size={32} />
                    <p className="font-bold text-xs uppercase tracking-widest">Waking up lens...</p>
                  </div>
                )}
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  className={`w-full h-full object-cover transform scale-x-[-1] ${isCameraLoading ? 'opacity-0' : 'opacity-100'} transition-opacity`}
                />
                
                {/* Guide Overlay */}
                <div className="absolute inset-0 border-[20px] border-black/10 pointer-events-none rounded-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-white/30 border-dashed rounded-full pointer-events-none" />
              </div>

              <div className="mt-8 flex flex-col gap-4">
                <button 
                  onClick={capturePhoto}
                  disabled={isCameraLoading}
                  className="w-full py-4 premium-gradient text-white rounded-2xl font-black shadow-xl shadow-brand/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  <Zap size={20} strokeWidth={3} /> CAPTURE PHOTO
                </button>
                <button 
                  onClick={stopCamera}
                  className="w-full py-4 bg-slate-100 dark:bg-slate-800 text-muted-foreground rounded-2xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
