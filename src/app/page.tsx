import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex-1 mt-touch-target-min md:mt-0 md:ml-80 overflow-y-auto p-margin-mobile md:p-gutter mb-16 md:mb-0">
      <div className="max-w-container-max mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">Welcome Back, Citizen</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Here is a summary of your services and applications.</p>
          </div>
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <span className="material-symbols-outlined absolute left-3 top-1/2 transform -translate-y-1/2 text-outline">search</span>
            <input className="w-full pl-10 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-full font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary-container transition-all" placeholder="Search services, forms..." type="text"/>
          </div>
        </div>

        {/* Progress Summary: Ongoing Applications */}
        <section>
          <h3 className="font-interactive-lg text-interactive-lg text-primary mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined">pending_actions</span>
            Ongoing Applications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Progress Card 1 */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-interactive-lg text-interactive-lg text-on-surface">Income Certificate</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Application ID: IC-2023-894</p>
                </div>
                <span className="px-2 py-1 bg-surface-container-low text-primary text-xs rounded-md font-bold uppercase tracking-wider">In Review</span>
              </div>
              <div className="w-full bg-surface-variant rounded-full h-2 mt-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <div className="flex justify-between font-label-caps text-label-caps text-outline">
                <span>Submitted</span>
                <span>Pending Verification</span>
              </div>
            </div>

            {/* Progress Card 2 */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-interactive-lg text-interactive-lg text-on-surface">Crop Insurance</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Application ID: CI-2023-112</p>
                </div>
                <span className="px-2 py-1 bg-surface-container-low text-warning-amber text-xs rounded-md font-bold uppercase tracking-wider">Action Needed</span>
              </div>
              <div className="w-full bg-surface-variant rounded-full h-2 mt-2">
                <div className="bg-warning-amber h-2 rounded-full" style={{ width: '30%' }}></div>
              </div>
              <div className="flex justify-between font-label-caps text-label-caps text-outline">
                <span>Draft</span>
                <span>Upload Document</span>
              </div>
            </div>
          </div>
        </section>

        {/* Trending Services */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="font-interactive-lg text-interactive-lg text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-error-red">trending_up</span>
              Trending Services
            </h3>
            <Link href="/flow" className="font-body-sm text-body-sm text-secondary hover:underline">View All</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Trending Card 1 */}
            <Link href="/flow" className="group bg-surface-container-lowest border border-outline-variant hover:border-secondary transition-colors rounded-xl p-5 cursor-pointer relative overflow-hidden block">
              <div className="absolute top-0 right-0 w-24 h-24 bg-surface-container-low rounded-bl-full -z-10 group-hover:bg-primary-container transition-colors"></div>
              <span className="material-symbols-outlined text-3xl text-secondary mb-3 group-hover:text-primary transition-colors">school</span>
              <h4 className="font-interactive-lg text-interactive-lg text-on-surface mb-1">MHT-CET Scholarship</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">Apply for state-level engineering and pharmacy scholarships.</p>
              <div className="flex items-center text-secondary font-interactive-lg text-sm group-hover:translate-x-1 transition-transform">
                Apply Now <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </div>
            </Link>

            {/* Trending Card 2 */}
            <Link href="/flow" className="group bg-surface-container-lowest border border-outline-variant hover:border-secondary transition-colors rounded-xl p-5 cursor-pointer relative overflow-hidden block">
              <div className="absolute top-0 right-0 w-24 h-24 bg-surface-container-low rounded-bl-full -z-10 group-hover:bg-primary-container transition-colors"></div>
              <span className="material-symbols-outlined text-3xl text-secondary mb-3 group-hover:text-primary transition-colors">description</span>
              <h4 className="font-interactive-lg text-interactive-lg text-on-surface mb-1">Domicile Certificate</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">Obtain proof of residency for official state purposes.</p>
              <div className="flex items-center text-secondary font-interactive-lg text-sm group-hover:translate-x-1 transition-transform">
                Apply Now <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </div>
            </Link>

            {/* Trending Card 3 */}
            <Link href="/flow" className="group bg-surface-container-lowest border border-outline-variant hover:border-secondary transition-colors rounded-xl p-5 cursor-pointer relative overflow-hidden hidden md:block">
              <div className="absolute top-0 right-0 w-24 h-24 bg-surface-container-low rounded-bl-full -z-10 group-hover:bg-primary-container transition-colors"></div>
              <span className="material-symbols-outlined text-3xl text-secondary mb-3 group-hover:text-primary transition-colors">agriculture</span>
              <h4 className="font-interactive-lg text-interactive-lg text-on-surface mb-1">Farmer Subsidy</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">Register for seed and equipment financial assistance.</p>
              <div className="flex items-center text-secondary font-interactive-lg text-sm group-hover:translate-x-1 transition-transform">
                Apply Now <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </div>
            </Link>
          </div>
        </section>

        {/* Services Categories (Bento Grid Style) */}
        <section className="pb-8">
          <h3 className="font-interactive-lg text-interactive-lg text-primary mb-4">Service Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[120px]">
            {/* Category 1 */}
            <Link href="/flow" className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer block">
              <span className="material-symbols-outlined text-on-tertiary-container">school</span>
              <h4 className="font-interactive-lg text-sm md:text-base text-on-surface">Education</h4>
            </Link>
            {/* Category 2 */}
            <Link href="/flow" className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer block">
              <span className="material-symbols-outlined text-secondary">verified_user</span>
              <h4 className="font-interactive-lg text-sm md:text-base text-on-surface">Certificates</h4>
            </Link>
            {/* Category 3 (Spans 2 cols on mobile) */}
            <Link href="/flow" className="col-span-2 bg-primary-container text-on-primary-container rounded-xl p-4 flex flex-row items-center justify-between hover:shadow-md transition-shadow cursor-pointer block">
              <div className="flex flex-row items-center justify-between w-full h-full">
                <div>
                  <span className="material-symbols-outlined mb-2 block">agriculture</span>
                  <h4 className="font-interactive-lg text-base md:text-lg">Agriculture &amp; Farming</h4>
                  <p className="font-body-sm text-xs opacity-80 hidden md:block">Subsidies, loans, and support</p>
                </div>
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </Link>
            {/* Category 4 */}
            <Link href="/flow" className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer block">
              <span className="material-symbols-outlined text-warning-amber">health_and_safety</span>
              <h4 className="font-interactive-lg text-sm md:text-base text-on-surface">Health</h4>
            </Link>
            {/* Category 5 */}
            <Link href="/flow" className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer block">
              <span className="material-symbols-outlined text-on-surface-variant">account_balance</span>
              <h4 className="font-interactive-lg text-sm md:text-base text-on-surface">Revenue</h4>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
