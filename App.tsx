import React, { useEffect, useState } from 'react';
import { AppView, Pathology, Exercise } from './types';
import { PATHOLOGIES, EXERCISES } from './data';
import LocalizeView from './views/LocalizeView';
import PathologyView from './views/PathologyView';
import ExerciseView from './views/ExerciseView';
import HomeView from './views/HomeView';
import AdminLoginView from './views/AdminLoginView';
import AdminDashboardView from './views/AdminDashboardView';
import ReportView from './views/ReportView';
import IdleView from './views/IdleView';
import { ShieldCheck, ArrowLeft, Download, X } from 'lucide-react';
import { AnatomyAsset, AnatomyCategory } from './anatomyTypes';
import { AnatomyMode } from './types';
import { jsPDF } from 'jspdf';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.IDLE);

  // Gestion de l'état des données
  const [appPathologies, setAppPathologies] = useState<Pathology[]>(PATHOLOGIES);
  const [appExercises, setAppExercises] = useState<Exercise[]>(EXERCISES);
  const [adminPin, setAdminPin] = useState<string>('1234');

  // État pour le téléchargement mobile
  const [downloadInfo, setDownloadInfo] = useState<{ pathologies: Pathology[], meds: string } | null>(null);

  // Assets Anatomie
  const [anatomyAssets, setAnatomyAssets] = useState<AnatomyAsset[]>([
    { mode: AnatomyMode.MUSCLE, view: 'front', url: '/anatomy/muscle_front.png' },
    { mode: AnatomyMode.MUSCLE, view: 'back', url: '/anatomy/muscle_back.png' },
    { mode: AnatomyMode.SKELETON, view: 'front', url: '/anatomy/skeleton_front.png' },
    { mode: AnatomyMode.SKELETON, view: 'back', url: '/anatomy/skeleton_back.png' },
  ]);

  const [anatomyCategories, setAnatomyCategories] = useState<AnatomyCategory[]>([
    { id: 'MUSCLE', label: 'Musculaire', desc: 'Système Myogène', color: 'red' },
    { id: 'SKELETON', label: 'Squelettique', desc: 'Structure Osseuse', color: 'slate' },
  ]);

  // Détection du mode téléchargement via URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    const ids = params.get('ids');
    const meds = params.get('meds');

    if (mode === 'DOWNLOAD' && ids) {
      const selectedIds = ids.split(',');
      const selectedPathologies = PATHOLOGIES.filter(p => selectedIds.includes(p.id));
      setDownloadInfo({ pathologies: selectedPathologies, meds: meds ? decodeURIComponent(meds) : '' });
    }
  }, []);

  // Timer d'inactivité pour la veille (2 minutes)
  useEffect(() => {
    let timer: NodeJS.Timeout;

    const resetTimer = () => {
      clearTimeout(timer);
      if (currentView !== AppView.IDLE && currentView !== AppView.ADMIN_DASHBOARD) {
        timer = setTimeout(() => {
          setCurrentView(AppView.IDLE);
        }, 120000); // 120 secondes d'inactivité
      }
    };

    const activities = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    activities.forEach(name => document.addEventListener(name, resetTimer));

    resetTimer();

    return () => {
      clearTimeout(timer);
      activities.forEach(name => document.removeEventListener(name, resetTimer));
    };
  }, [currentView]);

  const generateSharedPDF = () => {
    if (!downloadInfo) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let currentY = 20;

    // Design identique au rapport original
    doc.setFillColor(30, 41, 59);
    doc.rect(0, 0, pageWidth, 45, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('VOTRE BILAN KINÉ', 20, 28);

    currentY = 60;

    downloadInfo.pathologies.forEach((p, idx) => {
      if (currentY > 230) { doc.addPage(); currentY = 25; }
      doc.setFillColor(248, 250, 252);
      doc.rect(15, currentY - 5, pageWidth - 30, 15, 'F');
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(16); doc.setFont('helvetica', 'bold');
      doc.text(`${idx + 1}. ${p.title.toUpperCase()}`, 20, currentY + 5);
      currentY += 15;

      doc.setFontSize(11); doc.setFont('helvetica', 'normal');
      const lines = doc.splitTextToSize(p.description, pageWidth - 40);
      doc.text(lines, 20, currentY);
      currentY += (lines.length * 5) + 15;
    });

    if (downloadInfo.meds) {
      doc.setFillColor(238, 242, 255);
      const mLines = doc.splitTextToSize(downloadInfo.meds, pageWidth - 50);
      doc.rect(15, currentY - 5, pageWidth - 30, (mLines.length * 6) + 20, 'F');
      doc.setTextColor(49, 46, 129);
      doc.setFontSize(14); doc.setFont('helvetica', 'bold');
      doc.text('CONSEILS DU KINÉ', 20, currentY + 5);
      doc.setFontSize(11); doc.setFont('helvetica', 'normal');
      doc.text(mLines, 25, currentY + 14);
    }

    doc.save('Mon_Bilan_Kine.pdf');
  };

  const goHome = () => {
    window.history.replaceState({}, '', window.location.pathname);
    setDownloadInfo(null);
    setCurrentView(AppView.HOME);
  };

  const renderView = () => {
    if (downloadInfo) {
      return (
        <div className="h-full w-full flex items-center justify-center bg-indigo-600 p-6">
          <div className="bg-white rounded-[3rem] p-12 max-w-xl w-full text-center shadow-2xl">
            <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
              <Download size={48} />
            </div>
            <h1 className="text-3xl font-black text-slate-800 mb-4">VOTRE BILAN EST PRÊT</h1>
            <p className="text-slate-500 text-lg mb-10">
              Vous pouvez maintenant télécharger votre compte-rendu personnalisé incluant exercices et conseils.
            </p>
            <button
              onClick={generateSharedPDF}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-20 rounded-2xl text-2xl font-black shadow-xl transition-all active:scale-95 mb-4 flex items-center justify-center gap-4"
            >
              <Download size={32} /> TÉLÉCHARGER LE PDF
            </button>
            <button onClick={goHome} className="text-slate-400 font-bold hover:text-slate-600 uppercase tracking-widest text-sm">
              RETOUR À L'ACCUEIL
            </button>
          </div>
        </div>
      );
    }

    switch (currentView) {
      case AppView.HOME: return <HomeView onNavigate={setCurrentView} />;
      case AppView.LOCALIZE: return <LocalizeView assets={anatomyAssets} categories={anatomyCategories} />;
      case AppView.UNDERSTAND: return <PathologyView pathologies={appPathologies} exercises={appExercises} adminPin={adminPin} mode="UNDERSTAND" />;
      case AppView.MOVE: return <ExerciseView exercises={appExercises} />;
      case AppView.REPORT: return <ReportView pathologies={appPathologies} exercises={appExercises} adminPin={adminPin} onExit={goHome} />;
      case AppView.ADMIN_LOGIN: return <AdminLoginView expectedPin={adminPin} onSuccess={() => setCurrentView(AppView.ADMIN_DASHBOARD)} onCancel={goHome} />;
      case AppView.ADMIN_DASHBOARD: return <AdminDashboardView data={appPathologies} exercises={appExercises} anatomyAssets={anatomyAssets} anatomyCategories={anatomyCategories} onUpdateData={setAppPathologies} onUpdateExercises={setAppExercises} onUpdateAnatomyAssets={setAnatomyAssets} onUpdateAnatomyCategories={setAnatomyCategories} onUpdatePin={setAdminPin} onExit={goHome} />;
      case AppView.IDLE: return <IdleView onStart={goHome} />;
      default: return <HomeView onNavigate={setCurrentView} />;
    }
  };

  const isAdminView = currentView === AppView.ADMIN_LOGIN || currentView === AppView.ADMIN_DASHBOARD;

  return (
    <div className="h-screen w-screen bg-slate-100 text-slate-800 p-6 flex flex-col overflow-hidden relative">
      <div className="flex-1 overflow-hidden relative">
        {renderView()}
        {!isAdminView && currentView !== AppView.HOME && !downloadInfo && (
          <button onClick={goHome} className="absolute bottom-6 left-6 z-50 flex items-center gap-3 px-6 py-4 bg-slate-800 text-white rounded-2xl shadow-2xl hover:bg-slate-700 hover:scale-105 transition-all border-2 border-slate-600/50 group">
            <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold text-lg">Accueil</span>
          </button>
        )}
      </div>
      {!isAdminView && (
        <div className="h-6 mt-3 shrink-0 flex items-center justify-end gap-2 text-slate-400 px-4">
          <ShieldCheck size={14} />
          <span className="text-xs uppercase tracking-wide">Confidentialité : Aucune donnée patient conservée.</span>
        </div>
      )}
    </div>
  );
};

export default App;