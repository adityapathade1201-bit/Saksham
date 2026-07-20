export default function VaultPage() {
  return (
    <main className="flex-1 md:ml-80 pt-16 md:pt-24 px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full mb-16 md:mb-0">
      {/* Header Section */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 mt-touch-target-min md:mt-0">
        <div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-2">Document Vault</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Securely manage your uploaded certificates and identity proofs.</p>
        </div>
        {/* Secure Local Storage Indicator */}
        <div className="inline-flex items-center gap-2 bg-success-light border border-on-tertiary-container px-4 py-2 rounded-full shadow-sm max-w-fit">
          <span className="material-symbols-outlined text-on-tertiary-container">enhanced_encryption</span>
          <span className="font-label-caps text-label-caps text-on-tertiary-container">Secure Local Storage Active</span>
        </div>
      </div>

      {/* Document Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Category: Identity */}
        <section className="flex flex-col gap-4">
          <h2 className="font-headline-sm text-headline-sm text-secondary border-b border-outline-variant pb-2 flex items-center gap-2">
            <span className="material-symbols-outlined">badge</span>
            Identity
          </h2>
          
          {/* Document Card 1 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-3 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className="w-12 h-16 bg-surface-container rounded border border-outline-variant flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-outline-variant text-3xl">contact_page</span>
              </div>
              <div className="flex flex-col gap-1 items-end">
                <span className="inline-flex items-center gap-1 bg-surface-container-high text-on-surface px-2 py-1 rounded text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px]">document_scanner</span> OCR Ready
                </span>
                <span className="inline-flex items-center gap-1 text-on-tertiary-container text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px]">verified</span> Verified
                </span>
              </div>
            </div>
            <div>
              <h3 className="font-interactive-lg text-interactive-lg text-primary line-clamp-1">National ID Card</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Uploaded: Oct 12, 2023</p>
            </div>
            <button className="mt-2 w-full py-2 border-2 border-secondary text-secondary font-interactive-lg text-interactive-lg rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer">View Details</button>
          </div>
          
          {/* Document Card 2 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-3 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className="w-12 h-16 bg-surface-container rounded border border-outline-variant flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-outline-variant text-3xl">password</span>
              </div>
              <div className="flex flex-col gap-1 items-end">
                <span className="inline-flex items-center gap-1 text-warning-amber text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px]">pending</span> Uploaded
                </span>
              </div>
            </div>
            <div>
              <h3 className="font-interactive-lg text-interactive-lg text-primary line-clamp-1">Passport</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Uploaded: Nov 05, 2023</p>
            </div>
            <button className="mt-2 w-full py-2 border-2 border-secondary text-secondary font-interactive-lg text-interactive-lg rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer">Review OCR</button>
          </div>
        </section>

        {/* Category: Education */}
        <section className="flex flex-col gap-4">
          <h2 className="font-headline-sm text-headline-sm text-secondary border-b border-outline-variant pb-2 flex items-center gap-2">
            <span className="material-symbols-outlined">school</span>
            Education
          </h2>
          
          {/* Document Card 3 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-3 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className="w-12 h-16 bg-surface-container rounded border border-outline-variant flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-outline-variant text-3xl">history_edu</span>
              </div>
              <div className="flex flex-col gap-1 items-end">
                <span className="inline-flex items-center gap-1 bg-surface-container-high text-on-surface px-2 py-1 rounded text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px]">document_scanner</span> OCR Ready
                </span>
                <span className="inline-flex items-center gap-1 text-on-tertiary-container text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px]">verified</span> Verified
                </span>
              </div>
            </div>
            <div>
              <h3 className="font-interactive-lg text-interactive-lg text-primary line-clamp-1">University Degree</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Uploaded: Sep 20, 2023</p>
            </div>
            <button className="mt-2 w-full py-2 border-2 border-secondary text-secondary font-interactive-lg text-interactive-lg rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer">View Details</button>
          </div>
          
          {/* Add New Document Button */}
          <button className="border-2 border-dashed border-outline-variant rounded-xl p-4 flex flex-col items-center justify-center gap-2 text-on-surface-variant hover:bg-surface-container-low transition-colors hover:border-secondary hover:text-secondary h-full min-h-[160px] cursor-pointer">
            <span className="material-symbols-outlined text-3xl">add_circle</span>
            <span className="font-interactive-lg text-interactive-lg">Upload Education Doc</span>
          </button>
        </section>

        {/* Category: Income */}
        <section className="flex flex-col gap-4">
          <h2 className="font-headline-sm text-headline-sm text-secondary border-b border-outline-variant pb-2 flex items-center gap-2">
            <span className="material-symbols-outlined">payments</span>
            Income
          </h2>
          
          {/* Document Card 4 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-3 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className="w-12 h-16 bg-surface-container rounded border border-outline-variant flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-outline-variant text-3xl">receipt_long</span>
              </div>
              <div className="flex flex-col gap-1 items-end">
                <span className="inline-flex items-center gap-1 text-on-tertiary-container text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px]">verified</span> Verified
                </span>
              </div>
            </div>
            <div>
              <h3 className="font-interactive-lg text-interactive-lg text-primary line-clamp-1">Tax Return 2022</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Uploaded: Apr 15, 2023</p>
            </div>
            <button className="mt-2 w-full py-2 border-2 border-secondary text-secondary font-interactive-lg text-interactive-lg rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer">View Details</button>
          </div>
        </section>
        
      </div>
    </main>
  );
}
