import Link from 'next/link';

export default function AssistantPage() {
  return (
    <main className="flex-grow w-full max-w-3xl mx-auto px-margin-mobile pt-8 md:pt-12 flex flex-col h-full mt-touch-target-min md:mt-0 md:ml-80 pb-24 md:pb-0">
      {/* Welcome Message / Branding */}
      <div className="text-center mb-8 animate-[fadeIn_0.5s_ease-out_forwards]">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-container text-secondary-container mb-4 shadow-sm border border-outline-variant">
          <span className="material-symbols-outlined fill text-3xl">smart_toy</span>
        </div>
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-2">How can I help you today?</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">I am Saksham, your government service guide.</p>
      </div>

      {/* Chat Container */}
      <div className="flex-grow flex flex-col bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden mb-6">
        
        {/* Messages Area */}
        <div className="flex-grow p-4 md:p-6 overflow-y-auto no-scrollbar flex flex-col gap-6">
          {/* AI Message */}
          <div className="flex gap-4 max-w-[85%]">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined fill text-sm">smart_toy</span>
            </div>
            <div className="bg-surface p-4 rounded-2xl rounded-tl-none border border-outline-variant text-on-background font-body-md text-body-md">
              <p>Hello! I noticed you recently downloaded the Income Certificate form. Would you like assistance filling it out, or are you looking for something else?</p>
            </div>
          </div>

          {/* Suggested Actions (Bento-style Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-12 max-w-[90%]">
            <Link href="/flow" className="flex items-center gap-3 p-3 bg-surface-container-lowest border border-outline-variant rounded-lg hover:border-secondary hover:bg-surface-container-low transition-all text-left group cursor-pointer active:scale-95 duration-150">
              <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center flex-shrink-0 group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                <span className="material-symbols-outlined">description</span>
              </div>
              <div>
                <p className="font-interactive-lg text-body-md font-semibold text-primary">Apply for Income Certificate</p>
                <p className="font-body-sm text-label-caps text-on-surface-variant">Guided process</p>
              </div>
            </Link>
            
            <Link href="/flow" className="flex items-center gap-3 p-3 bg-surface-container-lowest border border-outline-variant rounded-lg hover:border-secondary hover:bg-surface-container-low transition-all text-left group cursor-pointer active:scale-95 duration-150">
              <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center flex-shrink-0 group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                <span className="material-symbols-outlined">school</span>
              </div>
              <div>
                <p className="font-interactive-lg text-body-md font-semibold text-primary">Track Scholarship</p>
                <p className="font-body-sm text-label-caps text-on-surface-variant">Check status</p>
              </div>
            </Link>
            
            <Link href="/vault" className="flex items-center gap-3 p-3 bg-surface-container-lowest border border-outline-variant rounded-lg hover:border-secondary hover:bg-surface-container-low transition-all text-left group sm:col-span-2 cursor-pointer active:scale-95 duration-150">
              <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center flex-shrink-0 group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                <span className="material-symbols-outlined">cloud_upload</span>
              </div>
              <div>
                <p className="font-interactive-lg text-body-md font-semibold text-primary">Upload Documents</p>
                <p className="font-body-sm text-label-caps text-on-surface-variant">Secure vault</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-outline-variant bg-surface-container-lowest relative">
          {/* Voice Action FAB */}
          <button aria-label="Voice input" className="absolute -top-6 right-4 p-4 bg-primary text-on-primary rounded-full shadow-md hover:bg-primary-container transition-all cursor-pointer active:scale-90 flex items-center justify-center pulse-animation z-10 border-2 border-surface-container-lowest">
            <span className="material-symbols-outlined fill">mic</span>
          </button>
          
          <div className="relative flex items-center bg-surface rounded-full border border-outline-variant focus-within:border-secondary focus-within:ring-2 focus-within:ring-secondary-container transition-all mt-2">
            <button aria-label="Attach file" className="p-3 text-on-surface-variant hover:text-primary transition-colors ml-1 rounded-full cursor-pointer active:scale-90">
              <span className="material-symbols-outlined">attach_file</span>
            </button>
            <input className="flex-grow bg-transparent border-none outline-none focus:ring-0 font-body-md text-body-md text-on-background placeholder-outline py-3 px-2 min-h-[48px]" placeholder="Type your request here..." type="text"/>
            <button aria-label="Send message" className="p-3 bg-secondary text-on-secondary rounded-full mr-1 hover:bg-on-secondary-fixed-variant transition-colors cursor-pointer active:scale-90 flex items-center justify-center w-10 h-10 shadow-sm">
              <span className="material-symbols-outlined fill text-sm">send</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
