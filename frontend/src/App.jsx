import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Header / Navbar */}
      <nav className="bg-white shadow relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-brand-blue tracking-tight">Hostingpedia</span>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <a href="#" className="border-b-2 border-brand-blue text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium">Hosting</a>
              <a href="#" className="border-transparent text-gray-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 text-sm font-medium">Domain</a>
              <a href="#" className="border-transparent text-gray-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 text-sm font-medium">Promo</a>
            </div>
            <div className="hidden sm:ml-6 sm:flex items-center space-x-4">
              <span className="text-sm text-gray-500">Bantuan: 0800-1-HOSTING</span>
              <button className="bg-brand-blue text-white px-4 py-2 rounded-md hover:bg-blue-700 transition font-medium text-sm">Login</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1">
        <div className="relative overflow-hidden bg-gradient-to-br from-brand-dark to-brand-blue">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-black opacity-10"></div>
          
          <div className="max-w-7xl mx-auto">
            <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:w-3/5 lg:pb-28 xl:pb-32 px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 lg:pt-24">
              <div className="sm:text-center lg:text-left">
                <span className="inline-block py-1 px-3 rounded-full bg-blue-500 bg-opacity-30 text-blue-100 text-sm font-semibold tracking-wider mb-4 border border-blue-400">
                  PROMO TAHUN INI
                </span>
                <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl leading-tight">
                  <span className="block mb-2">Hosting Unlimited</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
                    Cepat & Anti Lemot
                  </span>
                </h1>
                <p className="mt-5 text-base text-blue-100 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 font-light">
                  Bangun website impian Anda sekarang! Dapatkan performa maksimal dengan teknologi cloud terbaru. Gratis Domain & SSL seumur hidup.
                </p>
                <div className="mt-8 sm:mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
                  <div className="rounded-md shadow">
                    <a href="#packages" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-bold rounded-lg text-brand-dark bg-yellow-400 hover:bg-yellow-300 transition-all shadow-lg hover:shadow-yellow-400/50 md:py-4 md:text-lg md:px-10">
                      Pesan Sekarang
                    </a>
                  </div>
                  <div className="mt-3 sm:mt-0">
                    <a href="#" className="w-full flex items-center justify-center px-8 py-3 border border-blue-300 text-base font-medium rounded-lg text-white hover:bg-white hover:text-brand-blue hover:border-white transition-all md:py-4 md:text-lg md:px-10">
                      Pelajari Fitur
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Preview */}
        <div className="bg-white py-12 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
                <div className="p-4">
                  <div className="text-3xl font-extrabold text-brand-blue mb-2">99.9%</div>
                  <div className="text-sm text-gray-500 font-medium">Uptime Guarantee</div>
                </div>
                <div className="p-4">
                  <div className="text-3xl font-extrabold text-brand-blue mb-2">24/7</div>
                  <div className="text-sm text-gray-500 font-medium">Technical Support</div>
                </div>
                <div className="p-4">
                  <div className="text-3xl font-extrabold text-brand-blue mb-2">SSD</div>
                  <div className="text-sm text-gray-500 font-medium">Enterprise Storage</div>
                </div>
                <div className="p-4">
                  <div className="text-3xl font-extrabold text-brand-blue mb-2">Free</div>
                  <div className="text-sm text-gray-500 font-medium">Migration Service</div>
                </div>
             </div>
          </div>
        </div>

        {/* Pricing/Packages Section */}
        <div id="packages" className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-base text-brand-blue font-bold tracking-wide uppercase">Paket Hosting</h2>
              <p className="mt-3 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">Pilihan Tepat Untuk Bisnis Anda</p>
              <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">Kami menyediakan berbagai pilihan paket hosting yang bisa disesuaikan dengan kebutuhan website Anda.</p>
            </div>
            
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-lg mx-auto lg:max-w-none">
              {[
                { name: 'Starter', price: 'Rp 15.000', storage: '10 GB', highlight: false, features: ['1 Website', 'Unmetered Bandwidth', 'Free SSL', 'Weekly Backup', 'Email Accounts (5)'] },
                { name: 'Pro', price: 'Rp 35.000', storage: '50 GB', highlight: true, features: ['Unlimited Websites', 'Unmetered Bandwidth', 'Free SSL', 'Free Domain', 'Daily Backup', 'Unlimited Email'] },
                { name: 'Enterprise', price: 'Rp 90.000', storage: 'Unlimited', highlight: false, features: ['Unlimited Websites', 'Unmetered Bandwidth', 'Free SSL', 'Free Domain', 'Daily Backup', 'Dedicated IP', 'Priority Support'] },
              ].map((pkg) => (
                <div key={pkg.name} className={`rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 ${pkg.highlight ? 'bg-brand-blue ring-4 ring-brand-blue ring-opacity-50 !shadow-2xl z-10 scale-105' : 'bg-white border text-gray-900'}`}>
                  {pkg.highlight && (
                     <div className="bg-yellow-400 text-center py-2 text-xs font-bold uppercase tracking-wider text-brand-dark">Paling Populer</div>
                  )}
                  <div className={`px-6 py-8 sm:p-10 ${pkg.highlight ? 'text-white' : ''}`}>
                    <h3 className={`text-2xl font-bold text-center ${pkg.highlight ? 'text-white' : 'text-gray-900'}`}>{pkg.name}</h3>
                    <div className="mt-4 flex justify-center items-baseline text-4xl font-extrabold">
                      {pkg.price}<span className={`text-xl font-medium ml-1 ${pkg.highlight ? 'text-blue-200' : 'text-gray-500'}`}>/bln</span>
                    </div>
                    <ul className={`mt-8 space-y-4 ${pkg.highlight ? 'text-blue-50' : 'text-gray-600'}`}>
                      <li className="flex items-start">
                        <svg className={`flex-shrink-0 h-6 w-6 ${pkg.highlight ? 'text-yellow-400' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        <span className="ml-3">Storage: <strong>{pkg.storage}</strong></span>
                      </li>
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                           <svg className={`flex-shrink-0 h-6 w-6 ${pkg.highlight ? 'text-yellow-400' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                           <span className="ml-3">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-10">
                      <button className={`w-full rounded-lg px-4 py-3 font-bold shadow-md transition ${pkg.highlight ? 'bg-yellow-400 text-brand-dark hover:bg-yellow-300' : 'bg-brand-blue text-white hover:bg-blue-700'}`}>
                         Pesan {pkg.name}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-brand-dark py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
           <div className="col-span-1 md:col-span-2">
              <span className="text-2xl font-bold text-white tracking-tight">Hostingpedia</span>
              <p className="mt-4 text-gray-400 text-sm max-w-sm">Solusi web hosting terbaik dan terpercaya dengan teknologi terkini. Melayani jutaan website dengan performa tanpa henti.</p>
           </div>
           <div>
              <h4 className="text-white font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Web Hosting</a></li>
                <li><a href="#" className="hover:text-white transition">Cloud Hosting</a></li>
                <li><a href="#" className="hover:text-white transition">Domain Name</a></li>
                <li><a href="#" className="hover:text-white transition">VPS Server</a></li>
              </ul>
           </div>
           <div>
              <h4 className="text-white font-semibold mb-4">Bantuan</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Knowledge Base</a></li>
                <li><a href="#" className="hover:text-white transition">Hubungi Kami</a></li>
                <li><a href="#" className="hover:text-white transition">Live Chat</a></li>
              </ul>
           </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            &copy; 2026 Hostingpedia. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
