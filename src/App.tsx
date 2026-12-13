/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FloatingDemoSwitcher } from './components/FloatingDemoSwitcher';
import { Tier1Site } from './components/tier1/Tier1Site';
import { Tier2Site } from './components/tier2/Tier2Site';
import type { DemoTier, Tier1Tab, Tier2Tab } from './data/studioData';

export const LIVE_SMS_WEBHOOK_URL = ""; // Paste Make.com or GoHighLevel webhook URL to send a real SMS

export default function App() {
  const [activeTier, setActiveTier] = useState<DemoTier>('tier2');
  const [tier1Tab, setTier1Tab] = useState<Tier1Tab>('home');
  const [tier2Tab, setTier2Tab] = useState<Tier2Tab>('home');
  const [switcherMinimized, setSwitcherMinimized] = useState(false);

  const handleSelectTier = (tier: DemoTier) => {
    setActiveTier(tier);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToSmsDemo = () => {
    setActiveTier('tier2');
    setTier2Tab('demo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={
        activeTier === 'tier2'
          ? 'min-h-screen bg-[#101319]'
          : 'min-h-screen bg-[#FFFFFF]'
      }
    >
      <AnimatePresence mode="wait">
        {activeTier === 'tier2' ? (
          <motion.div
            key="tier2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <Tier2Site
              activeTab={tier2Tab}
              onTabChange={setTier2Tab}
              webhookUrl={LIVE_SMS_WEBHOOK_URL}
            />
          </motion.div>
        ) : (
          <motion.div
            key="tier1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <Tier1Site
              activeTab={tier1Tab}
              onTabChange={setTier1Tab}
              onPreviewTier2={handleJumpToSmsDemo}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Discreet Bottom-Left Floating KCG Tier Switcher */}
      <FloatingDemoSwitcher
        activeTier={activeTier}
        onSelectTier={handleSelectTier}
        onJumpToSmsDemo={handleJumpToSmsDemo}
        minimized={switcherMinimized}
        onToggleMinimize={() => setSwitcherMinimized((prev) => !prev)}
      />
    </div>
  );
}
