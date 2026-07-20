import Image from 'next/image';

export default function FlowPage() {
  return (
    <main className="flex-1 mt-touch-target-min md:mt-0 md:ml-80 pt-[calc(theme(spacing.touch-target-min)+4px)] md:pt-6 pb-safe mb-16 md:mb-0 w-full max-w-container-max mx-auto px-margin-mobile md:px-gutter flex flex-col md:flex-row gap-gutter h-full">
      {/* Chat Flow Area (Left/Main) */}
      <section className="flex-1 max-w-[800px] flex flex-col h-[calc(100vh-theme(spacing.touch-target-min)-5rem)] md:h-[calc(100vh-theme(spacing.touch-target-min)-2rem)] pt-6">
        
        {/* Context Header */}
        <div className="mb-6">
          <h1 className="font-headline-md text-headline-md md:font-headline-lg md:text-headline-lg text-primary mb-2">Income Certificate</h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant">Filing for Academic Year 2023-24</p>
        </div>
        
        {/* Scrollable Chat Stream */}
        <div className="flex-1 overflow-y-auto flex flex-col gap-6 pb-24 scroll-smooth no-scrollbar" id="chat-stream">
          
          {/* AI Message 1 (History) */}
          <div className="flex gap-4 max-w-[90%]">
            <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-on-primary shadow-sm">
              <span className="material-symbols-outlined text-sm">smart_toy</span>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl rounded-tl-sm p-4 text-on-surface font-body-md shadow-sm">
              <p>Let's get started on your Income Certificate. First, I need to verify your basic identity.</p>
            </div>
          </div>
          
          {/* User Message 1 (History) */}
          <div className="flex gap-4 max-w-[90%] self-end flex-row-reverse">
            <div className="bg-primary rounded-2xl rounded-tr-sm p-4 text-on-primary font-body-md shadow-sm">
              <p>Okay, what do you need?</p>
            </div>
          </div>
          
          {/* AI Message 2 (Active Prompt) */}
          <div className="flex gap-4 max-w-[90%]">
            <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-on-primary shadow-sm relative">
              <span className="material-symbols-outlined text-sm">smart_toy</span>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-on-tertiary-container rounded-full border-2 border-surface animate-pulse"></div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl rounded-tl-sm p-4 text-on-surface font-body-md shadow-sm w-full">
              <p className="mb-4">Please provide proof of your educational qualification. You can upload your 10th Marksheet or manually enter your Roll Number.</p>
              
              {/* Action Card: Document Upload / Manual Entry */}
              <div className="bg-surface rounded-xl p-1 shadow-inner border border-surface-variant">
                {/* Tabs */}
                <div className="flex rounded-lg p-1 bg-surface-container-high gap-1 mb-3">
                  <button className="flex-1 py-2 px-3 rounded-md bg-surface-container-lowest shadow-sm font-interactive-lg text-interactive-lg text-primary text-sm flex items-center justify-center gap-2 transition-all cursor-pointer">
                    <span className="material-symbols-outlined text-base">upload_file</span>
                    Upload Document
                  </button>
                  <button className="flex-1 py-2 px-3 rounded-md text-on-surface-variant hover:text-on-surface font-interactive-lg text-interactive-lg text-sm flex items-center justify-center gap-2 transition-all cursor-pointer">
                    <span className="material-symbols-outlined text-base">keyboard</span>
                    Enter Manually
                  </button>
                </div>
                
                {/* Upload Area */}
                <div className="border-2 border-dashed border-outline-variant rounded-lg p-6 flex flex-col items-center justify-center text-center bg-surface-container-lowest hover:bg-surface-container-low transition-colors cursor-pointer group focus-within:ring-2 focus-within:ring-secondary-container outline-none" tabIndex={0}>
                  <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed mb-3 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-2xl">document_scanner</span>
                  </div>
                  <h3 className="font-interactive-lg text-interactive-lg text-on-surface mb-1 text-base">Tap to scan or upload</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">Supports JPEG, PNG, PDF (Max 5MB)</p>
                  <div className="flex gap-3 w-full max-w-xs">
                    <button className="flex-1 h-touch-target-min rounded-full border border-outline-variant bg-surface flex items-center justify-center gap-2 text-primary font-interactive-lg text-interactive-lg text-sm hover:bg-surface-variant transition-colors cursor-pointer">
                      <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                      Camera
                    </button>
                    <button className="flex-1 h-touch-target-min rounded-full border border-outline-variant bg-surface flex items-center justify-center gap-2 text-primary font-interactive-lg text-interactive-lg text-sm hover:bg-surface-variant transition-colors cursor-pointer">
                      <span className="material-symbols-outlined text-[20px]">image</span>
                      Gallery
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Fixed Bottom Input Area (Chat Box) */}
        <div className="absolute bottom-16 md:bottom-0 left-0 w-full bg-gradient-to-t from-surface-bg via-surface-bg to-transparent pt-8 pb-4 px-margin-mobile md:px-0 md:relative z-10 md:w-auto md:bg-none">
          <div className="max-w-[800px] mx-auto bg-surface-container-lowest rounded-full shadow-sm border border-outline-variant flex items-center p-2 focus-within:ring-2 focus-within:ring-secondary-container focus-within:border-secondary-container transition-all">
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer">
              <span className="material-symbols-outlined">add</span>
            </button>
            <input aria-label="Message input" className="flex-1 bg-transparent border-none outline-none focus:ring-0 font-body-md text-on-surface placeholder:text-on-surface-variant/60 px-2 min-w-0" placeholder="Type or say something..." type="text"/>
            <button aria-label="Voice input" className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center ml-2 hover:bg-navy-deep active:scale-95 transition-all shadow-sm shadow-primary/20 flex-shrink-0 cursor-pointer">
              <span className="material-symbols-outlined">mic</span>
            </button>
          </div>
        </div>
      </section>
      
      {/* Form Preview Pane (Right/Side) */}
      <aside className="hidden md:flex flex-col w-[350px] lg:w-[400px] h-[calc(100vh-theme(spacing.touch-target-min)-2rem)] pt-6 sticky top-[calc(theme(spacing.touch-target-min)+4px)]">
        <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-sm flex-1 flex flex-col overflow-hidden relative">
          {/* Ambient Top Shadow for depth */}
          <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-primary-fixed to-secondary-container"></div>
          
          <div className="p-4 border-b border-outline-variant bg-surface flex justify-between items-center">
            <h2 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">description</span>
              Virtual Form
            </h2>
            <span className="bg-surface-container-high text-primary text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">Draft</span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 no-scrollbar">
            {/* Preview Field: Name */}
            <div className="group">
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-1 block">Applicant Name</label>
              <div className="bg-surface-container-low rounded-lg p-3 border border-transparent group-hover:border-outline-variant transition-colors flex justify-between items-center">
                <span className="font-body-md text-body-md text-on-surface">Rajeev Kumar</span>
                <span className="material-symbols-outlined text-on-tertiary-container text-sm">check_circle</span>
              </div>
            </div>
            
            {/* Preview Field: Aadhaar */}
            <div className="group">
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-1 block">Aadhaar Number</label>
              <div className="bg-surface-container-low rounded-lg p-3 border border-transparent group-hover:border-outline-variant transition-colors flex justify-between items-center">
                <span className="font-body-md text-body-md text-on-surface">XXXX-XXXX-1234</span>
                <span className="material-symbols-outlined text-on-tertiary-container text-sm">check_circle</span>
              </div>
            </div>
            
            {/* Preview Field: Education (Active/Pending) */}
            <div className="relative">
              <div className="absolute -left-1 top-2 bottom-2 w-1 bg-secondary-container rounded-r-full"></div>
              <label className="font-label-caps text-label-caps text-primary mb-1 block pl-2">Educational Qualification</label>
              <div className="bg-surface-bright rounded-lg p-3 border-2 border-dashed border-secondary-fixed-dim flex justify-between items-center animate-pulse">
                <span className="font-body-md text-body-md text-on-surface-variant italic">Awaiting input...</span>
                <span className="material-symbols-outlined text-on-surface-variant text-sm">hourglass_empty</span>
              </div>
            </div>
            
            {/* Divider */}
            <div className="h-px w-full bg-outline-variant my-2"></div>
            
            {/* Coming up sections */}
            <div className="opacity-50 pointer-events-none">
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-1 block">Family Income Details</label>
              <div className="bg-surface-container-low rounded-lg p-3 border border-transparent">
                <span className="font-body-md text-body-md text-on-surface-variant">Pending</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </main>
  );
}
