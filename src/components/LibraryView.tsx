import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Search,
  Plus,
  Download,
  Upload,
  Volume2,
  Trash2,
  Check,
  Copy,
  Sliders,
  HardDriveDownload,
  Eye,
  FileJson,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type {
  AppSettings,
  PhraseCard,
  ReviewRecord,
  VillageStage,
  VocabCard,
  WordCard,
} from '../types/shanghero';
import { db, exportFullBackup, importBackupOrBatch } from '../db/database';
import { audioEngine } from '../engine/audioEngine';
import { prewarmOfflineVideos } from '../engine/offlineMediaCache';

const WORD_PROMPT = `Make Chinese flashcards for these characters or words: [list them here].
Reply with ONLY a valid JSON array and nothing else. One object per character or word, in this exact shape:
{"type":"word","hanzi":"神话","pinyin":"shénhuà","meaning":"mythology; myth","characters":[{"char":"神","pinyin":"shén","meaning":"god; spirit","radicals":[{"part":"礻","meaning":"altar; spirit"},{"part":"申","meaning":"lightning; extend"}],"story":"Spirit altar + lightning: divine spirit."},{"char":"话","pinyin":"huà","meaning":"speech; tale","radicals":[{"part":"讠","meaning":"speech"},{"part":"舌","meaning":"tongue"}],"story":"Words spoken from the tongue."}],"story":"神 (gods/spirits) + 话 (tales) — literally stories told about gods.","compound":{"hanzi":"中国神话","pinyin":"Zhōngguó shénhuà","meaning":"Chinese mythology"},"example":{"hanzi":"我很喜欢看中国神话。","pinyin":"Wǒ hěn xǐhuan kàn Zhōngguó shénhuà.","english":"I really like reading Chinese mythology."},"note":"Often paired with a culture name."}`;

const PHRASE_PROMPT = `Make Chinese flashcards for these English phrases: [list them here].
Reply with ONLY a valid JSON array and nothing else. One object per phrase, in this exact shape:
{"type":"phrase","english":"How much is this?","chinese":"这个多少钱？","pinyin":"Zhège duōshao qián?","breakdown":[{"hanzi":"这个","pinyin":"zhège","meaning":"this one"},{"hanzi":"多少","pinyin":"duōshao","meaning":"how much"},{"hanzi":"钱","pinyin":"qián","meaning":"money"}],"usage":"Point at any item in a shop or market to ask its price.","dialogue":[{"speaker":"A","hanzi":"请问，这个多少钱？","pinyin":"Qǐngwèn, zhège duōshao qián?","english":"Excuse me, how much is this?"},{"speaker":"B","hanzi":"这个二十五块。","pinyin":"Zhège èrshíwǔ kuài.","english":"This one is 25 yuan."}]}`;

