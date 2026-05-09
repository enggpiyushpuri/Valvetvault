export default function VelvetVault() { const React = window.React; const { useState, useEffect } = React;

const DOORS = [ { id: 1, name: 'Ivory Door', aura: 'Safe rewards', risk: 'Low', }, { id: 2, name: 'Brass Door', aura: 'Combo engine', risk: 'Medium', }, { id: 3, name: 'Black Vein Door', aura: 'Forbidden power', risk: 'Extreme', }, ];

const relicPool = [ 'Glass Fang', 'Velvet Dice', 'Ash Crown', 'Gold Insect', 'Static Idol', 'Blood Compass', 'Mirror Coin', 'Hollow Bell', ];

const [hearts, setHearts] = useState(3); const [pulse, setPulse] = useState(1); const [corruption, setCorruption] = useState(0); const [heat, setHeat] = useState(0); const [vaultValue, setVaultValue] = useState(0); const [turn, setTurn] = useState(1); const [log, setLog] = useState([ 'The Vault wakes. Choose a door.', ]); const [relics, setRelics] = useState([]); const [combo, setCombo] = useState(0); const [gameOver, setGameOver] = useState(false); const [rareGlow, setRareGlow] = useState(false);

useEffect(() => { if (corruption >= 13 || hearts <= 0) { setGameOver(true);

setLog((prev) => [
    'THE VAULT CONSUMES YOU.',
    `Final Vault Value: ${vaultValue}`,
    ...prev,
  ]);
}

}, [corruption, hearts, vaultValue]);

function randomItem(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function openDoor(door) { if (gameOver) return;

let scoreGain = 0;
let corruptionGain = 0;
let heartLoss = 0;
let pulseGain = 0;
let message = '';

const roll = Math.random();
const jackpot = Math.random() < 0.08 + heat * 0.01;
const nearMiss = Math.random() < 0.18;

if (door.id === 1) {
  scoreGain = Math.floor(Math.random() * 12) + 8;
  pulseGain = 1;

  if (roll < 0.12) {
    const relic = randomItem(relicPool);

    setRelics((prev) => [...prev, relic]);

    message = `You safely recover the relic: ${relic}`;
  } else {
    message = 'The calm room rewards cautious greed.';
  }
}

if (door.id === 2) {
  const nextCombo = combo + 1;

  scoreGain = Math.floor(Math.random() * 24) + 12;
  pulseGain = 2;
  corruptionGain = 1;

  setCombo(nextCombo);

  if (nextCombo >= 2) {
    scoreGain += nextCombo * 10;
    message = `COMBO x${nextCombo}! The Vault surges.`;
  } else {
    message = 'Metallic gears spit glowing currency.';
  }
}

if (door.id === 3) {
  scoreGain = Math.floor(Math.random() * 45) + 25;
  corruptionGain = Math.floor(Math.random() * 3) + 2;
  pulseGain = 3;

  setHeat((prev) => prev + 1);

  if (Math.random() < 0.4) {
    heartLoss = 1;
  }

  message = 'Something ancient notices you.';
}

if (jackpot) {
  const jackpotGain =
    Math.floor(Math.random() * 120) + 60;

  scoreGain += jackpotGain;

  setRareGlow(true);

  setTimeout(() => setRareGlow(false), 1200);

  message = `✦ RARE EVENT — VELVET CASCADE! +${jackpotGain} Vault Value`;
}

if (nearMiss && !jackpot) {
  message +=
    ' Near miss detected... future luck increased.';

  setHeat((prev) => prev + 1);
}

const totalGain = scoreGain * pulse;

setVaultValue((prev) => prev + totalGain);
setPulse((prev) => prev + pulseGain);
setCorruption((prev) => prev + corruptionGain);
setHearts((prev) => prev - heartLoss);
setTurn((prev) => prev + 1);

setLog((prev) => [
  `${door.name}: ${message} (+${totalGain} Value)`,
  ...prev,
]);

}

function bankValue() { if (gameOver) return;

const secured = Math.floor(
  vaultValue * 0.25 + pulse * 10
);

setVaultValue((prev) => prev + secured);
setPulse(1);
setHeat(0);

setLog((prev) => [
  `You BANKED the run pressure. Stability bonus +${secured}`,
  ...prev,
]);

}

function restart() { setHearts(3); setPulse(1); setCorruption(0); setHeat(0); setVaultValue(0); setTurn(1); setRelics([]); setCombo(0); setGameOver(false); setRareGlow(false);

setLog(['A new Vault awakens.']);

}

return ( <div className={min-h-screen bg-black text-white p-6 transition-all duration-300 ${ rareGlow ? 'scale-[1.01]' : '' }} > <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-6">

<div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-5xl font-black text-red-400 tracking-tight">
            VELVET VAULT
          </h1>

          <p className="text-zinc-400 mt-2">
            Every door gives power. Every power corrupts the next choice.
          </p>
        </div>

        <div className="text-right">
          <div className="text-zinc-500 text-sm">
            TURN
          </div>

          <div className="text-4xl font-bold">
            {turn}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <Stat label="Hearts" value={'♥'.repeat(hearts)} />
        <Stat label="Pulse" value={`x${pulse}`} />
        <Stat label="Corruption" value={`${corruption}/13`} />
        <Stat label="Heat" value={heat} />
        <Stat label="Vault Value" value={vaultValue} />
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {DOORS.map((door) => (
          <button
            key={door.id}
            onClick={() => openDoor(door)}
            disabled={gameOver}
            className="group bg-gradient-to-b from-zinc-800 to-zinc-950 border border-zinc-700 hover:border-red-500 rounded-3xl p-5 text-left transition-all hover:scale-[1.03] disabled:opacity-40"
          >
            <div className="text-2xl font-bold mb-2 group-hover:text-red-400 transition-colors">
              {door.id}. {door.name}
            </div>

            <div className="text-zinc-400 text-sm mb-2">
              {door.aura}
            </div>

            <div
              className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                door.risk === 'Low'
                  ? 'bg-emerald-900 text-emerald-300'
                  : door.risk === 'Medium'
                  ? 'bg-yellow-900 text-yellow-300'
                  : 'bg-red-900 text-red-300'
              }`}
            >
              {door.risk} Risk
            </div>
          </button>
        ))}
      </div>

      <div className="flex gap-4 mb-8">
        <button
          onClick={bankValue}
          disabled={gameOver}
          className="bg-blue-700 hover:bg-blue-600 transition px-5 py-3 rounded-2xl font-bold"
        >
          BANK VALUE
        </button>

        <button
          onClick={restart}
          className="bg-zinc-700 hover:bg-zinc-600 transition px-5 py-3 rounded-2xl font-bold"
        >
          RESET RUN
        </button>
      </div>

      {gameOver && (
        <div className="bg-red-950 border border-red-700 rounded-3xl p-6 mb-6 animate-pulse">
          <div className="text-4xl font-black text-red-400 mb-2">
            RUN OVER
          </div>

          <div className="text-zinc-300">
            The Vault remembers your greed.
          </div>
        </div>
      )}

      <div className="bg-black/40 border border-zinc-800 rounded-3xl p-5 h-[280px] overflow-auto">
        <div className="text-zinc-400 text-sm mb-3">
          VAULT FEED
        </div>

        <div className="space-y-2">
          {log.map((entry, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl ${
                i === 0
                  ? 'bg-zinc-800 text-white'
                  : 'bg-zinc-900 text-zinc-400'
              }`}
            >
              {entry}
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl">
      <div className="text-2xl font-bold mb-4 text-red-400">
        RELICS
      </div>

      {relics.length === 0 ? (
        <div className="text-zinc-500">
          No relics discovered yet.
        </div>
      ) : (
        <div className="space-y-3">
          {relics.map((relic, i) => (
            <div
              key={i}
              className="bg-gradient-to-r from-red-950 to-zinc-950 border border-red-800 rounded-2xl p-4"
            >
              ✦ {relic}
            </div>
          ))}
        </div>
      )}

      <div className="mt-8">
        <div className="text-xl font-bold mb-3">
          HIDDEN SYSTEMS
        </div>

        <div className="space-y-3 text-sm text-zinc-400">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4">
            Consecutive risky choices increase Heat.
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4">
            Near-misses secretly improve rare-event odds.
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4">
            Corruption mutates future rewards.
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

); }

function Stat({ label, value }) { return ( <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4"> <div className="text-zinc-500 text-sm mb-1"> {label} </div>

<div className="text-2xl font-bold">
    {value}
  </div>
</div>

); }
