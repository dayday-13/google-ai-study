import React, { useState, useEffect } from 'react';
import { Mission, MissionType, UserProgress, Character } from '../types';
import { HelpCircle, Sparkles, HelpCircle as HintIcon, CheckCircle2, AlertTriangle, ArrowRight, Code } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MissionPanelProps {
  mission: Mission;
  progress: UserProgress;
  activeCharacter: Character | undefined;
  onMissionSuccess: (missionId: string, rewardCoins: number) => void;
  onSpendCoins: (amount: number) => void;
}

export default function MissionPanel({
  mission,
  progress,
  activeCharacter,
  onMissionSuccess,
  onSpendCoins,
}: MissionPanelProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState<string>('');
  const [blocks, setBlocks] = useState<string[]>([]);
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [hintCostPaid, setHintCostPaid] = useState<boolean>(false);

  // Load drag-drop blocks on mount or change
  useEffect(() => {
    if (mission.type === MissionType.DRAG_DROP && mission.dragBlocks) {
      // Shuffle deep copies of block arrays so student organizes them
      const shuffled = [...mission.dragBlocks].sort(() => Math.random() - 0.5);
      setBlocks(shuffled);
    }
    // Reset answers state on level/mission change
    setSelectedOptionId(null);
    setTypedAnswer('');
    setIsChecked(false);
    setIsCorrect(null);
    setShowHint(false);
    setHintCostPaid(false);
  }, [mission]);

  // Handle block reordering
  const moveBlock = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === blocks.length - 1) return;

    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    const newBlocks = [...blocks];
    const temp = newBlocks[index];
    newBlocks[index] = newBlocks[targetIdx];
    newBlocks[targetIdx] = temp;
    setBlocks(newBlocks);
  };

  // Determine hint coin cost (with Mascot discounts applied)
  const getHintCost = () => {
    const discount = activeCharacter?.powerHintDiscount || 0;
    const baseCost = 10;
    const finalCost = Math.max(0, baseCost - discount);
    return finalCost;
  };

  const handleRevealHint = () => {
    if (hintCostPaid || showHint) {
      setShowHint(true);
      return;
    }

    const cost = getHintCost();
    if (progress.coins >= cost) {
      onSpendCoins(cost);
      setHintCostPaid(true);
      setShowHint(true);
    } else {
      alert('Você não tem moedas suficientes para comprar uma dica!');
    }
  };

  const handleCheckAnswer = () => {
    let correct = false;

    if (mission.type === MissionType.QUIZ) {
      correct = selectedOptionId === mission.correctAnswer;
    } else if (mission.type === MissionType.CODE_FILL) {
      // Normalize comparison (strip whitespaces and case-insensitive check)
      const cleanedInput = typedAnswer.trim().toLowerCase();
      const cleanedTarget = (mission.correctAnswer || '').trim().toLowerCase();
      correct = cleanedInput === cleanedTarget;
    } else if (mission.type === MissionType.DRAG_DROP) {
      // Check order
      correct = JSON.stringify(blocks) === JSON.stringify(mission.correctOrder || []);
    }

    setIsCorrect(correct);
    setIsChecked(true);

    if (correct) {
      const bonusMultiplier = activeCharacter?.powerBonusRatio || 1.0;
      const finalReward = Math.round(mission.rewardCoins * bonusMultiplier);
      onMissionSuccess(mission.id, finalReward);
    }
  };

  const isCompleted = progress.completedMissions.includes(mission.id);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs relative overflow-hidden flex flex-col md:flex-row min-h-[450px]">
      {/* Exercise core workspace */}
      <div className="flex-1 p-6 flex flex-col justify-between" id={`mission-workspace-${mission.id}`}>
        <div>
          {/* Header indicator */}
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-2.5 py-1 uppercase tracking-wider">
              {mission.type === MissionType.QUIZ
                ? '🧠 Desafio Teórico'
                : mission.type === MissionType.CODE_FILL
                ? '📝 Preencher Código'
                : '🧱 Organizar Algoritmo'}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-amber-600 font-bold bg-amber-50 rounded-full px-2.5 py-1">
              <Sparkles className="h-3 w-3" />+{mission.rewardCoins} moedas
            </div>
          </div>

          <h3 className="text-xl font-bold text-slate-800 tracking-tight leading-tight mb-2">
            {mission.title}
          </h3>
          <p className="text-xs text-slate-500 mb-5 leading-relaxed">
            {mission.description}
          </p>

          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4.5 mb-5">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Instruções</h4>
            <p className="text-xs md:text-sm text-slate-700 font-medium whitespace-pre-line leading-relaxed">
              {mission.instructions}
            </p>
          </div>

          {/* RENDERING EXERCISE TYPE */}
          <div className="space-y-4">
            {/* 1. QUIZ TYPE */}
            {mission.type === MissionType.QUIZ && mission.options && (
              <div className="grid grid-cols-1 gap-3.5">
                {mission.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      disabled={isChecked}
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`text-left p-4 rounded-xl border text-xs md:text-sm transition-all flex items-start gap-3 ${
                        isChecked
                          ? opt.id === mission.correctAnswer
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                            : isSelected
                            ? 'bg-rose-50 border-rose-200 text-rose-800'
                            : 'bg-white border-slate-100 text-slate-400'
                          : isSelected
                          ? 'border-indigo-500 bg-indigo-50/20 text-indigo-900 ring-2 ring-indigo-500/10'
                          : 'border-slate-150 bg-white hover:border-slate-200 text-slate-700 hover:bg-slate-50/50'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full border shrink-0 flex items-center justify-center font-bold text-xs bg-slate-50 text-slate-500">
                        {opt.id.toUpperCase()}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* 2. CODE FILL TYPE */}
            {mission.type === MissionType.CODE_FILL && mission.codeTemplate && (
              <div className="space-y-3">
                <div className="bg-slate-900 rounded-xl p-4.5 font-mono text-xs text-indigo-200 relative shadow-inner">
                  <div className="absolute top-2 right-2 text-[10px] text-slate-500 uppercase font-mono font-bold">Python Console</div>
                  <pre className="whitespace-pre-wrap leading-relaxed text-left">
                    {mission.codeTemplate.split('___').map((part, index, array) => (
                      <React.Fragment key={index}>
                        {part}
                        {index < array.length - 1 && (
                          <span className="inline-block py-0.5 px-1 bg-indigo-950 border border-indigo-700/50 rounded-md">
                            <input
                              type="text"
                              value={typedAnswer}
                              disabled={isChecked}
                              onChange={(e) => setTypedAnswer(e.target.value)}
                              placeholder="..."
                              className="bg-transparent text-amber-300 outline-none font-bold text-center w-28 placeholder-slate-600 focus:placeholder-transparent"
                            />
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </pre>
                </div>
                <p className="text-[10px] text-slate-400 font-medium">
                  Digite a palavra-chave correta que preenche a lacuna do terminal.
                </p>
              </div>
            )}

            {/* 3. DRAG & DROP TYPE */}
            {mission.type === MissionType.DRAG_DROP && (
              <div className="space-y-3">
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Use as setas para alinhar o algoritmo na sequência correta:</p>
                <div className="space-y-2">
                  {blocks.map((block, idx) => (
                    <motion.div
                      key={block}
                      layout
                      className="bg-slate-900 text-indigo-300 font-mono text-xs p-3.5 rounded-xl border border-slate-800 flex items-center justify-between"
                    >
                      <span>{block}</span>
                      <div className="flex gap-1.5" id={`block-controls-${idx}`}>
                        <button
                          disabled={idx === 0 || isChecked}
                          onClick={() => moveBlock(idx, 'up')}
                          className="p-1.5 bg-slate-800 rounded-md text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
                        >
                          ▲
                        </button>
                        <button
                          disabled={idx === blocks.length - 1 || isChecked}
                          onClick={() => moveBlock(idx, 'down')}
                          className="p-1.5 bg-slate-800 rounded-md text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
                        >
                          ▼
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Buttons Action footer */}
        <div className="mt-8 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div>
            {!showHint ? (
              <button
                onClick={handleRevealHint}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 px-3.5 py-1.5 rounded-lg border border-indigo-100 transition"
              >
                <HintIcon className="h-3.5 w-3.5" />
                Obter Dica ({getHintCost()} moedas)
              </button>
            ) : (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3 text-xs text-left max-w-sm animate-fade-in">
                <span className="font-bold block text-amber-900 mb-0.5">Dica do Tutor:</span>
                {mission.hint}
              </div>
            )}
          </div>

          <div className="flex gap-2 w-full sm:w-auto justify-end">
            {!isChecked ? (
              <button
                onClick={handleCheckAnswer}
                disabled={
                  (mission.type === MissionType.QUIZ && !selectedOptionId) ||
                  (mission.type === MissionType.CODE_FILL && !typedAnswer.trim())
                }
                className="w-full sm:w-auto bg-indigo-600 text-white font-bold text-xs px-6 py-2.5 rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition"
                id="btn-verify-mission"
              >
                Verificar Algoritmo
              </button>
            ) : (
              <div className="flex items-center gap-2 w-full sm:w-auto">
                {isCorrect ? (
                  <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl px-4 py-2 text-xs font-bold w-full justify-center">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    Resposta Correta! Você ganhou as moedas de recompensa.
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row items-center gap-2 w-full">
                    <div className="flex items-center gap-1.5 bg-rose-50 text-rose-800 border border-rose-200 rounded-xl px-3 py-2 text-xs font-bold w-full justify-center shrink-0">
                      <AlertTriangle className="h-4 w-4 text-rose-500 shrink-0" />
                      Algoritmo Incorreto!
                    </div>
                    <button
                      onClick={() => {
                        setIsChecked(false);
                        setIsCorrect(null);
                        setSelectedOptionId(null);
                        setTypedAnswer('');
                      }}
                      className="px-4 py-2 bg-slate-800 text-white font-semibold text-xs rounded-xl hover:bg-slate-900"
                    >
                      Refazer
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sidebar helper avatar comments */}
      <div className="w-full md:w-60 bg-slate-900 p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-800 text-slate-300">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center text-5xl mx-auto shadow-md border-2 border-slate-700">
            {activeCharacter?.emoji || '🤖'}
          </div>
          <div>
            <h4 className="font-bold text-slate-100 text-sm">{activeCharacter?.name || 'Tutor Ativo'}</h4>
            <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">Coach de Codificação</span>
          </div>
          <div className="bg-slate-950/60 rounded-xl p-3 text-xs leading-relaxed text-slate-400 border border-slate-800/80">
            {isChecked ? (
              isCorrect ? (
                <span>"Fantástico compilado! Seu raciocínio lógico é cirúrgico. Continue avançando para dominar o próximo bloco de conhecimento!"</span>
              ) : (
                <span>"Hum, parece que faltou alinhar algum operador ou argumento. Que tal comprar uma dica com suas moedas para iluminar o caminho?"</span>
              )
            ) : (
              <span>"Analise com calma cada detalhe, como se você mesmo estivesse compilando essa linha no interpretador. Estou torcendo por ti!"</span>
            )}
          </div>
        </div>

        <div className="text-center mt-5 pt-4 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
          Suporte Ativo - {activeCharacter?.powerName || 'Básico'}
        </div>
      </div>
    </div>
  );
}
