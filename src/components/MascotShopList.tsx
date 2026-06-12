import React from 'react';
import { Character, UserProgress } from '../types';
import { Sparkles, Coins, Check, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface MascotShopListProps {
  characters: Character[];
  progress: UserProgress;
  onSelectCharacter: (id: string) => void;
  onBuySkin: (characterId: string, skinId: string, cost: number) => void;
  onSelectSkin: (characterId: string, skinId: string) => void;
}

export default function MascotShopList({
  characters,
  progress,
  onSelectCharacter,
  onBuySkin,
  onSelectSkin,
}: MascotShopListProps) {
  return (
    <div className="space-y-8" id="mascot-shop-container">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
            <Sparkles className="text-amber-500 h-6 w-6" />
            Vespas, Tutors & Skins
          </h2>
          <p className="text-sm text-slate-500">
            Desbloqueie aliados de programação ao avançar de nível. Use suas moedas para comprar novas skins e ative super poderes passivos!
          </p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 flex items-center gap-2 self-start md:self-auto">
          <Coins className="text-amber-500 h-5 w-5 animate-pulse" />
          <span className="font-bold text-amber-700 font-mono text-lg">
            {progress.coins}
          </span>
          <span className="text-xs text-amber-600 font-medium">moedas</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {characters.map((char) => {
          const isUnlocked = progress.currentLevelId >= char.levelRequired;
          const isActive = progress.activeCharacterId === char.id;

          return (
            <motion.div
              key={char.id}
              className={`rounded-2xl border p-6 flex flex-col justify-between transition-all relative ${
                isUnlocked
                  ? isActive
                    ? 'border-indigo-500 bg-indigo-50/10 shadow-md ring-2 ring-indigo-500/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                  : 'border-slate-200 bg-slate-50 opacity-75'
              }`}
              layout
              id={`shop-char-item-${char.id}`}
            >
              <div>
                {/* Header character info */}
                <div className="flex gap-4 items-start">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shadow-sm ${
                      char.baseColor
                    } text-white shrink-0`}
                  >
                    {char.emoji}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-slate-800 text-lg">{char.name}</h3>
                      {isUnlocked ? (
                        isActive && (
                          <span className="bg-indigo-100 text-indigo-700 text-xs px-2.5 py-0.5 rounded-full font-medium flex items-center gap-1">
                            <UserCheck className="h-3 w-3" /> Ativo
                          </span>
                        )
                      ) : (
                        <span className="bg-slate-200 text-slate-600 text-xs px-2.5 py-0.5 rounded-full font-semibold">
                          Bloqueado (Nív. {char.levelRequired})
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{char.description}</p>
                  </div>
                </div>

                {/* Passive Power Description */}
                <div className="mt-4 bg-slate-50 rounded-xl p-3 border border-slate-100">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <span className="text-indigo-500">⚡ {char.powerName}:</span>
                    <span className="font-normal text-slate-500">{char.powerDescription}</span>
                  </div>
                </div>

                {/* Skins grid */}
                {isUnlocked && (
                  <div className="mt-5 space-y-2">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Skins do Personagem</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {char.skins.map((skin) => {
                        const compositeId = `${char.id}-${skin.id}`;
                        const isSkinUnlocked = skin.cost === 0 || progress.boughtSkins.includes(compositeId);
                        const isSkinActive = char.activeSkinId === skin.id;

                        return (
                          <div
                            key={skin.id}
                            className={`rounded-lg border p-2 flex flex-col justify-between text-center transition-all ${
                              isSkinActive
                                ? 'border-amber-500 bg-amber-50/50'
                                : 'border-slate-100 hover:border-slate-200'
                            }`}
                            id={`skin-button-${char.id}-${skin.id}`}
                          >
                            <span className="text-2xl my-1">{skin.emoji}</span>
                            <span className="text-[11px] font-bold text-slate-700 truncate">{skin.name}</span>

                            {isSkinUnlocked ? (
                              isSkinActive ? (
                                <button className="mt-2 w-full py-1 text-[10px] rounded bg-amber-500 text-white font-semibold flex items-center justify-center gap-1">
                                  <Check className="h-3 w-3 shrink-0" /> Ativo
                                </button>
                              ) : (
                                <button
                                  onClick={() => onSelectSkin(char.id, skin.id)}
                                  className="mt-2 w-full py-1 text-[10px] rounded bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200"
                                >
                                  Usar
                                </button>
                              )
                            ) : (
                              <button
                                onClick={() => onBuySkin(char.id, skin.id, skin.cost)}
                                disabled={progress.coins < skin.cost}
                                className={`mt-2 w-full py-1 text-[10px] rounded font-bold flex items-center justify-center gap-1 ${
                                  progress.coins >= skin.cost
                                    ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                }`}
                              >
                                <Coins className="h-2.5 w-2.5" />
                                {skin.cost}
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Unlock / Set Active button */}
              {isUnlocked && !isActive && (
                <button
                  onClick={() => onSelectCharacter(char.id)}
                  className="mt-5 w-full bg-indigo-600 font-semibold text-white py-2 px-4 rounded-xl text-xs hover:bg-indigo-700 transition shadow-sm"
                  id={`activate-tutor-${char.id}`}
                >
                  Selecionar {char.name} como Tutor Ativo
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