interface LibraryViewProps {
  mode: 'library' | 'settings';
  cards: VocabCard[];
  reviews: ReviewRecord[];
  settings: AppSettings;
  offlineCacheStatus: { cached: number; total: number };
  previewStage: VillageStage | null;
  onSetPreviewStage: (stage: VillageStage | null) => void;
  onUpdateCacheStatus: (status: { cached: number; total: number }) => void;
  onUpdateSettings: (patch: Partial<AppSettings>) => Promise<void>;
  onRefresh: () => Promise<void>;
  onBack: () => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  mode,
  cards,
  reviews,
  settings,
  offlineCacheStatus,
  previewStage,
  onSetPreviewStage,
  onUpdateCacheStatus,
  onUpdateSettings,
  onRefresh,
  onBack,
}) => {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'word' | 'phrase'>('all');
  const [showAddScreen, setShowAddScreen] = useState(false);
  const [showManualForm, setShowManualForm] = useState(false);
  const [addType, setAddType] = useState<'word' | 'phrase'>('word');
  const [pasteInput, setPasteInput] = useState('');
  const [copiedWhich, setCopiedWhich] = useState<'word' | 'phrase' | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ text: string; isError?: boolean } | null>(null);
  const [cachingNow, setCachingNow] = useState(false);

  // Optional single-card manual fallback fields
  const [hanzi, setHanzi] = useState('');
  const [pinyin, setPinyin] = useState('');
  const [meaning, setMeaning] = useState('');
  const [storyOrUsage, setStoryOrUsage] = useState('');
  const [exampleZh, setExampleZh] = useState('');
  const [exampleEn, setExampleEn] = useState('');

  const reviewMap = useMemo(() => new Map(reviews.map((r) => [r.cardId, r])), [reviews]);

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((c) => {
      if (filterType !== 'all' && c.type !== filterType) return false;
      if (!q) return true;
      if (c.type === 'word') {
        return (
          c.hanzi.includes(q) ||
          c.pinyin.toLowerCase().includes(q) ||
          c.meaning.toLowerCase().includes(q)
        );
      }
      return (
        c.chinese.includes(q) ||
        c.pinyin.toLowerCase().includes(q) ||
        c.english.toLowerCase().includes(q)
      );
    });
  }, [cards, query, filterType]);

  const flashNotice = (text: string, isError = false) => {
    setStatusMsg({ text, isError });
    window.setTimeout(() => setStatusMsg(null), 4200);
  };

  const handleCopyPrompt = async (which: 'word' | 'phrase') => {
    const text = which === 'word' ? WORD_PROMPT : PHRASE_PROMPT;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedWhich(which);
    window.setTimeout(() => setCopiedWhich(null), 2000);
  };

  const handlePasteImport = async () => {
    if (!pasteInput.trim()) return;
    try {
      const res = await importBackupOrBatch(pasteInput);
      await onRefresh();
      setPasteInput('');
      if (res.mode === 'backup') {
        flashNotice(`Restored backup (${res.importedCards} cards)!`);
      } else {
        const parts: string[] = [];
        if (res.addedCount > 0) parts.push(`added ${res.addedCount} new`);
        if (res.updatedCount > 0) parts.push(`updated ${res.updatedCount} (progress kept)`);
        flashNotice(`Success — ${parts.join(', ')}!`);
      }
    } catch (err) {
      flashNotice(`Could not read JSON: ${(err as Error).message}`, true);
    }
  };

  const handleAddManualCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hanzi.trim() || !meaning.trim()) return;
    const today = new Date().toISOString().slice(0, 10);

    if (addType === 'word') {
      const newWord: WordCard = {
        id: `word-custom-${Date.now()}`,
        type: 'word',
        hanzi: hanzi.trim(),
        pinyin: pinyin.trim(),
        meaning: meaning.trim(),
        tags: ['custom'],
        characters: Array.from(hanzi.trim()).map((ch) => ({
          char: ch,
          pinyin: '',
          meaning: meaning.trim(),
        })),
        story: storyOrUsage.trim(),
        example: exampleZh.trim()
          ? { hanzi: exampleZh.trim(), pinyin: '', english: exampleEn.trim() }
          : undefined,
        createdAt: today,
      };
      await db.cards.put(newWord);
    } else {
      const newPhrase: PhraseCard = {
        id: `phrase-custom-${Date.now()}`,
        type: 'phrase',
        chinese: hanzi.trim(),
        pinyin: pinyin.trim(),
        english: meaning.trim(),
        tags: ['custom'],
        breakdown: [],
        usage: storyOrUsage.trim(),
        dialogue: [
          { speaker: 'A', hanzi: hanzi.trim(), pinyin: pinyin.trim(), english: meaning.trim() },
          { speaker: 'B', hanzi: exampleZh.trim() || '好的！', pinyin: '', english: exampleEn.trim() || 'Okay!' },
        ],
        createdAt: today,
      };
      await db.cards.put(newPhrase);
    }

    setHanzi('');
    setPinyin('');
    setMeaning('');
    setStoryOrUsage('');
    setExampleZh('');
    setExampleEn('');
    setShowManualForm(false);
    await onRefresh();
    flashNotice('Card saved to your library!');
  };

  const handleDeleteCard = async (id: string) => {
    await db.cards.delete(id);
    await db.reviews.delete(id);
    await onRefresh();
    flashNotice('Card removed.');
  };

  const handleExport = async () => {
    const backup = await exportFullBackup();
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shanghero-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flashNotice('Backup file downloaded!');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = await importBackupOrBatch(text);
      await onRefresh();
      if (res.mode === 'backup') {
        flashNotice(`Restored backup (${res.importedCards} cards)!`);
      } else {
        const parts: string[] = [];
        if (res.addedCount > 0) parts.push(`added ${res.addedCount} new`);
        if (res.updatedCount > 0) parts.push(`updated ${res.updatedCount} (progress kept)`);
        flashNotice(`Imported from file — ${parts.join(', ')}!`);
      }
    } catch (err) {
      flashNotice(`Import failed: ${(err as Error).message}`, true);
    } finally {
      e.target.value = '';
    }
  };

  const handlePrewarmVideos = async () => {
    setCachingNow(true);
    const result = await prewarmOfflineVideos((cached, total) => {
      onUpdateCacheStatus({ cached, total });
    });
    onUpdateCacheStatus(result);
    setCachingNow(false);
    flashNotice(`Cached ${result.cached}/${result.total} videos for offline play!`);
  };

  const noticeBanner = statusMsg && (
    <div
      style={{
        padding: '10px 14px',
        borderRadius: '12px',
        background: statusMsg.isError ? 'rgba(184, 68, 55, 0.22)' : 'rgba(110, 214, 184, 0.18)',
        border: `1px solid ${statusMsg.isError ? 'rgba(232, 110, 96, 0.5)' : 'rgba(110, 214, 184, 0.45)'}`,
        fontSize: '13px',
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
      }}
    >
      <Check size={15} /> {statusMsg.text}
    </div>
  );

  /* =====================================================================
     ADD NEW CARDS SCREEN (AI Prompts + Paste Batch + Upload .json File)
     ===================================================================== */
  if (mode === 'library' && showAddScreen) {
    return (
      <div
        className="scroll-area"
        style={{
          flex: 1,
          padding: '16px 16px 36px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            className="glass-pill"
            onClick={() => setShowAddScreen(false)}
            style={{
              padding: '8px 11px',
              borderRadius: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={16} /> Library
          </button>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '21px' }}>
            Add new cards
          </h2>
        </div>

        <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.55, opacity: 0.84 }}>
          Ask any AI in chat for new cards, copy the JSON it gives you, and paste it below—or choose a{' '}
          <code>.json</code> file. Characters, words, and phrases can be mixed together. A card you
          add again updates its details and keeps your review progress.
        </p>

        {noticeBanner}

        {/* Prompt 1: Characters & Words */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={promptLabelStyle}>Prompt for Characters & Words</div>
          <textarea readOnly rows={5} value={WORD_PROMPT} style={promptBoxStyle} />
          <div>
            <button
              className="btn-subtle"
              onClick={() => handleCopyPrompt('word')}
              style={{
                padding: '9px 15px',
                fontSize: '13px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              {copiedWhich === 'word' ? <Check size={14} color="#7be0c3" /> : <Copy size={14} />}
              {copiedWhich === 'word' ? 'Copied prompt!' : 'Copy prompt'}
            </button>
          </div>
        </section>

        {/* Prompt 2: Phrases */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={promptLabelStyle}>Prompt for Phrases</div>
          <textarea readOnly rows={5} value={PHRASE_PROMPT} style={promptBoxStyle} />
          <div>
            <button
              className="btn-subtle"
              onClick={() => handleCopyPrompt('phrase')}
              style={{
                padding: '9px 15px',
                fontSize: '13px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              {copiedWhich === 'phrase' ? <Check size={14} color="#7be0c3" /> : <Copy size={14} />}
              {copiedWhich === 'phrase' ? 'Copied prompt!' : 'Copy prompt'}
            </button>
          </div>
        </section>

        {/* Paste Cards Here + Upload File */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
          <div style={promptLabelStyle}>Paste cards here</div>
          <textarea
            rows={5}
            value={pasteInput}
            onChange={(e) => setPasteInput(e.target.value)}
            placeholder="Paste the JSON array here. Characters, words and phrases can be mixed."
            style={{
              ...promptBoxStyle,
              color: '#fff8e7',
              background: 'rgba(12, 22, 18, 0.85)',
              borderColor: 'rgba(235, 212, 152, 0.36)',
            }}
          />

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className="btn-hero"
              onClick={handlePasteImport}
              disabled={!pasteInput.trim()}
              style={{
                flex: 1,
                padding: '13px',
                fontSize: '14.5px',
                opacity: pasteInput.trim() ? 1 : 0.5,
              }}
            >
              Add cards
            </button>

            <label
              className="btn-subtle"
              style={{
                flex: 1,
                padding: '13px',
                fontSize: '14px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '7px',
                cursor: 'pointer',
              }}
            >
              <FileJson size={15} /> Choose a .json file
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleImportFile}
                style={{ display: 'none' }}
              />
            </label>
          </div>
        </section>

        {/* Subtle Optional Manual Entry Fallback */}
        <section
          style={{
            marginTop: '6px',
            borderTop: '1px solid rgba(235, 212, 152, 0.16)',
            paddingTop: '14px',
          }}
        >
          <button
            type="button"
            onClick={() => setShowManualForm((v) => !v)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'rgba(246, 232, 198, 0.78)',
              fontSize: '13px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            {showManualForm ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            Or type a single card manually
          </button>

          {showManualForm && (
            <form
              onSubmit={handleAddManualCard}
              style={{
                marginTop: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '9px',
              }}
            >
              <div style={{ display: 'flex', gap: '8px' }}>
                {(['word', 'phrase'] as const).map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setAddType(t)}
                    className="btn-subtle"
                    style={{
                      flex: 1,
                      padding: '8px',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      background: addType === t ? 'rgba(229, 183, 82, 0.25)' : undefined,
                      borderColor: addType === t ? 'rgba(246, 206, 107, 0.65)' : undefined,
                      color: addType === t ? '#ffeaad' : undefined,
                    }}
                  >
                    {t === 'word' ? 'Character / Word' : 'Phrase'}
                  </button>
                ))}
              </div>
              <input
                required
                value={hanzi}
                onChange={(e) => setHanzi(e.target.value)}
                placeholder={addType === 'word' ? 'Chinese word (e.g. 森林)' : 'Chinese phrase (e.g. 慢慢来。)'}
                style={darkInputStyle}
              />
              <input
                value={pinyin}
                onChange={(e) => setPinyin(e.target.value)}
                placeholder="Pinyin with tones (e.g. sēnlín)"
                style={darkInputStyle}
              />
              <input
                required
                value={meaning}
                onChange={(e) => setMeaning(e.target.value)}
                placeholder="English meaning"
                style={darkInputStyle}
              />
              <textarea
                rows={2}
                value={storyOrUsage}
                onChange={(e) => setStoryOrUsage(e.target.value)}
                placeholder={addType === 'word' ? 'Story / component hint (optional)' : 'Usage note (optional)'}
                style={{ ...darkInputStyle, resize: 'none' }}
              />
              <input
                value={exampleZh}
                onChange={(e) => setExampleZh(e.target.value)}
                placeholder={addType === 'word' ? 'Example sentence Chinese (optional)' : 'Dialogue reply Chinese (optional)'}
                style={darkInputStyle}
              />
              <input
                value={exampleEn}
                onChange={(e) => setExampleEn(e.target.value)}
                placeholder={addType === 'word' ? 'Example sentence English (optional)' : 'Dialogue reply English (optional)'}
                style={darkInputStyle}
              />
              <button type="submit" className="btn-hero" style={{ padding: '12px', fontSize: '14px' }}>
                Save single card
              </button>
            </form>
          )}
        </section>
      </div>
    );
  }

  /* =====================================================================
     SETTINGS SCREEN
     ===================================================================== */
  if (mode === 'settings') {
    return (
      <div
        className="scroll-area"
        style={{ flex: 1, padding: '14px 16px 32px', display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            className="glass-pill"
            onClick={onBack}
            style={{
              padding: '8px 11px',
              borderRadius: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={16} /> Village
          </button>
          <Sliders size={18} color="#f6ce6b" />
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '20px' }}>
            Settings
          </h2>
        </div>

        {noticeBanner}

        {/* Study Pacing */}
        <section className="glass-pill" style={{ padding: '16px', borderRadius: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.08em', color: '#f6ce6b', textTransform: 'uppercase' }}>
            Study & FSRS Pacing
          </div>

          <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14.5px' }}>Daily New Cards Cap</div>
              <div style={{ fontSize: '12px', opacity: 0.72 }}>New words & phrases mixed into daily quests</div>
            </div>
            <input
              type="number"
              min={0}
              max={60}
              value={settings.newCardsPerDay}
              onChange={(e) => onUpdateSettings({ newCardsPerDay: Math.max(0, Number(e.target.value) || 0) })}
              style={{
                width: '66px',
                padding: '7px 10px',
                borderRadius: '10px',
                border: '1px solid rgba(246, 206, 107, 0.35)',
                background: 'rgba(12, 22, 18, 0.85)',
                color: '#fff',
                fontWeight: 800,
                textAlign: 'center',
              }}
            />
          </label>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14.5px' }}>Phrase Front Prompt</div>
              <div style={{ fontSize: '12px', opacity: 0.72 }}>Default: English → Recall Chinese</div>
            </div>
            <button
              className="btn-subtle"
              onClick={() =>
                onUpdateSettings({
                  phraseDirection:
                    settings.phraseDirection === 'en-to-zh' ? 'zh-to-en' : 'en-to-zh',
                })
              }
              style={{ padding: '7px 12px', fontSize: '12.5px', fontWeight: 700 }}
            >
              {settings.phraseDirection === 'en-to-zh' ? 'EN → 中文' : '中文 → EN'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14.5px' }}>4-Tone Colors</div>
              <div style={{ fontSize: '12px', opacity: 0.72 }}>Color-code Pinyin & Hanzi on card backs</div>
            </div>
            <button
              className="btn-subtle"
              onClick={() => onUpdateSettings({ showToneColors: !settings.showToneColors })}
              style={{
                padding: '7px 14px',
                fontSize: '12.5px',
                fontWeight: 700,
                background: settings.showToneColors ? 'rgba(94, 206, 152, 0.25)' : undefined,
              }}
            >
              {settings.showToneColors ? 'On' : 'Off'}
            </button>
          </div>
        </section>

        {/* Sound & Audio */}
        <section className="glass-pill" style={{ padding: '16px', borderRadius: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.08em', color: '#f6ce6b', textTransform: 'uppercase' }}>
            Cohesive Audio & Forest Soundscape
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14.5px' }}>Chimes & Quest SFX</div>
              <div style={{ fontSize: '12px', opacity: 0.72 }}>Card flips, restoration chimes & fanfare</div>
            </div>
            <button
              className="btn-subtle"
              onClick={() => onUpdateSettings({ sfxEnabled: !settings.sfxEnabled })}
              style={{
                padding: '7px 14px',
                fontSize: '12.5px',
                fontWeight: 700,
                background: settings.sfxEnabled ? 'rgba(94, 206, 152, 0.25)' : undefined,
              }}
            >
              {settings.sfxEnabled ? 'On' : 'Muted'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14.5px' }}>Seamless Village Ambience</div>
              <div style={{ fontSize: '12px', opacity: 0.72 }}>Adaptive breeze, birds & harp across loops</div>
            </div>
            <button
              className="btn-subtle"
              onClick={() => onUpdateSettings({ ambienceEnabled: !settings.ambienceEnabled })}
              style={{
                padding: '7px 14px',
                fontSize: '12.5px',
                fontWeight: 700,
                background: settings.ambienceEnabled ? 'rgba(94, 206, 152, 0.25)' : undefined,
              }}
            >
              {settings.ambienceEnabled ? 'On' : 'Off'}
            </button>
          </div>

          <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14.5px' }}>Mandarin Speech Speed</div>
              <div style={{ fontSize: '12px', opacity: 0.72 }}>{settings.ttsRate.toFixed(2)}×</div>
            </div>
            <input
              type="range"
              min={0.65}
              max={1.15}
              step={0.05}
              value={settings.ttsRate}
              onChange={(e) => onUpdateSettings({ ttsRate: Number(e.target.value) })}
              style={{ width: '120px' }}
            />
          </label>
        </section>

        {/* Preview Village Stages */}
        <section className="glass-pill" style={{ padding: '16px', borderRadius: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 800, letterSpacing: '0.08em', color: '#f6ce6b', textTransform: 'uppercase' }}>
            <Eye size={14} /> Preview Village Videos
          </div>
          <div style={{ fontSize: '12px', opacity: 0.75 }}>
            Temporarily preview any of your 4 village stages on the Home Screen (tap Auto for live due-card count).
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
            {(
              [
                { label: 'Auto', val: null },
                { label: 'Sunlit', val: 0 },
                { label: 'Dusk', val: 1 },
                { label: 'Mist', val: 2 },
                { label: 'Shadow', val: 3 },
              ] as const
            ).map((opt) => (
              <button
                key={opt.label}
                className="btn-subtle"
                onClick={() => {
                  onSetPreviewStage(opt.val);
                  onBack();
                }}
                style={{
                  padding: '8px 4px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  background: previewStage === opt.val ? 'rgba(229, 183, 82, 0.28)' : undefined,
                  borderColor: previewStage === opt.val ? 'rgba(246, 206, 107, 0.7)' : undefined,
                  color: previewStage === opt.val ? '#ffeaad' : undefined,
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </section>

        {/* Backup & Offline Videos */}
        <section className="glass-pill" style={{ padding: '16px', borderRadius: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.08em', color: '#f6ce6b', textTransform: 'uppercase' }}>
            Backup & Offline Videos
          </div>
          <div style={{ fontSize: '12.5px', opacity: 0.82, lineHeight: 1.5 }}>
            Your cards and progress live only on this phone. Save a backup file now and then, and restore it if you move to a new phone.
          </div>
          <div style={{ fontSize: '12px', opacity: 0.75 }}>
            Offline videos: <strong>{offlineCacheStatus.cached}/{offlineCacheStatus.total}</strong> clips ready for Airplane Mode.
          </div>
          <button
            className="btn-subtle"
            onClick={handlePrewarmVideos}
            disabled={cachingNow}
            style={{
              padding: '10px',
              fontSize: '13px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '7px',
              background: 'rgba(110, 214, 184, 0.14)',
              borderColor: 'rgba(110, 214, 184, 0.42)',
            }}
          >
            <HardDriveDownload size={15} />
            {cachingNow ? 'Caching videos offline...' : 'Ensure All Videos Cached Offline'}
          </button>

          <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
            <button
              className="btn-hero"
              onClick={handleExport}
              style={{
                flex: 1,
                padding: '11px',
                fontSize: '13px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <Download size={15} /> Save backup file
            </button>
            <label
              className="btn-subtle"
              style={{
                flex: 1,
                padding: '11px',
                fontSize: '13px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                cursor: 'pointer',
              }}
            >
              <Upload size={15} /> Restore backup
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleImportFile}
                style={{ display: 'none' }}
              />
            </label>
          </div>
        </section>
      </div>
    );
  }

  /* =====================================================================
     LIBRARY BROWSE SCREEN
     ===================================================================== */
  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', padding: '14px 14px 20px', gap: '12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            className="glass-pill"
            onClick={onBack}
            style={{
              padding: '8px 11px',
              borderRadius: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={16} /> Village
          </button>
          <div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '19px' }}>
              Library
            </h2>
            <div style={{ fontSize: '11.5px', opacity: 0.72 }}>
              {cards.length} cards ({cards.filter((c) => c.type === 'word').length} words ·{' '}
              {cards.filter((c) => c.type === 'phrase').length} phrases)
            </div>
          </div>
        </div>
        <button
          className="btn-hero"
          onClick={() => setShowAddScreen(true)}
          style={{
            padding: '9px 13px',
            fontSize: '12.5px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
          }}
        >
          <Plus size={15} /> Add cards
        </button>
      </div>

      {noticeBanner}

      <div
        className="glass-pill"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 12px',
          borderRadius: '13px',
        }}
      >
        <Search size={15} opacity={0.7} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Hanzi, Pinyin, English..."
          style={{
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#fff',
            width: '100%',
            fontSize: '13.5px',
          }}
        />
      </div>

      <div style={{ display: 'flex', gap: '7px' }}>
        {(['all', 'word', 'phrase'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setFilterType(t)}
            className="btn-subtle"
            style={{
              padding: '6px 13px',
              fontSize: '12px',
              fontWeight: 700,
              background: filterType === t ? 'rgba(229, 183, 82, 0.25)' : undefined,
              borderColor: filterType === t ? 'rgba(246, 206, 107, 0.65)' : undefined,
              color: filterType === t ? '#ffeaad' : undefined,
            }}
          >
            {t === 'all' ? 'All' : t === 'word' ? 'Characters & Words' : 'Phrases'}
          </button>
        ))}
      </div>

      <div className="scroll-area" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {filteredCards.map((c) => {
          const rec = reviewMap.get(c.id);
          const zh = c.type === 'word' ? c.hanzi : c.chinese;
          const en = c.type === 'word' ? c.meaning : c.english;
          return (
            <div
              key={c.id}
              className="glass-pill"
              style={{
                padding: '12px 14px',
                borderRadius: '15px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-zh)', fontSize: '18px', fontWeight: 700, color: '#fff8e7' }}>
                    {zh}
                  </span>
                  <span style={{ fontSize: '12px', color: '#f6ce6b' }}>{c.pinyin}</span>
                </div>
                <div style={{ fontSize: '13px', opacity: 0.82, marginTop: '2px' }}>{en}</div>
                <div style={{ fontSize: '10.5px', opacity: 0.55, marginTop: '4px' }}>
                  {c.type === 'word' ? 'Word' : 'Phrase'} ·{' '}
                  {rec ? `${rec.totalReviews} reviews` : 'New'}
                </div>
              </div>
              <button
                className="btn-subtle"
                onClick={() => audioEngine.speakChinese(zh)}
                style={{ padding: '7px' }}
                aria-label="Speak Chinese"
              >
                <Volume2 size={14} />
              </button>
              <button
                className="btn-subtle"
                onClick={() => handleDeleteCard(c.id)}
                style={{ padding: '7px', color: '#f2a49c' }}
                aria-label="Delete card"
              >
                <Trash2 size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const promptLabelStyle: React.CSSProperties = {
  fontSize: '11px',
  fontWeight: 800,
  letterSpacing: '0.11em',
  textTransform: 'uppercase',
  color: 'rgba(246, 224, 174, 0.78)',
};

const promptBoxStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: '14px',
  border: '1px solid rgba(235, 212, 152, 0.24)',
  background: 'rgba(13, 23, 19, 0.72)',
  color: 'rgba(244, 238, 223, 0.86)',
  fontSize: '12.5px',
  lineHeight: 1.5,
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  outline: 'none',
  resize: 'vertical',
};

const darkInputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: '11px',
  border: '1px solid rgba(235, 212, 152, 0.25)',
  background: 'rgba(12, 22, 18, 0.82)',
  color: '#fff8e7',
  fontSize: '14px',
  fontFamily: 'inherit',
  outline: 'none',
};
