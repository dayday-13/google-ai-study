import React from 'react';
import { Level, UserProgress } from '../types';
import {
  Code,
  GitBranch,
  Cpu,
  Database,
  Cuboid,
  Zap,
  Terminal,
  Lock,
  CheckCircle,
  PlayCircle,
  HelpCircle,
  Coins
} from 'lucide-react';
import { motion } from 'motion/react';

// Map string icon names to Lucide icons
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code,
  GitBranch,
  Cpu,
  Database,
  Cuboid,
  Zap,
  Terminal,
};

interface QuestMapProps {
  levels: Level[];
  progress: UserProgress;
  onSelectLevel: (levelId: number) => void;
  activeLevelId: number;
}

export default function QuestMap({
  levels,
  progress,
  onSelectLevel,
  activeLevelId,
}: QuestMapProps) {
  // Check completion rates per level
  const getLevelStats = (lvl: Level) => {
    const missionIds = lvl.missions.map((m) => m.id);
    const completedCount = missionIds.filter((id) =>
      progress.completedMissions.includes(id)
    ).length;
    const isProjectDone = progress.completedProjects.includes(lvl.id);
    const totalItems = missionIds.length + 1; // +1 for the project
    const itemsDone = completedCount + (isProjectDone ? 1 : 0);
    const percentage = Math.round((itemsDone / totalItems) * 100);

    return { completedCount, totalItems, itemsDone, percentage };
  };

  return (
    <div className="space-y-8" id="quest-map-container">
      <div className="text-center max-w-xl mx-auto space-y-2 mb-6">
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          Sua Jornada de Código
        </h2>
        <p className="text-sm text-slate-500">
          Aprenda fundamentos, lógica, estruturas e algoritmos interativamente em uma sequência divertida de quests digitais!
        </p>
      </div>

      <div className="relative max-w-3xl mx-auto px-4">
        {/* Connection pathway line (dashed style behind nodes) */}
        <div className="absolute top-12 bottom-12 left-1/2 w-0.5 border-l-2 border-dashed border-slate-200 -translate-x-1/2 hidden md:block" />

        <div className="space-y-12">
          {levels.map((lvl, index) => {
            const isUnlocked = progress.currentLevelId >= lvl.id;
            const isCompleted = progress.currentLevelId > lvl.id ||
              (progress.currentLevelId === lvl.id && getLevelStats(lvl).percentage === 100);
            const isSelected = activeLevelId === lvl.id;
            const stats = getLevelStats(lvl);

            // Icon component
            const IconComponent = iconMap[lvl.badge] || HelpCircle;

            // Positioning alternating rows for grid
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={lvl.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`relative flex flex-col md:flex-row items-center gap-6 ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
                id={`quest-level-node-${lvl.id}`}
              >
                {/* Visual node pill in the center (connected on desktop) */}
                <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center z-10">
                  <button
                    onClick={() => isUnlocked && onSelectLevel(lvl.id)}
                    disabled={!isUnlocked}
                    className={`w-14 h-14 rounded-full flex items-center justify-center border-4 shadow-md transition-all ${
                      isCompleted
                        ? 'bg-emerald-500 border-white text-white hover:scale-105'
                        : isUnlocked
                        ? isSelected
                          ? 'bg-indigo-600 border-indigo-200 text-white animate-pulse scale-110'
                          : 'bg-white border-indigo-400 text-indigo-600 hover:scale-105 hover:bg-slate-50'
                        : 'bg-slate-100 border-slate-300 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="h-6 w-6" />
                    ) : isUnlocked ? (
                      <PlayCircle className="h-6 w-6" />
                    ) : (
                      <Lock className="h-5 w-5" />
                    )}
                  </button>
                </div>

                {/* Left/Right Text Content Card */}
                <div className="w-full md:w-[45%]">
                  <div
                    onClick={() => isUnlocked && onSelectLevel(lvl.id)}
                    className={`rounded-2xl border p-5 transition-all text-left cursor-pointer relative overflow-hidden ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/10 ring-2 ring-indigo-500/15'
                        : isUnlocked
                        ? 'border-slate-200 bg-white hover:border-indigo-200 hover:shadow-xs'
                        : 'border-slate-100 bg-slate-50/50 opacity-80 cursor-not-allowed'
                    }`}
                  >
                    {!isUnlocked && (
                      <div className="absolute top-2 right-2 text-slate-300">
                        <Lock className="h-4 w-4" />
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2.5 rounded-xl ${
                          isCompleted
                            ? 'bg-emerald-50 text-emerald-600'
                            : isSelected
                            ? 'bg-indigo-100 text-indigo-700 font-bold'
                            : isUnlocked
                            ? 'bg-slate-100 text-slate-600'
                            : 'bg-slate-150 text-slate-400'
                        }`}
                      >
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div>
                        {/* Level badge */}
                        <span className="text-[10px] font-bold tracking-wider uppercase text-indigo-500 font-mono">
                          QUEST {lvl.id}
                        </span>
                        <h3 className="font-bold text-slate-800 text-base leading-tight mt-0.5">
                          {lvl.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 mt-2.5 font-medium">
                      Tema: <span className="text-slate-700">{lvl.theme}</span>
                    </p>
                    <p className="text-xs text-slate-400 mt-1 truncate">
                      {lvl.description}
                    </p>

                    {/* Progress visual bar */}
                    {isUnlocked && (
                      <div className="mt-4 pt-3 border-t border-slate-50">
                        <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mb-1.5">
                          <span className="font-bold">Progressão da Quest</span>
                          <span className="font-bold">{stats.percentage}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-500 ${
                              isCompleted ? 'bg-emerald-500' : 'bg-indigo-500'
                            }`}
                            style={{ width: `${stats.percentage}%` }}
                          />
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1">
                          <span>{stats.itemsDone} de {stats.totalItems} tarefas concluídas</span>
                          {stats.percentage === 100 && (
                            <span className="text-emerald-600 font-bold">100% Completo!</span>
                          )}
                        </div>
                      </div>
                    )}

                    {!isUnlocked && (
                      <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400 flex items-center gap-1">
                        <span>🔒 Requer Nível {lvl.id} desbloqueado.</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Empty spacer spacer matching layout symmetry */}
                <div className="w-full md:w-[45%] hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
