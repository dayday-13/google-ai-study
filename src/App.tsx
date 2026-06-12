import React, { useState, useEffect } from 'react';
import { LEVELS, INITIAL_CHARACTERS, INITIAL_LEADERBOARD } from './data/lessons';
import { UserProgress, Character, Level, Mission } from './types';
import MascotShopList from './components/MascotShopList';
import RankingLeaderboard from './components/RankingLeaderboard';
import QuestMap from './components/QuestMap';
import MissionPanel from './components/MissionPanel';
import ProjectPanel from './components/ProjectPanel';
import {
  Coins,
  Flame,
  Award,
  Sparkles,
  Trophy,
  BookOpen,
  Code,
  Compass,
  Zap,
  CheckCircle,
  AlertCircle,
  Notebook as ShieldAlert,
  User,
  PartyPopper,
  Tv
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // --- STATE DECLARATIONS ---
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem('codequest_username') || '';
  });
  const [editingName, setEditingName] = useState<string>('');
  const [showWelcomeModal, setShowWelcomeModal] = useState<boolean>(false);

  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('codequest_progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback to default
      }
    }
    return {
      currentLevelId: 1,
      completedMissions: [],
      completedProjects: [],
      coins: 50,
      activeCharacterId: 'robo',
      streak: 1,
      lastPlayedDate: new Date().toISOString(),
      unlockedCharacters: ['robo'],
      boughtSkins: ['robo-default']
    };
  });

  const [activeLevelId, setActiveLevelId] = useState<number>(1);
  const [activeView, setActiveView] = useState<'path' | 'lessons' | 'project' | 'shop' | 'ranking'>('path');
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [characterList, setCharacterList] = useState<Character[]>(INITIAL_CHARACTERS);
  const [congratsLevelUp, setCongratsLevelUp] = useState<number | null>(null);

  // --- LOCAL PERSISTENCE ---
  useEffect(() => {
    localStorage.setItem('codequest_progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    if (!userName) {
      setShowWelcomeModal(true);
    }
  }, [userName]);

  // Adjust unlocked characters list based on currentLevelId updates
  useEffect(() => {
    const newlyUnlocked: string[] = ['robo'];
    if (progress.currentLevelId >= 2) newlyUnlocked.push('hacker');
    if (progress.currentLevelId >= 4) newlyUnlocked.push('cientista');
    if (progress.currentLevelId >= 6) newlyUnlocked.push('mestre');

    // Filter characters for status syncing
    setCharacterList((prevChars) =>
      prevChars.map((char) => {
        // Find default active skin state
        const savedSkinId = localStorage.getItem(`codequest_skin_${char.id}`) || 'default';
        return {
          ...char,
          activeSkinId: savedSkinId
        };
      })
    );

    setProgress((prev) => {
      // Avoid infinite loop by comparison
      const difference = newlyUnlocked.filter(x => !prev.unlockedCharacters.includes(x));
      if (difference.length > 0) {
        return {
          ...prev,
          unlockedCharacters: [...new Set([...prev.unlockedCharacters, ...newlyUnlocked])]
        };
      }
      return prev;
    });
  }, [progress.currentLevelId]);

  // --- STREAK MANAGEMENT ---
  useEffect(() => {
    const lastPlayed = progress.lastPlayedDate;
    if (lastPlayed) {
      const lastDate = new Date(lastPlayed);
      const today = new Date();
      
      // Reset hours to compare calendar days
      lastDate.setHours(0,0,0,0);
      today.setHours(0,0,0,0);
      
      const diffTime = Math.abs(today.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        // Logged in next day, increase streak!
        setProgress((prev) => ({
          ...prev,
          streak: prev.streak + 1,
          lastPlayedDate: new Date().toISOString()
        }));
      } else if (diffDays > 1) {
        // Broken streak, reset to 1
        setProgress((prev) => ({
          ...prev,
          streak: 1,
          lastPlayedDate: new Date().toISOString()
        }));
      }
    }
  }, []);

  // --- DERIVED SCORE CALCULATION ---
  const userScore = 
    (progress.completedMissions.length * 100) + 
    (progress.completedProjects.length * 300) + 
    (progress.streak * 50);

  const activeCharacter = characterList.find((c) => c.id === progress.activeCharacterId);
  const activeLevel = LEVELS.find((l) => l.id === activeLevelId) || LEVELS[0];

  // --- EVENT HANDLERS ---
  const handleSaveUserName = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = editingName.trim() || 'Aprendiz';
    localStorage.setItem('codequest_username', finalName);
    setUserName(finalName);
    setShowWelcomeModal(false);
  };

  const handleSelectLevel = (levelId: number) => {
    setActiveLevelId(levelId);
    setSelectedMission(null);
    setActiveView('lessons');
  };

  // When student beats a mission
  const handleMissionSuccess = (missionId: string, coinsReward: number) => {
    setProgress((prev) => {
      if (prev.completedMissions.includes(missionId)) {
        return prev; // No double payouts
      }

      const updatedMissions = [...prev.completedMissions, missionId];
      const nextCoins = prev.coins + coinsReward;
      
      // Check if ALL missions in current level AND the level project is completed
      const activeLvlMissions = activeLevel.missions.map(m => m.id);
      const hasCompletedAllMissionsOfLvl = activeLvlMissions.every((mId) =>
        updatedMissions.includes(mId)
      );
      const isProjectDone = prev.completedProjects.includes(activeLevelId);

      let nextLevelId = prev.currentLevelId;
      let shouldShowCongrats = false;

      if (hasCompletedAllMissionsOfLvl && isProjectDone && prev.currentLevelId === activeLevelId) {
        if (prev.currentLevelId < LEVELS.length) {
          nextLevelId = prev.currentLevelId + 1;
          shouldShowCongrats = true;
        }
      }

      if (shouldShowCongrats) {
        setTimeout(() => setCongratsLevelUp(nextLevelId), 400);
      }

      return {
        ...prev,
        completedMissions: updatedMissions,
        coins: nextCoins,
        currentLevelId: nextLevelId
      };
    });
  };

  // When student beats the level project
  const handleProjectSuccess = (levelId: number, coinsReward: number) => {
    setProgress((prev) => {
      if (prev.completedProjects.includes(levelId)) {
        return prev; // No double payouts
      }

      const updatedProjects = [...prev.completedProjects, levelId];
      const nextCoins = prev.coins + coinsReward;

      // Check level progression requirements
      const targetLvl = LEVELS.find(l => l.id === levelId);
      const activeLvlMissions = targetLvl ? targetLvl.missions.map(m => m.id) : [];
      const hasCompletedAllMissionsOfLvl = activeLvlMissions.every((mId) =>
        prev.completedMissions.includes(mId)
      );

      let nextLevelId = prev.currentLevelId;
      let shouldShowCongrats = false;

      if (hasCompletedAllMissionsOfLvl && prev.currentLevelId === levelId) {
        if (prev.currentLevelId < LEVELS.length) {
          nextLevelId = prev.currentLevelId + 1;
          shouldShowCongrats = true;
        }
      }

      if (shouldShowCongrats) {
        setTimeout(() => setCongratsLevelUp(nextLevelId), 400);
      }

      return {
        ...prev,
        completedProjects: updatedProjects,
        coins: nextCoins,
        currentLevelId: nextLevelId
      };
    });
  };

  // Spend coins on hints
  const handleSpendCoins = (amount: number) => {
    setProgress((prev) => ({
      ...prev,
      coins: Math.max(0, prev.coins - amount)
    }));
  };

  // Buy Skin from characters shop
  const handleBuySkin = (characterId: string, skinId: string, cost: number) => {
    const skinKey = `${characterId}-${skinId}`;
    if (progress.coins >= cost && !progress.boughtSkins.includes(skinKey)) {
      setProgress((prev) => ({
        ...prev,
        coins: prev.coins - cost,
        boughtSkins: [...prev.boughtSkins, skinKey]
      }));

      // Set active instantly upon purchase
      handleSelectSkin(characterId, skinId);
    }
  };

  // Activate unlocked skin
  const handleSelectSkin = (characterId: string, skinId: string) => {
    localStorage.setItem(`codequest_skin_${characterId}`, skinId);
    setCharacterList((prev) =>
      prev.map((char) => {
        if (char.id === characterId) {
          return { ...char, activeSkinId: skinId };
        }
        return char;
      })
    );
  };

  // Select Tutor
  const handleSelectCharacter = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      activeCharacterId: id
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between font-sans selection:bg-indigo-500 selection:text-white" id="codequest-app-root">
      
      {/* 1. TOP HEADER NAVIGATION - GAMING RIBBON */}
      <header className="bg-white border-b border-slate-100 shadow-xs sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-md cursor-pointer" onClick={() => setActiveView('path')}>
              Q
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-1.5 leading-none">
                CodeQuest
                <span className="bg-indigo-100 text-indigo-700 font-bold font-mono text-[9px] px-1.5 py-0.5 rounded uppercase">
                  Aprenda Programando
                </span>
              </h1>
              <p className="text-[10px] text-slate-400 mt-0.5">Educação Lúdica de Lógica Computacional</p>
            </div>
          </div>

          {/* User profile with streak, wallet & ranking standings */}
          <div className="flex items-center gap-3.5 flex-wrap">
            
            {/* User name card */}
            <div className="flex items-center gap-2 border border-slate-150 rounded-xl px-3 py-1.5 bg-slate-50/50 cursor-pointer" onClick={() => { setEditingName(userName); setShowWelcomeModal(true); }}>
              <div className="w-5 h-5 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center text-[10px]">
                {userName.charAt(0).toUpperCase()}
              </div>
              <span className="text-xs font-bold text-slate-700 truncate max-w-[90px]">{userName || 'Estudante'}</span>
            </div>

            {/* Streak Widget */}
            <div className="flex items-center gap-1 bg-orange-50 border border-orange-100 text-orange-700 rounded-xl px-3 py-1.5 font-mono text-xs font-bold shadow-xs">
              <Flame className="h-4 w-4 text-orange-500 animate-pulse" />
              <span>{progress.streak} dias</span>
            </div>

            {/* Coin Wallet */}
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-100 text-amber-700 rounded-xl px-3 py-1.5 font-mono text-xs font-bold shadow-xs cursor-pointer" onClick={() => setActiveView('shop')}>
              <Coins className="h-4 w-4 text-amber-500" />
              <span>{progress.coins} moedas</span>
            </div>

            {/* Active Character Widget */}
            <div
              onClick={() => setActiveView('shop')}
              className="flex items-center gap-1.5 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-xl px-2.5 py-1.5 hover:bg-indigo-100/50 transition cursor-pointer"
            >
              <span className="text-lg">{activeCharacter?.skins.find(s => s.id === activeCharacter.activeSkinId)?.emoji || activeCharacter?.emoji || '🤖'}</span>
              <span className="text-[9px] font-black uppercase tracking-wider hidden sm:inline">TUTOR</span>
            </div>

          </div>

        </div>

        {/* 2. MAIN CATEGORIES TABS RIBBON */}
        <div className="max-w-7xl mx-auto px-4 pb-0.5 flex gap-1 overflow-x-auto scrollbar-none border-t border-slate-50 pt-1">
          <button
            onClick={() => setActiveView('path')}
            className={`py-3 px-4 text-xs font-bold flex items-center gap-1.5 border-b-2 transition shrink-0 uppercase tracking-wider ${
              activeView === 'path'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            <Compass className="h-4 w-4" /> Mapa de Quests
          </button>
          
          <button
            onClick={() => setActiveView('lessons')}
            className={`py-3 px-4 text-xs font-bold flex items-center gap-1.5 border-b-2 transition shrink-0 uppercase tracking-wider ${
              activeView === 'lessons'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            <BookOpen className="h-4 w-4" /> Centro de Lições
          </button>

          <button
            onClick={() => setActiveView('project')}
            className={`py-3 px-4 text-xs font-bold flex items-center gap-1.5 border-b-2 transition shrink-0 uppercase tracking-wider ${
              activeView === 'project'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            <Code className="h-4 w-4" /> Projeto Final {progress.completedProjects.includes(activeLevelId) && '✓'}
          </button>

          <button
            onClick={() => setActiveView('shop')}
            className={`py-3 px-4 text-xs font-bold flex items-center gap-1.5 border-b-2 transition shrink-0 uppercase tracking-wider ${
              activeView === 'shop'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            <Zap className="h-4 w-4" /> Mascotes & Skins
          </button>

          <button
            onClick={() => setActiveView('ranking')}
            className={`py-3 px-4 text-xs font-bold flex items-center gap-1.5 border-b-2 transition shrink-0 uppercase tracking-wider ${
              activeView === 'ranking'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            <Trophy className="h-4 w-4" /> Ranking Global
          </button>
        </div>
      </header>

      {/* 3. MAIN CONTENTS PANELS WITH TRANSITIONS */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 pb-20">
        
        <AnimatePresence mode="wait">
          
          {/* QUEST PATH VIEW */}
          {activeView === 'path' && (
            <motion.div
              layout
              key="path-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <QuestMap
                levels={LEVELS}
                progress={progress}
                onSelectLevel={handleSelectLevel}
                activeLevelId={activeLevelId}
              />
            </motion.div>
          )}

          {/* ACADEMIC LESSONS / MISSIONS CENTER */}
          {activeView === 'lessons' && (
            <motion.div
              key="lessons-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider font-mono">QUEST CORRENTE: NÍVEL {activeLevelId}</span>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">{activeLevel.title}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{activeLevel.theme} - complete as missões abaixo e o projeto para avançar.</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-semibold">Saltar Quest:</span>
                  <select
                    value={activeLevelId}
                    onChange={(e) => {
                      const lvlId = parseInt(e.target.value);
                      if (progress.currentLevelId >= lvlId) {
                        setActiveLevelId(lvlId);
                        setSelectedMission(null);
                      } else {
                        alert(`Geral do Sistema: A Quest ${lvlId} requer nível de progresso alcançado correspondente.`);
                      }
                    }}
                    className="bg-white border border-slate-200 text-xs font-bold rounded-lg px-2.5 py-1.5 focus:outline-none"
                    id="select-quest-dropdown"
                  >
                    {LEVELS.map((l) => (
                      <option
                        key={l.id}
                        value={l.id}
                        disabled={progress.currentLevelId < l.id}
                      >
                        Nível {l.id} {progress.currentLevelId < l.id ? '🔒' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Grid layout containing left missions sidebar, right mission panel */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Missions index selection */}
                <div className="space-y-3" id="lessons-sidebar-index">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Exercícios de Prática ({activeLevel.missions.length})</h3>
                  <div className="space-y-2">
                    {activeLevel.missions.map((m, idx) => {
                      const isCompleted = progress.completedMissions.includes(m.id);
                      const isSelected = selectedMission?.id === m.id;

                      return (
                        <div
                          key={m.id}
                          onClick={() => setSelectedMission(m)}
                          className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex items-center justify-between ${
                            isSelected
                              ? 'bg-indigo-600 border-indigo-700 text-white shadow-md'
                              : isCompleted
                              ? 'bg-emerald-50/50 border-emerald-100 hover:border-emerald-200 text-slate-800'
                              : 'bg-white border-slate-150 hover:border-slate-200 text-slate-800'
                          }`}
                          id={`select-mission-card-${m.id}`}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-indigo-500 text-white'
                                : isCompleted
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-slate-100 text-slate-500'
                            }`}>
                              {idx + 1}
                            </span>
                            <div>
                              <h4 className="font-bold text-xs md:text-sm leading-snug line-clamp-1">
                                {m.title}
                              </h4>
                              <p className={`text-[10px] mt-0.5 ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>
                                Recompensa: {m.rewardCoins} moedas
                              </p>
                            </div>
                          </div>
                          {isCompleted && (
                            <CheckCircle className={`h-4 w-4 shrink-0 ${isSelected ? 'text-white' : 'text-emerald-500'}`} />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Level Mini-Project Callout */}
                  <div
                    onClick={() => setActiveView('project')}
                    className={`rounded-xl border p-4 text-left cursor-pointer transition-all ${
                      progress.completedProjects.includes(activeLevelId)
                        ? 'bg-emerald-50 border-emerald-100 hover:border-emerald-200 text-slate-800'
                        : 'bg-indigo-50/50 border-indigo-100 hover:border-indigo-200 text-slate-800'
                    }`}
                  >
                    <span className="text-[9px] font-bold text-indigo-650 tracking-wider uppercase font-mono block mb-1">Passo de Desbravamento</span>
                    <h4 className="font-black text-xs md:text-sm text-slate-800">
                      🛠️ Mini-Projeto Final: {activeLevel.projectTitle}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {progress.completedProjects.includes(activeLevelId) ? '✓ Concluído com sucesso!' : 'Pendente. Complete o teste prático de código para legitimar o nível.'}
                    </p>
                  </div>
                </div>

                {/* Right Area Workspace (Active Exercise Display) */}
                <div className="lg:col-span-2">
                  {selectedMission ? (
                    <MissionPanel
                      mission={selectedMission}
                      progress={progress}
                      activeCharacter={activeCharacter}
                      onMissionSuccess={handleMissionSuccess}
                      onSpendCoins={handleSpendCoins}
                    />
                  ) : (
                    <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-12 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto text-xl font-mono">
                        &lt;/&gt;
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-700 text-base">Preparado para Codar?</h3>
                        <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                          Selecione um dos desafios/exercícios no índice lateral esquerdo para carregar o console das lições.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          )}

          {/* ACTIVE LEVEL MINI-PROJECT VIEW */}
          {activeView === 'project' && (
            <motion.div
              layout
              key="project-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ProjectPanel
                level={activeLevel}
                progress={progress}
                activeCharacter={activeCharacter}
                onProjectSuccess={handleProjectSuccess}
                onSpendCoins={handleSpendCoins}
              />
            </motion.div>
          )}

          {/* MASCORT HERO & SKINS STORE SHOP */}
          {activeView === 'shop' && (
            <motion.div
              layout
              key="shop-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <MascotShopList
                characters={characterList}
                progress={progress}
                onSelectCharacter={handleSelectCharacter}
                onBuySkin={handleBuySkin}
                onSelectSkin={handleSelectSkin}
              />
            </motion.div>
          )}

          {/* SIMULATED GLOBAL LEADERBOARD */}
          {activeView === 'ranking' && (
            <motion.div
              layout
              key="ranking-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <RankingLeaderboard
                rankingUsers={INITIAL_LEADERBOARD}
                userScore={userScore}
                streak={progress.streak}
                currentLevelId={progress.currentLevelId}
                userName={userName || 'Aprendiz'}
              />
            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* 4. MODALS/CONGRATULATIONS ALERTS */}
      <AnimatePresence>
        
        {/* Welcome Name Selector Modal (triggers on empty name) */}
        {showWelcomeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              className="bg-white rounded-2xl p-6 md:p-8 max-w-md w-full border border-slate-150 shadow-2xl space-y-5 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 mx-auto text-2xl font-bold">
                🎮
              </div>

              <div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Qual seu apelido hacker?</h3>
                <p className="text-xs text-slate-400 mt-1">Digite um apelido divertido para identificar seu personagem e atualizar seu perfil no ranking:</p>
              </div>

              <form onSubmit={handleSaveUserName} className="space-y-4">
                <input
                  type="text"
                  placeholder="ex: CodadorMestreX"
                  required
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  maxLength={16}
                  className="w-full text-center p-3 outline-none border border-slate-200 focus:border-indigo-500 rounded-xl font-bold text-slate-850 bg-slate-50 focus:bg-white transition"
                  id="welcome-name-input"
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!userName) setUserName('Aprendiz');
                      setShowWelcomeModal(false);
                    }}
                    className="flex-1 py-3 text-xs font-semibold text-slate-500 hover:bg-slate-100 rounded-xl"
                  >
                    Pular (Aprendiz)
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm"
                  >
                    Salvar Perfil
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}

        {/* Level Up Unlocked Modal Popups */}
        {congratsLevelUp !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-indigo-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-slate-900 border border-indigo-500/30 rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl text-center space-y-5 text-white"
            >
              <div className="relative">
                <PartyPopper className="h-16 w-16 text-yellow-400 mx-auto animate-bounce" />
                <Sparkles className="h-6 w-6 text-indigo-400 absolute top-0 right-1/3 animate-ping" />
              </div>

              <div>
                <span className="text-[10px] font-black tracking-widest text-indigo-400 uppercase font-mono">CONQUISTA REVELADA</span>
                <h3 className="text-2xl font-black text-white tracking-tight mt-1">Quest de Nível {congratsLevelUp - 1} Concluída!</h3>
                <p className="text-xs text-indigo-200 mt-2">Você dominou تماماً os conceitos de estudo e compilou o código final com extrema destreza.</p>
              </div>

              {/* Character Unlock Alert */}
              {congratsLevelUp === 2 && (
                <div className="bg-indigo-900/30 rounded-xl p-3 border border-indigo-500/20 text-xs">
                  <span className="font-bold text-indigo-300 block">👤 MASCORT DESBLOQUEADO: Hacker Amigável</span>
                  Você acabou de recrutar o Hacker para o seu deck de tutores! Acesse Mascotes para ativá-lo.
                </div>
              )}
              {congratsLevelUp === 4 && (
                <div className="bg-indigo-900/30 rounded-xl p-3 border border-indigo-500/20 text-xs">
                  <span className="font-bold text-indigo-300 block">👩‍🔬 MASCORT DESBLOQUEADO: Cientista Ada</span>
                  A cientista Ada agora lidera seus blocos de árvore de busca! Desbravamento facilitado.
                </div>
              )}
              {congratsLevelUp === 6 && (
                <div className="bg-indigo-900/30 rounded-xl p-3 border border-indigo-500/20 text-xs">
                  <span className="font-bold text-indigo-300 block">🧙‍♂️ MASCORT DESBLOQUEADO: Mestre Linus</span>
                  Linus aceitou debugar seu código! Ganhe bônus gigantes de recompensas.
                </div>
              )}

              <div className="bg-slate-950 p-3 rounded-lg flex justify-between items-center text-xs font-mono border border-slate-850">
                <span className="text-slate-400">Novo nível máximo liberado:</span>
                <span className="text-indigo-400 font-bold">Nível {congratsLevelUp}</span>
              </div>

              <button
                onClick={() => {
                  setActiveLevelId(congratsLevelUp);
                  setSelectedMission(null);
                  setCongratsLevelUp(null);
                  setActiveView('lessons');
                }}
                className="w-full bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold py-3 rounded-xl text-xs shadow-md"
              >
                Prosseguir para Quest {congratsLevelUp}
              </button>
            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* 5. MINIMALIST FOOTER STATUS BAR */}
      <footer className="bg-slate-900 text-slate-500 border-t border-slate-800 text-xs py-5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-left">
            &copy; {new Date().getFullYear()} <strong>CodeQuest</strong> – Jogo de Programação Educativo. Projeto Acadêmico Interativo.
          </p>
          <div className="flex gap-4 font-mono text-[10px]">
            <span>Estúdio de Desenvolvimento Ativo</span>
            <span>Estágios: 7 Níveis</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
