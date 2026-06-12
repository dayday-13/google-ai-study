import React from 'react';
import { LeaderboardUser } from '../types';
import { Trophy, Flame, Coins, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface RankingLeaderboardProps {
  rankingUsers: LeaderboardUser[];
  userScore: number;
  streak: number;
  currentLevelId: number;
  userName: string;
}

export default function RankingLeaderboard({
  rankingUsers,
  userScore,
  streak,
  currentLevelId,
  userName,
}: RankingLeaderboardProps) {
  // Sort the ranking list including current score state
  const mergedList: LeaderboardUser[] = [
    ...rankingUsers.filter((u) => !u.isCurrentUser), // Filter out stale user record if any
    {
      id: 'current_user',
      name: `${userName} (Você)`,
      avatar: '💻',
      avatarColor: 'bg-indigo-600',
      level: currentLevelId,
      score: userScore,
      isCurrentUser: true,
    },
  ].sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-6" id="leaderboard-container">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
            <Trophy className="text-amber-500 h-6 w-6" />
            Ranking de Programadores
          </h2>
          <p className="text-sm text-slate-500">
            Compare seu desempenho, pontuações acumuladas e nível técnico com outros alunos e hackers em tempo de execução real!
          </p>
        </div>

        <div className="flex gap-2 self-start md:self-auto">
          <div className="bg-orange-50 border border-orange-100 rounded-xl px-3 py-1.5 flex items-center gap-1.5 font-mono text-sm">
            <Flame className="text-orange-500 h-4 w-4" />
            <span className="font-bold text-orange-700">{streak}</span>
            <span className="text-[10px] text-orange-600 font-semibold uppercase">Estreia de Dias</span>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-3 py-1.5 flex items-center gap-1.5 font-mono text-sm">
            <Award className="text-indigo-500 h-4 w-4" />
            <span className="font-bold text-indigo-700">{userScore}</span>
            <span className="text-[10px] text-indigo-600 font-semibold uppercase">XP Total</span>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto space-y-3">
        {mergedList.map((user, idx) => {
          const isTop3 = idx < 3;
          const medalGradients = [
            'from-amber-400 to-amber-500 shadow-amber-300/30',
            'from-slate-300 to-slate-400 shadow-slate-300/30',
            'from-amber-600 to-amber-700 shadow-amber-700/30',
          ];

          return (
            <motion.div
              layout
              key={user.id}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                user.isCurrentUser
                  ? 'bg-indigo-50 border-indigo-200 ring-2 ring-indigo-500/20 shadow-sm'
                  : 'bg-white border-slate-100 hover:border-slate-200 shadow-xs'
              }`}
            >
              <div className="flex items-center gap-3">
                {/* Placement Rank Badge */}
                <div
                  className={`w-8 h-8 rounded-full font-bold flex items-center justify-center text-sm font-mono shrink-0 shadow-sm ${
                    isTop3
                      ? `bg-gradient-to-r text-white ${medalGradients[idx]}`
                      : 'bg-slate-50 text-slate-500 border border-slate-200'
                  }`}
                >
                  {idx + 1}
                </div>

                {/* Avatar and name */}
                <div
                  className={`w-10 h-10 rounded-xl ${user.avatarColor} text-white flex items-center justify-center text-xl shrink-0 shadow-xs`}
                >
                  {user.avatar}
                </div>

                <div>
                  <h4
                    className={`font-semibold tracking-tight text-sm md:text-base ${
                      user.isCurrentUser ? 'text-indigo-900 font-bold' : 'text-slate-800'
                    }`}
                  >
                    {user.name}
                  </h4>
                  <p className="text-xs text-slate-400">
                    Nível {user.level} alcançado
                  </p>
                </div>
              </div>

              {/* Score indicator */}
              <div className="text-right">
                <span className="font-bold text-slate-800 font-mono text-sm md:text-base">
                  {user.score}
                </span>
                <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">
                  Pontos XP
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="max-w-2xl mx-auto rounded-xl bg-slate-50 border border-slate-150 p-4 text-center mt-6">
        <p className="text-xs text-slate-500 font-medium">
          💡 <strong>Como ganhar mais pontos:</strong> Cada lição concluída dá <strong>100 pontos</strong> multiplicado pelo nível dela. Criar e testar os mini-projetos dá um bônus especial de <strong>300 pontos</strong> por nível! Mantenha suas ofensivas de estudo para o bônus máximo.
        </p>
      </div>
    </div>
  );
}
