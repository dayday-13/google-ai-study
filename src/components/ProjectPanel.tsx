import React, { useState, useEffect } from 'react';
import { Level, UserProgress, Character } from '../types';
import {
  Code,
  Coins,
  Sparkles,
  Play,
  RotateCcw,
  CheckCircle2,
  Gamepad2,
  ListPlus,
  Compass,
  TrendingUp,
  Flame,
  Volume2,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectPanelProps {
  level: Level;
  progress: UserProgress;
  activeCharacter: Character | undefined;
  onProjectSuccess: (levelId: number, rewardCoins: number) => void;
  onSpendCoins: (amount: number) => void;
}

export default function ProjectPanel({
  level,
  progress,
  activeCharacter,
  onProjectSuccess,
  onSpendCoins,
}: ProjectPanelProps) {
  const isProjectCompleted = progress.completedProjects.includes(level.id);

  // States for Level 1 Project (Conversor de Temperatura)
  const [celsiusInput, setCelsiusInput] = useState<number>(25);
  const [formulaBlank, setFormulaBlank] = useState<string>('');
  const [l1Status, setL1Status] = useState<'idle' | 'running' | 'success' | 'fail'>('idle');
  const [l1Output, setL1Output] = useState<number | null>(null);

  // States for Level 2 Project (Jogo de Adivinhação)
  const [l2CodeOk, setL2CodeOk] = useState<boolean>(false);
  const [l2IfCheck, setL2IfCheck] = useState<string>('');
  const [secretNumber, setSecretNumber] = useState<number>(42);
  const [l2Guess, setL2Guess] = useState<string>('');
  const [l2Output, setL2Output] = useState<string>('O computador pensou em um número de 1 a 100. Faça o seu palpite!');
  const [l2Attempts, setL2Attempts] = useState<number>(0);
  const [l2Finished, setL2Finished] = useState<boolean>(false);

  // States for Level 3 Project (DescontoLive Cupom)
  const [l3CodeOk, setL3CodeOk] = useState<boolean>(false);
  const [l3ReturnVal, setL3ReturnVal] = useState<string>('');
  const [cartTotal, setCartTotal] = useState<number>(150);
  const [selectedCupom, setSelectedCupom] = useState<string>('');
  const [finalDiscountedPrice, setFinalDiscountedPrice] = useState<number>(150);

  // States for Level 4 Project (Estoque Tracker Dicionário)
  const [l4CodeOk, setL4CodeOk] = useState<boolean>(false);
  const [l4DictMethod, setL4DictMethod] = useState<string>('');
  const [inventory, setInventory] = useState<Record<string, number>>({
    "Notebook Gamer": 8,
    "Mouse Wireless": 45,
    "Teclado Mecânico": 12,
    "Monitor 4K": 5
  });
  const [inventoryLog, setInventoryLog] = useState<string[]>(["Estoque iniciado com sucesso."]);

  // States for Level 5 Project (Pet Virtual)
  const [l5CodeOk, setL5CodeOk] = useState<boolean>(false);
  const [l5PetName, setL5PetName] = useState<string>('Byte');
  const [petEnergy, setPetEnergy] = useState<number>(100);
  const [petHappiness, setPetHappiness] = useState<number>(100);
  const [petStatusLog, setPetStatusLog] = useState<string>('Seu pet virtual Byte está acordado e com energia total!');

  // States for Level 6 Project (Busca Visualizer)
  const [l6Target, setL6Target] = useState<number>(75);
  const [l6CodeOk, setL6CodeOk] = useState<boolean>(false);
  const [l6DivisionCode, setL6DivisionCode] = useState<string>('');
  const [l6IsSearching, setL6IsSearching] = useState<boolean>(false);
  const [linearSteps, setLinearSteps] = useState<number[]>([]);
  const [binarySteps, setBinarySteps] = useState<number[]>([]);
  const [linearCount, setLinearCount] = useState<number>(0);
  const [binaryCount, setBinaryCount] = useState<number>(0);

  // States for Level 7 Project (Jogo da Forca)
  const [l7CodeOk, setL7CodeOk] = useState<boolean>(false);
  const [l7CheckCode, setL7CheckCode] = useState<string>('');
  const [hangmanWord, setHangmanWord] = useState<string>('ALGORITMO');
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [wrongCount, setWrongCount] = useState<number>(0);
  const [l7Status, setL7Status] = useState<'playing' | 'won' | 'lost'>('playing');

  // Load fresh states when level changes
  useEffect(() => {
    resetAllProjects();
  }, [level]);

  const resetAllProjects = () => {
    // L1
    setCelsiusInput(25);
    setFormulaBlank('');
    setL1Status('idle');
    setL1Output(null);

    // L2
    setL2CodeOk(false);
    setL2IfCheck('');
    setSecretNumber(Math.floor(Math.random() * 100) + 1);
    setL2Guess('');
    setL2Output('O computador pensou em um número de 1 a 100. Faça o seu palpite!');
    setL2Attempts(0);
    setL2Finished(false);

    // L3
    setL3CodeOk(false);
    setL3ReturnVal('');
    setCartTotal(150);
    setSelectedCupom('');
    setFinalDiscountedPrice(150);

    // L4
    setL4CodeOk(false);
    setL4DictMethod('');
    setInventory({
      "Notebook Gamer": 8,
      "Mouse Wireless": 45,
      "Teclado Mecânico": 12,
      "Monitor 4K": 5
    });
    setInventoryLog(["Estoque iniciado com sucesso."]);

    // L5
    setL5CodeOk(false);
    setL5PetName('Byte');
    setPetEnergy(100);
    setPetHappiness(100);
    setPetStatusLog('Seu pet virtual Byte está feliz e com energia total!');

    // L6
    setL6Target(75);
    setL6CodeOk(false);
    setL6DivisionCode('');
    setL6IsSearching(false);
    setLinearSteps([]);
    setBinarySteps([]);
    setLinearCount(0);
    setBinaryCount(0);

    // L7
    setL7CodeOk(false);
    setL7CheckCode('');
    setHangmanWord('ALGORITMO');
    setGuessedLetters([]);
    setWrongCount(0);
    setL7Status('playing');
  };

  // Compile L1 project code
  const handleL1Run = () => {
    const cleaned = formulaBlank.trim().replace(/\s+/g, '');
    // target formula: celsius * 1.8 + 32 or celsius * 9/5 + 32
    if (cleaned === 'celsius*1.8+32' || cleaned === 'celsius*(9/5)+32' || cleaned === 'celsius*9/5+32') {
      const result = (celsiusInput * 1.8) + 32;
      setL1Output(parseFloat(result.toFixed(1)));
      setL1Status('success');

      // Final reward trigger
      if (!isProjectCompleted) {
        const bonusMultiplier = activeCharacter?.powerBonusRatio || 1.0;
        const reward = Math.round(100 * level.id * bonusMultiplier);
        onProjectSuccess(level.id, reward);
      }
    } else {
      setL1Status('fail');
      setL1Output(null);
    }
  };

  // Compile L2 project code
  const handleL2Compile = () => {
    const cleaned = l2IfCheck.trim().replace(/\s+/g, '');
    if (cleaned === 'palpite==numero_secreto' || cleaned === 'numero_secreto==palpite') {
      setL2CodeOk(true);
    } else {
      alert('Sintaxe de condição inválida! Lembre-se: use dupla igualdade == para comparar se duas variáveis possuem o mesmo valor.');
    }
  };

  // Trigger L2 Guess Gameplay
  const handleL2GuessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const guessVal = parseInt(l2Guess);
    if (isNaN(guessVal) || guessVal < 1 || guessVal > 100) {
      alert('Por favor, chute um número válido entre 1 e 100!');
      return;
    }

    const nextAttempts = l2Attempts + 1;
    setL2Attempts(nextAttempts);

    if (guessVal === secretNumber) {
      setL2Output(`🎉 Incrível! Você acertou em ${nextAttempts} palpites! O número era ${secretNumber}.`);
      setL2Finished(true);

      if (!isProjectCompleted) {
        const bonusMultiplier = activeCharacter?.powerBonusRatio || 1.0;
        const reward = Math.round(100 * level.id * bonusMultiplier);
        onProjectSuccess(level.id, reward);
      }
    } else if (guessVal < secretNumber) {
      setL2Output(`📉 Muito baixo! Tente um número maior que ${guessVal}.`);
    } else {
      setL2Output(`📈 Muito alto! Tente um número menor que ${guessVal}.`);
    }

    setL2Guess('');
  };

  // Compile L3 project code
  const handleL3Compile = () => {
    const cleaned = l3ReturnVal.trim();
    if (cleaned.toLowerCase() === 'return preco * 0.90' || cleaned.toLowerCase() === 'return preco * 0.9') {
      setL3CodeOk(true);
      recalculateL3Price(cartTotal, 'PROG10');
    } else if (cleaned.toLowerCase() === 'return preco * 0.60' || cleaned.toLowerCase() === 'return preco * 0.6') {
      setL3CodeOk(true);
      recalculateL3Price(cartTotal, 'SOBERANO');
    } else {
      alert('Sintaxe de retorno incorreta. Use: "return preco * 0.90" (ou correspondente ao desconto de 10%).');
    }
  };

  const recalculateL3Price = (base: number, cupom: string) => {
    let final = base;
    if (cupom === 'PROG10') {
      final = base * 0.9;
    } else if (cupom === 'SOBERANO') {
      final = base * 0.6;
    }
    setFinalDiscountedPrice(final);

    if (!isProjectCompleted && (cupom === 'PROG10' || cupom === 'SOBERANO')) {
      const bonusMultiplier = activeCharacter?.powerBonusRatio || 1.0;
      const reward = Math.round(100 * level.id * bonusMultiplier);
      onProjectSuccess(level.id, reward);
    }
  };

  // Compile L4 Dicionário code
  const handleL4Compile = () => {
    // item inside dictionary decrement syntax: estoque[item] - qtde
    const cleaned = l4DictMethod.trim().replace(/\s+/g, '');
    if (cleaned === 'estoque[item]-qtde' || cleaned === 'estoque[item]-=qtde') {
      setL4CodeOk(true);
    } else {
      alert('Código inválido! Tente manipular a variável "estoque" usando chaves `[item]` para acessar o valor e subtrair `qtde`.');
    }
  };

  const handleL4Sell = (item: string, qty: number) => {
    if (inventory[item] >= qty) {
      const currentVal = inventory[item];
      const nextVal = currentVal - qty;
      setInventory({ ...inventory, [item]: nextVal });
      setInventoryLog(prev => [
        `🛒 Venda enviada: ${qty}x ${item} vendida com sucesso! (${currentVal} -> ${nextVal} em estoque)`,
        ...prev
      ]);

      if (!isProjectCompleted) {
        const bonusMultiplier = activeCharacter?.powerBonusRatio || 1.0;
        const reward = Math.round(100 * level.id * bonusMultiplier);
        onProjectSuccess(level.id, reward);
      }
    } else {
      setInventoryLog(prev => [
        `⚠️ Falha de estoque: Quantidade indisponível para vender ${qty}x ${item}`,
        ...prev
      ]);
    }
  };

  // Compile L5 constructor code
  const handleL5Compile = () => {
    const cleaned = l5PetName.trim();
    if (cleaned.length > 0) {
      setL5CodeOk(true);
      setPetEnergy(100);
      setPetHappiness(100);
    } else {
      alert('Digite um nome legal para seu Pet!');
    }
  };

  const handleL5Action = (action: 'feed' | 'play' | 'sleep') => {
    if (action === 'feed') {
      setPetEnergy(Math.min(100, petEnergy + 15));
      setPetHappiness(Math.min(100, petHappiness + 10));
      setPetStatusLog(`🍎 Você alimentou o ${l5PetName} com uma maçã saborosa! Energia +15, Felicidade +10.`);
    } else if (action === 'play') {
      if (petEnergy >= 20) {
        setPetEnergy(Math.max(0, petEnergy - 20));
        setPetHappiness(Math.min(100, petHappiness + 25));
        setPetStatusLog(`⚽ Você jogou bola com o ${l5PetName}! Felicidade +25, mas gastou -20 de energia.`);
      } else {
        setPetStatusLog(`😴 ${l5PetName} está cansado demais para brincar! Coloque-o para dormir antes.`);
      }
    } else if (action === 'sleep') {
      setPetEnergy(100);
      setPetHappiness(Math.max(20, petHappiness - 10));
      setPetStatusLog(`🛏️ ${l5PetName} dormiu profundamente no processador! Energia recarregada para 100.`);
    }

    if (!isProjectCompleted) {
      const bonusMultiplier = activeCharacter?.powerBonusRatio || 1.0;
      const reward = Math.round(100 * level.id * bonusMultiplier);
      onProjectSuccess(level.id, reward);
    }
  };

  // Compile L6 search index code
  const handleL6Compile = () => {
    const cleaned = l6DivisionCode.trim().replace(/\s+/g, '');
    // target formula representation: (inicio + fim) // 2 or Math.floor((inicio + fim) / 2)
    if (cleaned === '(inicio+fim)//2' || cleaned === 'Math.floor((inicio+fim)/2)' || cleaned === '(inicio+fim)/2') {
      setL6CodeOk(true);
    } else {
      alert('Fórmula divisora de busca binária incorreta! Lembre-se: some o índice inicial ao final (inicio + fim) e divida por 2.');
    }
  };

  const handleL6VisualizerRun = async () => {
    setL6IsSearching(true);
    const arr = Array.from({ length: 100 }, (_, i) => i + 1);

    // Linear Search Simulation
    const lSteps: number[] = [];
    for (let i = 0; i < arr.length; i++) {
      lSteps.push(arr[i]);
      if (arr[i] === l6Target) {
        break;
      }
    }
    setLinearSteps(lSteps);
    setLinearCount(lSteps.length);

    // Binary Search Simulation
    const bSteps: number[] = [];
    let start = 0;
    let end = arr.length - 1;
    while (start <= end) {
      let middle = Math.floor((start + end) / 2);
      bSteps.push(arr[middle]);
      if (arr[middle] === l6Target) {
        break;
      } else if (arr[middle] < l6Target) {
        start = middle + 1;
      } else {
        end = middle - 1;
      }
    }
    setBinarySteps(bSteps);
    setBinaryCount(bSteps.length);

    setL6IsSearching(false);

    if (!isProjectCompleted) {
      const bonusMultiplier = activeCharacter?.powerBonusRatio || 1.0;
      const reward = Math.round(100 * level.id * bonusMultiplier);
      onProjectSuccess(level.id, reward);
    }
  };

  // Compile L7 hangman code validation
  const handleL7Compile = () => {
    const cleaned = l7CheckCode.trim().replace(/\s+/g, '');
    if (cleaned === 'letraintarget' || cleaned === 'letrainpalavra' || cleaned === 'letrainpalavra_secreta') {
      setL7CodeOk(true);
    } else {
      alert('Expressão incorreta! Use: "letra in palavra_secreta" para verificar a existência de um elemento na string.');
    }
  };

  const handleL7GuessKey = (letter: string) => {
    if (guessedLetters.includes(letter) || l7Status !== 'playing') return;

    const nextGuessed = [...guessedLetters, letter];
    setGuessedLetters(nextGuessed);

    if (hangmanWord.includes(letter)) {
      // Check Win
      const won = hangmanWord.split('').every((l) => nextGuessed.includes(l));
      if (won) {
        setL7Status('won');
        if (!isProjectCompleted) {
          const bonusMultiplier = activeCharacter?.powerBonusRatio || 1.0;
          const reward = Math.round(100 * level.id * bonusMultiplier);
          onProjectSuccess(level.id, reward);
        }
      }
    } else {
      const nextWrong = wrongCount + 1;
      setWrongCount(nextWrong);
      if (nextWrong >= 6) {
        setL7Status('lost');
      }
    }
  };

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 text-slate-100 overflow-hidden shadow-xl" id={`project-container-${level.id}`}>
      {/* Banner / Header */}
      <div className="bg-gradient-to-r from-indigo-900 to-indigo-950 p-6 border-b border-indigo-950 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
            <Gamepad2 className="h-4 w-4 animate-bounce" /> MINI-PROJETO PRÁTICO DO NÍVEL {level.id}
          </span>
          <h3 className="text-xl font-black text-white tracking-tight">
            💻 {level.projectTitle} – {level.projectDescription.split(' usando ')[0]}
          </h3>
        </div>

        {isProjectCompleted ? (
          <span className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
            <CheckCircle2 className="h-4 w-4" /> Projeto Compilado!
          </span>
        ) : (
          <div className="bg-amber-500/20 border border-amber-500/40 rounded-xl px-3 py-1.5 flex items-center gap-2">
            <Coins className="text-amber-400 h-4.5 w-4.5" />
            <span className="font-bold text-amber-200 font-mono text-sm">+{100 * level.id} moedas</span>
          </div>
        )}
      </div>

      <div className="p-6">
        {/* LEVEL 1: CONVERSOR DE TEMPERATURA */}
        {level.id === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-slate-950/80 rounded-xl p-4 border border-slate-800/80">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Editor de Equações</h4>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                  Insira a expressão lógica ideal para converter temperatura de Graus Celsius para Fahrenheit.
                  A fórmula clássica é: <strong>(Celsius × 1.8) + 32</strong>.
                </p>

                <div className="font-mono text-xs text-indigo-300 bg-slate-950 rounded-lg p-3 border border-indigo-950">
                  <span>{"# Programa de Conversão Térmica"}</span>
                  <div className="mt-2 text-slate-500">{"celsius = "}{celsiusInput}</div>
                  <div className="mt-1 flex items-center gap-1 flex-wrap">
                    <span className="text-slate-500">{"fahrenheit = "}</span>
                    <input
                      type="text"
                      placeholder="digite a fórmula"
                      value={formulaBlank}
                      onChange={(e) => setFormulaBlank(e.target.value)}
                      className="bg-indigo-950/80 border border-indigo-700 text-amber-300 font-bold px-2 py-0.5 rounded outline-none w-52 placeholder-slate-600 focus:placeholder-transparent"
                    />
                  </div>
                  <div className="mt-2 text-slate-500">{"print(fahrenheit)"}</div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={handleL1Run}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2 px-4 rounded-lg flex items-center gap-1.5"
                  >
                    <Play className="h-3 w-3" /> Rodar Script
                  </button>
                  <button
                    onClick={resetAllProjects}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-2 px-3 rounded-lg"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/40 rounded-xl p-5 border border-slate-800/60 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Console de Simulação</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center bg-slate-950 p-3 rounded-lg border border-slate-850">
                    <span className="text-xs font-semibold text-slate-400">Entrada (Celsius):</span>
                    <div className="flex items-center gap-3 w-32">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={celsiusInput}
                        onChange={(e) => setCelsiusInput(parseInt(e.target.value))}
                        className="w-full accent-indigo-500"
                      />
                      <span className="text-xs font-bold font-mono w-10 text-right">{celsiusInput}°C</span>
                    </div>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-lg text-center" id="l1-result-display">
                    {l1Status === 'success' && l1Output !== null ? (
                      <div className="space-y-1">
                        <span className="text-emerald-400 font-bold text-2xl font-mono">{l1Output}°F</span>
                        <p className="text-[10px] text-emerald-500 font-bold">✓ Script compilado com sucesso! Fórmula 100% calibrada.</p>
                      </div>
                    ) : l1Status === 'fail' ? (
                      <p className="text-xs text-rose-400 font-semibold">❌ Erro de compilação! Sintaxe inválida. Revise os operadores e variáveis.</p>
                    ) : (
                      <p className="text-xs text-slate-500">Aguardando a execução do script...</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Visual mini thermostat visualization */}
              <div className="mt-4 pt-4 border-t border-slate-800/80">
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>0°C / Gelo</span>
                  <span>50°C / Morno</span>
                  <span>100°C / Fervente</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 via-amber-500 to-rose-500 transition-all duration-300"
                    style={{ width: `${celsiusInput}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LEVEL 2: JOGO DE ADIVINHAÇÃO */}
        {level.id === 2 && (
          <div className="space-y-6">
            {!l2CodeOk ? (
              <div className="bg-slate-950/80 rounded-xl p-5 border border-slate-800">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Completar Logística de Decisão</h4>
                <p className="text-xs text-slate-400 mb-4">
                  Monte a primeira linha condicional para testar se o palpite do jogador é idêntico ao segredo. Lembre-se, use <strong>==</strong> para equivalência.
                </p>

                <div className="font-mono text-xs text-indigo-300 bg-slate-950 p-4 rounded-lg mb-4">
                  <span>def testar_palpite(palpite, numero_secreto):</span>
                  <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                    <span className="text-indigo-400">{"  if "}</span>
                    <input
                      type="text"
                      placeholder="ex: palpite == numero_secreto"
                      value={l2IfCheck}
                      onChange={(e) => setL2IfCheck(e.target.value)}
                      className="bg-indigo-950/80 border border-indigo-700 text-amber-300 font-bold px-2 py-0.5 rounded outline-none w-64 placeholder-slate-700"
                    />
                    <span className="text-indigo-400">:</span>
                  </div>
                  <span className="text-slate-500">{"    return 'Acertou!'"}</span>
                  <div className="text-slate-500">{"  elif palpite < numero_secreto:"}</div>
                  <div className="text-slate-500">{"    return 'Muito baixo!'"}</div>
                  <div className="text-slate-500">{"  else:"}</div>
                  <div className="text-slate-500">{"    return 'Muito alto!'"}</div>
                </div>

                <button
                  onClick={handleL2Compile}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2 px-5 rounded-lg"
                >
                  Compilar Condições
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in" id="l2-live-gameboard">
                <div className="bg-indigo-950/30 rounded-xl p-5 border border-indigo-900/40 space-y-4">
                  <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Interface De Jogo Liberada!</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                    Seu algoritmo de comparação foi ativado e está operando no servidor da CPU. Comece a adivinhar o segredo de 1 a 100!
                  </p>

                  <form onSubmit={handleL2GuessSubmit} className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Chute 1-100"
                      value={l2Guess}
                      disabled={l2Finished}
                      onChange={(e) => setL2Guess(e.target.value)}
                      className="bg-slate-950 border border-indigo-950 rounded-lg p-2.5 font-bold text-center text-white outline-none w-full placeholder-slate-500 focus:ring-1 focus:ring-indigo-500"
                    />
                    <button
                      type="submit"
                      disabled={l2Finished}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 rounded-lg shrink-0"
                    >
                      Palpitar
                    </button>
                  </form>

                  <div className="flex gap-2 justify-between text-xs text-slate-400 font-mono">
                    <span>Tentativas: <strong className="text-white">{l2Attempts}</strong></span>
                    {l2Finished && (
                      <button
                        onClick={resetAllProjects}
                        className="text-amber-400 flex items-center gap-1 hover:underline"
                      >
                        <RotateCcw className="h-3.5 w-3.5" /> Jogar Novamente
                      </button>
                    )}
                  </div>
                </div>

                <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Saída de Terminal</h4>
                    <p className="text-xs font-mono text-indigo-300 leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-900">
                      {l2Output}
                    </p>
                  </div>
                  {l2Finished && (
                    <div className="mt-4 p-3 bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-center">
                      <span className="text-xs text-emerald-300 font-bold block">✓ Parabéns! Código validado e jogo vencido.</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* LEVEL 3: DESCONTO LIVE */}
        {level.id === 3 && (
          <div className="space-y-6">
            {!l3CodeOk ? (
              <div className="bg-slate-950/80 rounded-xl p-5 border border-slate-800">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Escrever Retorno da Função</h4>
                <p className="text-xs text-slate-400 mb-4">
                  Complete o valor de devolução para aplicar 10% de desconto no preço. O valor deve diminuir o multiplicador correspondente em inglês: <strong>return preco * 0.90</strong>.
                </p>

                <div className="font-mono text-xs text-indigo-300 bg-slate-950 p-4 rounded-lg mb-4">
                  <span>{"def aplicar_desconto(preco, cupom):"}</span>
                  <div className="text-slate-500">{"  if cupom == 'PROG10':"}</div>
                  <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                    <span className="text-slate-600">{"    "}</span>
                    <input
                      type="text"
                      placeholder="return preco * 0.90"
                      value={l3ReturnVal}
                      onChange={(e) => setL3ReturnVal(e.target.value)}
                      className="bg-indigo-950/80 border border-indigo-700 text-amber-300 font-bold px-2 py-0.5 rounded outline-none w-72 placeholder-slate-700"
                    />
                  </div>
                  <div className="text-slate-500">{"  elif cupom == 'SOBERANO':"}</div>
                  <div className="text-slate-500">{"    return preco * 0.60"}</div>
                  <div className="text-slate-500">{"  return preco"}</div>
                </div>

                <button
                  onClick={handleL3Compile}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2 px-5 rounded-lg"
                >
                  Compilar Função
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                <div className="bg-indigo-950/30 rounded-xl p-5 border border-indigo-900/40 space-y-4">
                  <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Vendas e Carrinho</h4>
                  <p className="text-xs text-slate-300">
                    Defina o custo do carrinho e clique para simular a aplicação dos cupons de desconto rodando sua função:
                  </p>

                  <div className="space-y-3">
                    <div className="bg-slate-950 p-3 rounded-lg flex justify-between items-center border border-slate-905">
                      <span className="text-xs text-slate-400 font-semibold">Valor Inicial:</span>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-slate-500 font-mono">R$</span>
                        <input
                          type="number"
                          value={cartTotal}
                          onChange={(e) => {
                            const val = parseInt(e.target.value) || 0;
                            setCartTotal(val);
                            recalculateL3Price(val, selectedCupom);
                          }}
                          className="bg-slate-900 border border-slate-800 text-white font-mono text-xs font-bold p-1 rounded w-20 text-center outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedCupom('PROG10');
                          recalculateL3Price(cartTotal, 'PROG10');
                        }}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg border transition ${
                          selectedCupom === 'PROG10'
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750'
                        }`}
                      >
                        Cupom PROG10 (10%)
                      </button>

                      <button
                        onClick={() => {
                          setSelectedCupom('SOBERANO');
                          recalculateL3Price(cartTotal, 'SOBERANO');
                        }}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg border transition ${
                          selectedCupom === 'SOBERANO'
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750'
                        }`}
                      >
                        Cupom SOBERANO (40%)
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Simulador de Recibo</h4>
                    <div className="bg-slate-950 border border-slate-900 p-4 rounded-lg font-mono text-xs space-y-2">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Subtotal:</span>
                        <span className="text-slate-300">R$ {cartTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between border-b border-dashed border-slate-800 pb-2">
                        <span className="text-slate-500">Cupom Aplicado:</span>
                        <span className="text-amber-400">{selectedCupom || "Nenhum"}</span>
                      </div>
                      <div className="flex justify-between pt-1">
                        <span className="text-slate-300 font-bold">Total recalculado:</span>
                        <span className="text-emerald-400 font-black text-sm">R$ {finalDiscountedPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center mt-4">
                    <span className="text-[10px] text-emerald-300 font-bold">✓ Código operacional de modularização validado no console.</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* LEVEL 4: ESTOQUE TRACKER */}
        {level.id === 4 && (
          <div className="space-y-6">
            {!l4CodeOk ? (
              <div className="bg-slate-950/80 rounded-xl p-5 border border-slate-800">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Construindo Operação em Chave-Valor</h4>
                <p className="text-xs text-slate-400 mb-4">
                  Complete o decremento do dicionário. Para debitar a quantidade vendida de uma chave no dicionário use: <strong>estoque[item] - qtde</strong>.
                </p>

                <div className="font-mono text-xs text-indigo-300 bg-slate-950 p-4 rounded-lg mb-4">
                  <span>def processar_venda(estoque, item, qtde):</span>
                  <div className="text-slate-500">{"  if item in estoque:"}</div>
                  <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                    <span className="text-slate-600">{"    estoque[item] = "}</span>
                    <input
                      type="text"
                      placeholder="estoque[item] - qtde"
                      value={l4DictMethod}
                      onChange={(e) => setL4DictMethod(e.target.value)}
                      className="bg-indigo-950/80 border border-indigo-700 text-amber-300 font-bold px-2 py-0.5 rounded outline-none w-60 placeholder-slate-700"
                    />
                  </div>
                  <div className="text-slate-500">{"    return True"}</div>
                  <div className="text-slate-505">{"  return False"}</div>
                </div>

                <button
                  onClick={handleL4Compile}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2 px-5 rounded-lg"
                >
                  Gravar Operador de Dicionário
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in" id="l4-live-board">
                <div className="bg-indigo-950/30 rounded-xl p-5 border border-indigo-900/40 space-y-4">
                  <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Gerenciamento Ativo de Estoque (Dicionário)</h4>
                  <p className="text-xs text-slate-350">
                    Seu dicionário está online. Dobre as operações do estoque disparando as ações de controle de vendas:
                  </p>

                  <div className="grid grid-cols-1 gap-2.5">
                    {Object.entries(inventory).map(([key, value]) => {
                      const val = value as number;
                      return (
                        <div key={key} className="bg-slate-950 p-3 rounded-lg flex items-center justify-between border border-slate-900 text-xs text-slate-200">
                          <div>
                            <span className="font-semibold">{key}</span>
                            <span className="text-[10px] text-indigo-400 block font-mono">Chave de Catálogo</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-mono bg-slate-900 px-2 py-1 rounded border border-slate-800 font-bold">Qtd: {val}</span>
                            <button
                              disabled={val <= 0}
                              onClick={() => handleL4Sell(key, 1)}
                              className={`px-3 py-1 text-[10px] font-bold rounded-lg text-white ${
                                val > 0 ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                              }`}
                            >
                              Vender 1x
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Log do Dicionário (Estoque)</h4>
                    <div className="bg-slate-950 border border-slate-900 rounded-lg p-3.5 h-48 overflow-y-auto font-mono text-[10px] text-emerald-400 space-y-1.5 scrollbar-thin">
                      {inventoryLog.map((log, i) => (
                        <div key={i}>{log}</div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={resetAllProjects}
                    className="mt-4 text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 self-end"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Zerar Estoques
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* LEVEL 5: MASCARA / CLASSE PET VIRTUAL (POO) */}
        {level.id === 5 && (
          <div className="space-y-6">
            {!l5CodeOk ? (
              <div className="bg-slate-950/80 rounded-xl p-5 border border-slate-800">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">🍪</span>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Criação da Classe e Objeto</h4>
                </div>
                <p className="text-xs text-slate-400 mb-4">
                  Dê vida à sua instância de programação! Declare o nome do seu mascote POO que será criado em tempo de execução:
                </p>

                <div className="font-mono text-xs text-indigo-300 bg-slate-950 p-4 rounded-lg mb-4">
                  <span>{"class MascoteDigital:"}</span>
                  <div className="text-slate-500">{"  def __init__(self, nome):"}</div>
                  <div className="text-slate-500">{"    self.nome = nome"}</div>
                  <div className="text-slate-500">{"    self.energia = 100"}</div>
                  <div className="text-slate-500">{"    self.felicidade = 105"}</div>
                  <br />
                  <span>{"# Instanciando Objeto da Classe MascoteDigital:"}</span>
                  <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                    <span className="text-slate-400">{"meu_pet = MascoteDigital(nome=\""}</span>
                    <input
                      type="text"
                      placeholder="Nome do seu Pet"
                      value={l5PetName}
                      onChange={(e) => setL5PetName(e.target.value)}
                      className="bg-indigo-950/80 border border-indigo-700 text-amber-300 font-bold px-2 py-0.5 rounded outline-none w-48 placeholder-slate-700 text-center"
                    />
                    <span className="text-slate-400 font-mono">{"\")"}</span>
                  </div>
                </div>

                <button
                  onClick={handleL5Compile}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2 px-5 rounded-lg"
                >
                  Fabricar Objeto Característico
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in" id="l5-live-board">
                <div className="bg-indigo-950/30 rounded-xl p-6 border border-indigo-900/40 text-center space-y-4">
                  <div className="text-6xl animate-bounce my-2">👾</div>
                  <div>
                    <h4 className="font-black text-white text-lg">{l5PetName}</h4>
                    <span className="text-[10px] text-indigo-400 font-black uppercase tracking-widest font-mono">Objeto de Mascote Digital Ativo</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <button
                      onClick={() => handleL5Action('feed')}
                      className="bg-slate-900 border border-slate-800 text-xs py-2.5 rounded-lg font-bold hover:bg-slate-850"
                    >
                      🍎 Alimentar
                    </button>
                    <button
                      onClick={() => handleL5Action('play')}
                      className="bg-slate-900 border border-slate-800 text-xs py-2.5 rounded-lg font-bold hover:bg-slate-850"
                    >
                      ⚽ Brincar
                    </button>
                    <button
                      onClick={() => handleL5Action('sleep')}
                      className="bg-slate-900 border border-slate-800 text-xs py-2.5 rounded-lg font-bold hover:bg-slate-850"
                    >
                      🛏️ Dormir
                    </button>
                  </div>
                </div>

                <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status do Objeto en Tempo Real</h4>

                    <div className="space-y-3 font-mono text-xs text-slate-300">
                      <div>
                        <div className="flex justify-between mb-1 text-[11px]">
                          <span>energia (Atributo)</span>
                          <span className={petEnergy < 30 ? 'text-rose-400 font-bold' : 'text-indigo-400 font-bold'}>{petEnergy}/100</span>
                        </div>
                        <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                          <div className="bg-indigo-500 h-full transition-all duration-300" style={{ width: `${petEnergy}%` }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between mb-1 text-[11px]">
                          <span>felicidade (Atributo)</span>
                          <span className="text-amber-400 font-bold">{petHappiness}/100</span>
                        </div>
                        <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                          <div className="bg-amber-500 h-full transition-all duration-300" style={{ width: `${petHappiness}%` }} />
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-950/80 rounded-lg p-3.5 border border-slate-850">
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">Retorno do Método Estilo Log:</span>
                      <p className="text-xs font-mono text-indigo-300 mt-1">{petStatusLog}</p>
                    </div>
                  </div>

                  <button
                    onClick={resetAllProjects}
                    className="text-xs text-slate-500 hover:text-slate-300 self-end mt-4 font-semibold"
                  >
                    Mudar Nome do Pet
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* LEVEL 6: COMPARADOR DE ALGORITMOS */}
        {level.id === 6 && (
          <div className="space-y-6">
            {!l6CodeOk ? (
              <div className="bg-slate-950/80 rounded-xl p-5 border border-slate-800">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Completar Ponto Central da Busca Binária</h4>
                <p className="text-xs text-slate-400 mb-4">
                  Qual a equação matemática em Python que calcula o índice central de uma divisão inteira? Escreva a fórmula: <strong>(inicio + fim) // 2</strong>.
                </p>

                <div className="font-mono text-xs text-indigo-300 bg-slate-950 p-4 rounded-lg mb-4">
                  <span>{"def busca_binaria(lista, alvo):"}</span>
                  <div className="text-slate-500">{"  inicio = 0"}</div>
                  <div className="text-slate-500">{"  fim = len(lista) - 1"}</div>
                  <div className="text-slate-505">{"  while inicio <= fim:"}</div>
                  <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                    <span className="text-slate-600">{"    meio = "}</span>
                    <input
                      type="text"
                      placeholder="(inicio + fim) // 2"
                      value={l6DivisionCode}
                      onChange={(e) => setL6DivisionCode(e.target.value)}
                      className="bg-indigo-950/80 border border-indigo-700 text-amber-300 font-bold px-2 py-0.5 rounded outline-none w-56 placeholder-slate-700"
                    />
                  </div>
                  <div className="text-slate-500">{"    if lista[meio] == alvo: return meio"}</div>
                </div>

                <button
                  onClick={handleL6Compile}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2 px-5 rounded-lg"
                >
                  Compilar Mecanismo de Divisão
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in" id="l6-live-board">
                <div className="bg-indigo-950/30 rounded-xl p-5 border border-indigo-900/40 space-y-4">
                  <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Busca Linear Vs Busca Binária (Visualizer)</h4>
                  <p className="text-xs text-slate-350">
                    Defina um valor alvo de 1 a 100 para observar como cada buscador processa e se move no mapa da memória:
                  </p>

                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={l6Target}
                      onChange={(e) => setL6Target(Math.min(100, Math.max(1, parseInt(e.target.value) || 1)))}
                      className="bg-slate-950 border border-slate-800 rounded-lg p-2 font-mono text-center font-bold text-white w-full outline-none"
                    />
                    <button
                      onClick={handleL6VisualizerRun}
                      disabled={l6IsSearching}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 rounded-lg shrink-0 flex items-center gap-1"
                    >
                      Comparar Buscas
                    </button>
                  </div>

                  <div className="space-y-2 text-xs font-mono text-slate-300">
                    <div className="bg-slate-950 p-2.5 rounded border border-slate-900">
                      <span className="text-slate-400">🔍 Busca Linear (Força Bruta):</span>
                      <p className="text-indigo-400 font-bold mt-1">Sua busca realizou {linearCount} passos.</p>
                    </div>

                    <div className="bg-slate-950 p-2.5 rounded border border-slate-900">
                      <span className="text-emerald-400">⚡ Busca Binária (Otimizado):</span>
                      <p className="text-emerald-400 font-bold mt-1">Sua busca realizou {binaryCount} passos com complexidade O(log N)!</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Representação Visual de Computação</h4>
                    <p className="text-[10px] text-slate-500 mb-2 leading-relaxed">Cada quadrado de cor representa um fragmento de memória testado e comparado pelo algoritmo até achar o destino.</p>

                    <div className="space-y-4">
                      <div>
                        <span className="text-[10px] uppercase text-slate-400 block font-bold font-mono">Varredura Linear</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {linearSteps.map((step, i) => (
                            <span key={i} className="w-5 h-5 bg-indigo-900 border border-indigo-700/50 text-[9px] flex items-center justify-center font-bold text-white rounded">
                              {step}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] uppercase text-emerald-400 block font-bold font-mono">Particionamento Binário</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {binarySteps.map((step, i) => (
                            <span key={i} className="w-5 h-5 bg-emerald-500 border border-emerald-400 text-[9px] flex items-center justify-center font-bold text-slate-950 rounded">
                              {step}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {linearCount > 0 && (
                    <div className="mt-4 p-3 bg-indigo-950/50 border border-indigo-850 rounded-xl text-center">
                      <p className="text-[10px] text-indigo-300 font-medium leading-relaxed">
                        ⚠️ Notou a enorme diferença? A busca binária cortou o tempo de teste drásticamente porque descarta 50% dos dados desnecessários a cada rodada!
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* LEVEL 7: JOGO DA FORCA */}
        {level.id === 7 && (
          <div className="space-y-6">
            {!l7CodeOk ? (
              <div className="bg-slate-950/80 rounded-xl p-5 border border-slate-800">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Escrever Operador de Pertencimento</h4>
                <p className="text-xs text-slate-400 mb-4">
                  Preencha a checagem que valida se determinado palpite de um caractere ou string pertence à palavra secreta em Python: <strong>letra in palavra_secreta</strong>.
                </p>

                <div className="font-mono text-xs text-indigo-300 bg-slate-950 p-4 rounded-lg mb-4">
                  <span>def processar_palpite_forca(letra, palavra_secreta):</span>
                  <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                    <span className="text-indigo-400">{"  if "}</span>
                    <input
                      type="text"
                      placeholder="letra in palavra_secreta"
                      value={l7CheckCode}
                      onChange={(e) => setL7CheckCode(e.target.value)}
                      className="bg-indigo-950/80 border border-indigo-700 text-amber-300 font-bold px-2 py-0.5 rounded outline-none w-64 placeholder-slate-700 font-mono"
                    />
                    <span className="text-indigo-400">:</span>
                  </div>
                  <span className="text-slate-500">{"    return 'Acertou letra!'"}</span>
                  <div className="text-slate-500">{"  else:"}</div>
                  <div className="text-slate-505">{"    return 'Errou letra!'"}</div>
                </div>

                <button
                  onClick={handleL7Compile}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2 px-5 rounded-lg"
                >
                  Compilar Estrutura do Jogo da Forca
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in" id="l7-live-board">
                <div className="bg-indigo-950/30 rounded-xl p-5 border border-indigo-900/40 text-center space-y-4 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-4">Jogo da Forca - Adivinhe a palavra de programação:</h4>

                    <div className="flex justify-center gap-2 mb-6" id="hangman-letters-display">
                      {hangmanWord.split('').map((letter, index) => {
                        const isRevealed = guessedLetters.includes(letter);
                        return (
                          <span
                            key={index}
                            className="w-10 h-12 bg-slate-950 border-b-4 border-indigo-500 text-xl font-black flex items-center justify-center text-white"
                          >
                            {isRevealed ? letter : '_'}
                          </span>
                        );
                      })}
                    </div>

                    <div className="p-3 bg-slate-950 rounded-lg flex justify-between text-xs text-slate-400 font-mono">
                      <span>Erros cometidos: <strong className="text-rose-400">{wrongCount} / 6</strong></span>
                      <span>Sua Palavra: <strong className="text-indigo-400 font-bold">Programming Concept</strong></span>
                    </div>
                  </div>

                  {/* Onscreen Alphabet Keyboard */}
                  {l7Status === 'playing' ? (
                    <div className="grid grid-cols-7 gap-1" id="keyboard-grid">
                      {alphabet.map((letter) => {
                        const isGuessed = guessedLetters.includes(letter);
                        return (
                          <button
                            key={letter}
                            disabled={isGuessed}
                            onClick={() => handleL7GuessKey(letter)}
                            className={`p-2 text-xs font-bold rounded transition-all ${
                              isGuessed
                                ? 'bg-slate-900 text-slate-700 cursor-not-allowed shadow-inner'
                                : 'bg-slate-800 text-white hover:bg-indigo-600 active:scale-95'
                            }`}
                          >
                            {letter}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl text-center">
                      {l7Status === 'won' ? (
                        <div className="space-y-2">
                          <p className="text-emerald-400 font-bold text-base">🎉 Você venceu e salvou o programador!</p>
                          <p className="text-xs text-slate-400">Total de erros cometidos: {wrongCount}</p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-rose-400 font-bold text-base">☠️ Game Over! O programador quebrou de vez.</p>
                          <p className="text-xs text-slate-400">A palavra secreta correta era: <strong className="text-white text-sm">{hangmanWord}</strong></p>
                        </div>
                      )}

                      <button
                        onClick={resetAllProjects}
                        className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 px-5 rounded-lg flex items-center gap-1 mx-auto"
                      >
                        <RotateCcw className="h-3.5 w-3.5" /> Jogar Novamente
                      </button>
                    </div>
                  )}
                </div>

                <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 flex flex-col justify-between">
                  <div className="text-center">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider text-left mb-3">Desenho da Forca</h4>

                    {/* Cute terminal ASCII graphics representation */}
                    <div className="bg-slate-950 rounded-lg border border-slate-900 p-4 font-mono text-slate-400 text-xs">
                      <pre className="text-left leading-tight">
                        {`  +---+
  |   |      ${wrongCount >= 1 ? '🧙‍♂️ (Membro na corda!)' : ''}
  ${wrongCount >= 1 ? 'O' : ' '}   |      ${wrongCount >= 2 ? 'Corpo compilado' : ''}
 ${wrongCount >= 3 ? '/' : ' '}${wrongCount >= 2 ? '|' : ' '}${wrongCount >= 4 ? '\\' : ' '}  |      ${wrongCount >= 5 ? 'Tentativas críticas!' : ''}
 ${wrongCount >= 5 ? '/' : ' '} ${wrongCount >= 6 ? '\\' : ' '}  |
      |
=========`}
                      </pre>
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 font-medium italic mt-4 text-center">
                    "O compilador traduz as letras em instruções reais. Se você erra a sintaxe demais, o programa morre em tempo de execução!"
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
