import React from 'react';
import { BellRing, CheckCircle2, Sparkles, X } from 'lucide-react';
import { CityEventChoice, CityEventPrompt, WorldEra } from '../types/archiverse';

export function pickCityEvent(era: WorldEra, epoch: number): CityEventPrompt {
  const isOld = era === 'prime_classical' || era === 'solar_frontier';
  const oldEvents: CityEventPrompt[] = [
    {
      id: `evt_harvest_${epoch}`,
      title: 'Royal Harvest & Dairy Fair',
      category: 'economy',
      description:
        'Neighboring caravans and village herds arrived early! How should the kingdom allocate this season’s Milk & Crop surplus?',
      choices: [
        {
          id: 'sponsor_fair',
          label: 'Host Kingdom Food Street Fair',
          effectText: '-120 cr · +14 Milk · +16 Crops · +110 XP',
          creditsDelta: -120,
          milkDelta: 14,
          cropsDelta: 16,
          happinessDelta: 6,
          xpReward: 110,
        },
        {
          id: 'export_caravan',
          label: 'Sell Surplus to Silk Caravan',
          effectText: '+280 cr · +65 XP',
          creditsDelta: 280,
          xpReward: 65,
        },
      ],
    },
    {
      id: `evt_safari_${epoch}`,
      title: 'Wildlife Sanctuary Migration',
      category: 'culture',
      description:
        'Rare elephants, zebras, and deer are passing near the meadow perimeter. Rangers await your royal decree.',
      choices: [
        {
          id: 'protect_reserve',
          label: 'Expand Protected Green Reserve',
          effectText: '-90 cr · +8 Eco · +130 XP',
          creditsDelta: -90,
          ecoDelta: 8,
          happinessDelta: 5,
          xpReward: 130,
        },
        {
          id: 'guided_tours',
          label: 'Open Guided Safari Caravan',
          effectText: '+220 cr · +70 XP',
          creditsDelta: 220,
          xpReward: 70,
        },
      ],
    },
  ];

  const newEvents: CityEventPrompt[] = [
    {
      id: `evt_grid_${epoch}`,
      title: 'Maglev & Clean Grid Breakthrough',
      category: 'tech',
      description:
        'Aerospace engineers discovered an ultra-efficient induction coil for sky lanes and hydro-farms.',
      choices: [
        {
          id: 'upgrade_grid',
          label: 'Deploy Smart Grid Upgrade',
          effectText: '-140 cr · +30 Materials · +120 XP',
          creditsDelta: -140,
          materialsDelta: 30,
          ecoDelta: 6,
          xpReward: 120,
        },
        {
          id: 'license_tech',
          label: 'License Patent to Trade Partners',
          effectText: '+310 cr · +70 XP',
          creditsDelta: 310,
          xpReward: 70,
        },
      ],
    },
    {
      id: `evt_expo_${epoch}`,
      title: 'Global Sky-City Innovation Expo',
      category: 'culture',
      description:
        'Tourists and off-world traders want to showcase holographic malls and vertical food streets in your metropolis.',
      choices: [
        {
          id: 'host_expo',
          label: 'Co-Fund Sky-City Pavilion',
          effectText: '-110 cr · +10 Milk · +10 Crops · +135 XP',
          creditsDelta: -110,
          milkDelta: 10,
          cropsDelta: 10,
          happinessDelta: 7,
          xpReward: 135,
        },
        {
          id: 'levy_tolls',
          label: 'Collect Airspace Docking Fees',
          effectText: '+240 cr · +65 XP',
          creditsDelta: 240,
          xpReward: 65,
        },
      ],
    },
  ];

  const pool = isOld ? oldEvents : newEvents;
  return pool[epoch % pool.length];
}

interface CityEventModalProps {
  event: CityEventPrompt;
  currentCredits: number;
  onChoose: (choice: CityEventChoice) => void;
  onDismiss: () => void;
}

export const CityEventModal: React.FC<CityEventModalProps> = ({
  event,
  currentCredits,
  onChoose,
  onDismiss,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-lg bg-[#0c1220] border border-amber-400/50 rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b border-slate-800 bg-slate-950/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300">
              <BellRing className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-amber-300 font-semibold">
                Live City Dispatch · {event.category}
              </div>
              <h2 className="text-sm sm:text-base font-semibold text-white">{event.title}</h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            aria-label="Dismiss event"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{event.description}</p>

          <div className="space-y-2.5">
            {event.choices.map((ch) => {
              const cost = ch.creditsDelta && ch.creditsDelta < 0 ? Math.abs(ch.creditsDelta) : 0;
              const canAfford = currentCredits >= cost;
              return (
                <button
                  key={ch.id}
                  type="button"
                  disabled={!canAfford}
                  onClick={() => onChoose(ch)}
                  className="w-full text-left p-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 disabled:opacity-45 border border-slate-700 hover:border-amber-400/70 transition-colors cursor-pointer disabled:cursor-not-allowed flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-white flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{ch.label}</span>
                    </div>
                    <div className="text-[11px] font-mono-num text-emerald-300 mt-1">
                      {ch.effectText}
                    </div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
