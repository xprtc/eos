
import React, { useState } from 'react';

interface LandingPageProps {
  onLogin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Updated Restriction: Only @expertico.ch emails allowed
    const emailRegex = /^[a-zA-Z0-9._%+-]+@expertico\.ch$/;
    if (emailRegex.test(email) && password.length >= 4) {
      setError(false);
      onLogin();
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden relative">
      {/* Navigation */}
      <nav className="w-full py-4 px-8 flex justify-between items-center bg-white/90 backdrop-blur fixed top-0 z-50 border-b border-slate-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-fuchsia-400 rounded flex items-center justify-center text-white font-black text-lg shadow-lg">E</div>
          <span className="text-xl font-black tracking-tight text-slate-800 uppercase">expertico<span className="text-sky-500">.</span></span>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-slate-900 text-white px-6 py-2 rounded-full text-xs font-black hover:bg-slate-800 transition shadow-xl shadow-slate-100 uppercase tracking-widest"
        >
          Login
        </button>
      </nav>

      {/* Hero */}
      <header className="pt-40 pb-20 px-8 max-w-7xl mx-auto text-center fade-in">
        <span className="inline-block py-1.5 px-4 rounded-full bg-orange-50 text-orange-600 text-[10px] font-black tracking-[0.2em] mb-8 uppercase border border-orange-100">Digital Agency OS</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter leading-[1.1]">
          Die Zukunft der <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-fuchsia-400">digitalen Arbeit</span>.
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
          Wir transformieren Agenturen und Partner in das KI-Zeitalter. Ein hybrides Betriebssystem für CRM, Projekte und autonome Agenten.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => setShowModal(true)} className="px-10 py-4 bg-sky-500 text-white font-black rounded-2xl shadow-2xl shadow-sky-100 hover:bg-sky-600 transition-all transform hover:-translate-y-1 uppercase text-sm tracking-widest">
            Jetzt Starten
          </button>
          <a href="#features" className="px-10 py-4 rounded-2xl font-black text-slate-600 hover:bg-slate-50 transition border border-slate-200 uppercase text-sm tracking-widest">
            Explorer
          </a>
        </div>
      </header>

      {/* Features */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all group">
              <div className="w-14 h-14 bg-orange-100 text-orange-500 rounded-2xl flex items-center justify-center mb-8 text-3xl group-hover:scale-110 transition-transform">📊</div>
              <h3 className="text-2xl font-black mb-4 tracking-tight">Full Dashboard</h3>
              <p className="text-slate-500 leading-relaxed font-medium">Alle KPIs auf einen Blick. Von Finanzen bis zur Projektsteuerung – alles zentralisiert für maximale Effizienz.</p>
            </div>
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all group">
              <div className="w-14 h-14 bg-sky-100 text-sky-500 rounded-2xl flex items-center justify-center mb-8 text-3xl group-hover:scale-110 transition-transform">🤖</div>
              <h3 className="text-2xl font-black mb-4 tracking-tight">KI-Agenten Hub</h3>
              <p className="text-slate-500 leading-relaxed font-medium">Man-in-the-Loop Steuerung. Matteo, Sophie und Lukas erledigen Aufgaben und fragen Sie nur nach Genehmigung.</p>
            </div>
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all group">
              <div className="w-14 h-14 bg-fuchsia-100 text-fuchsia-500 rounded-2xl flex items-center justify-center mb-8 text-3xl group-hover:scale-110 transition-transform">💼</div>
              <h3 className="text-2xl font-black mb-4 tracking-tight">Swiss Compliance</h3>
              <p className="text-slate-500 leading-relaxed font-medium">CRM, Buchhaltung und HR nach Schweizer Standards (QR-Bill, AHV, revDSG). Sicher und lokal gehostet.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-16 border-t border-slate-50">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <p className="font-black text-slate-800 text-lg uppercase tracking-widest">Expertico<span className="text-sky-500">.</span></p>
            <p className="text-xs text-slate-400 font-bold mt-2 uppercase tracking-widest">Expertico Digital Solutions, Schweiz</p>
          </div>
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em]">
            &copy; 2026 expertico operating system
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-xl flex items-center justify-center px-6">
          <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-md w-full p-10 relative border border-white">
            <button onClick={() => setShowModal(false)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-600 font-bold">✕</button>
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Willkommen</h2>
              <p className="text-sm text-slate-500 mt-3 font-medium">Bitte nutzen Sie Ihre Expertico-E-Mail.</p>
            </div>
            <form onSubmit={handleLoginSubmit}>
              <div className="mb-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">E-Mail Adresse</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@expertico.ch" 
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-0 focus:ring-4 focus:ring-sky-100 outline-none transition font-bold text-slate-800"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Passwort</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-0 focus:ring-4 focus:ring-sky-100 outline-none transition font-bold text-slate-800"
                  required
                />
                {error && (
                  <p className="text-red-500 text-[10px] font-black uppercase mt-3 tracking-wider">Zugriff verweigert. Prüfen Sie E-Mail (@expertico.ch) und Passwort.</p>
                )}
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-sm tracking-widest hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 uppercase">
                Anmelden
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
