import type { QuestId } from '../types/shanghero';

export interface QuestDefinition {
  id: QuestId;
  title: string;
  subtitle: string;
  badge: string;
  accentColor: string;
  arrivalLine: string;
  victoryTitle: string;
  victoryLine: string;
  celebrationNote: string;
  hasCustomVideoPack?: boolean;
  /** 10 distinct visual/narrative milestone beats triggered at 10%, 20%, ..., 100% */
  milestones: [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
  ];
}

export const QUESTS: Record<QuestId, QuestDefinition> = {
  hamlet: {
    id: 'hamlet',
    title: 'Insect Village Festival',
    subtitle: 'Hedgehog-Nibbled Hamlet',
    badge: 'INSECT VILLAGE',
    accentColor: '#f4b860',
    hasCustomVideoPack: true,
    arrivalLine: 'The Mighty Hedgehogs nibbled the neighboring village right before the festival!',
    victoryTitle: 'Insect Village Festival Restored!',
    victoryLine: 'Every bridge, cottage, and garland shines again as the festival bursts into life.',
    celebrationNote: 'The forest valley glows as neighbors celebrate the restored Insect Village Festival!',
    milestones: [
      'First restoration wave sweeps across the nibbled village!',
      'Timber structures mend as the village comes back to life!',
      'Another corner of the hamlet blooms back into shape!',
      'Cozy craftsmanship restores the festival heart!',
      'Halfway restored — golden warmth fills the meadow!',
      'Festive details and lanterns shimmer back into place!',
      'The neighboring village sparkles with renewed charm!',
      'Almost ready — garlands and stalls gleam for the feast!',
      'Final touches fall into place across the festival grounds!',
      'CELEBRATION! The Insect Village Festival begins!',
    ],
  },
  foe: {
    id: 'foe',
    title: 'The Bramble Golem',
    subtitle: 'Magical Foe Duel',
    badge: 'FOREST CLEARING',
    accentColor: '#7be0c3',
    arrivalLine: 'A restless Bramble Golem stirs inside the ancient rune circle!',
    victoryTitle: 'Bramble Golem Banished!',
    victoryLine: 'Its thorny shell bursts into golden fireflies, returning quiet to the clearing.',
    celebrationNote: 'The villagers cheer as the glowing runes settle back into peace.',
    milestones: [
      'First rune bolt cracks the golem’s mossy shoulder!',
      'Its outer bramble shield splinters into glowing dust!',
      'Ancient standing stones ignite around the clearing!',
      'A twin lantern spell staggers the shadowy core!',
      'Half its dark thorns dissolve into emerald petals!',
      'The twilight fog parts as your spellwork intensifies!',
      'Its crystalline crown fractures with a resonant chime!',
      'Only a wisp of enchanted briar remains clinging on!',
      'One final surge — the spirit core glows bright gold!',
      'BANISHED! Golden light sweeps across the entire valley!',
    ],
  },
  lantern: {
    id: 'lantern',
    title: 'Awakening the Lantern Tree',
    subtitle: 'Ancient Forest Shrine',
    badge: 'ELDER GROVE',
    accentColor: '#ffd97d',
    arrivalLine: 'Sleepy twilight vines have coiled around the Great Lantern Tree, dimming its warm glow.',
    victoryTitle: 'The Lantern Tree Blooms!',
    victoryLine: 'Golden blossoms and floating spirit lanterns illuminate the canopy from root to crown.',
    celebrationNote: 'Warm amber starlight drifts home to ShangHero’s valley.',
    milestones: [
      'The first tangle of sleepy vines uncoils from the stone steps!',
      'Ancient root runes awaken with a gentle emerald shimmer!',
      'Lower brass lanterns ignite with warm honey light!',
      'Mossy shrine braziers catch spark around the trunk!',
      'Half the shadowy brambles melt away into silver mist!',
      'Mid-canopy spirit lanterns sway and chime in harmony!',
      'Luminous fireflies swirl up through the boughs!',
      'Budding golden blossoms unfurl across the upper crown!',
      'A radiant halo crowns the ancient forest oak!',
      'AWAKENED! Golden blossoms rain over the sacred grove!',
    ],
  },
  festival: {
    id: 'festival',
    title: 'Twilight Festival Prep',
    subtitle: 'Lantern Plaza Feast',
    badge: 'STARLIGHT PLAZA',
    accentColor: '#ff9b71',
    arrivalLine: 'The evening festival starts soon, and the enchanted hillside plaza is still empty!',
    victoryTitle: 'The Sky Lantern Festival Begins!',
    victoryLine: 'Music fills the valley as dozens of glowing paper lanterns drift into the starry sky.',
    celebrationNote: 'Lanterns float above the oak canopy while everyone dances in the square!',
    milestones: [
      'The central hearthstones warm up with a crackling ember!',
      'Twinkling fairy-light garlands string between the oaks!',
      'The honey-tea and mooncake stall unfolds in the plaza!',
      'A bubbling forest cauldron fills the air with spiced aroma!',
      'Woven flower arches frame the cobblestone entrance!',
      'The lantern-craft stall stacks glowing golden paper globes!',
      'Village musicians tune lutes and flutes by the hearth!',
      'Long banquet tables fill with warm teapots and pastries!',
      'Villagers gather around holding lit sky lanterns!',
      'FESTIVAL BEGINS! Sky lanterns soar into the starry night!',
    ],
  },
};

export const QUEST_ORDER: QuestId[] = ['hamlet', 'foe', 'lantern', 'festival'];

export function pickNextQuestId(lastQuestId?: QuestId): QuestId {
  // Feature the custom-animated Insect Village Festival quest first on Day 1!
  if (!lastQuestId) return 'hamlet';
  const candidates = QUEST_ORDER.filter((id) => id !== lastQuestId);
  return candidates[Math.floor(Math.random() * candidates.length)];
}
