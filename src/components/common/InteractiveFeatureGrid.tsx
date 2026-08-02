import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  Sparkles, 
  Smartphone, 
  Activity, 
  MessageSquare, 
  Mic, 
  Brain, 
  Scan
} from 'lucide-react';

export const InteractiveFeatureGrid: React.FC = () => {
  // Card 1 State: Active Workflow Stage
  const [activeWorkflowNode, setActiveWorkflowNode] = useState<'audit' | 'outreach' | 'engine' | 'crm'>('engine');

  // Card 2 State: Mobile Scan Mode
  const [activeScanTab, setActiveScanTab] = useState<'card' | 'gst' | 'linkedin'>('card');
  const [isScanning, setIsScanning] = useState(false);

  // Card 3 State: Dashboard Metric
  const [activeMetricTab, setActiveMetricTab] = useState<'visibility' | 'vitals' | 'velocity'>('visibility');

  // Card 4 State: WhatsApp Chat Simulation
  const [chatState, setChatState] = useState<'idle' | 'inquiry' | 'replied'>('idle');

  // Card 5 State: Voice Assistant Test
  const [isVoiceActive, setIsVoiceActive] = useState(false);

  // Card 6 State: AI Progression Month
  const [selectedMonth, setSelectedMonth] = useState<1 | 3 | 6>(6);

  const handleScanTrigger = (tab: 'card' | 'gst' | 'linkedin') => {
    setActiveScanTab(tab);
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 1200);
  };

  const handleTriggerChat = () => {
    setChatState('inquiry');
    setTimeout(() => {
      setChatState('replied');
    }, 1400);
  };

  const toggleVoice = () => {
    setIsVoiceActive(!isVoiceActive);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      
      {/* CARD 01: FULL REVENUE & CLOUD WORKFLOW */}
      <motion.div
        whileHover={{ y: -6, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="p-8 rounded-3xl bg-[#14161F] border border-[#2A2F3D] space-y-6 flex flex-col justify-between hover:border-[#E8C364]/60 hover:shadow-[0_0_35px_rgba(232,195,100,0.12)] transition-colors group"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#E8C364] uppercase tracking-wider">/ 01</span>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#E8C364]/10 text-[#E8C364] border border-[#E8C364]/30">
              Interactive Workflow
            </span>
          </div>

          <h3 className="text-2xl font-bold text-white font-heading group-hover:text-[#E8C364] transition-colors">
            Full revenue & cloud workflow
          </h3>

          <p className="text-xs text-slate-300 leading-relaxed">
            From initial lead inquiry to closed deal — research, WhatsApp outreach, meetings, follow-ups, and inventory updates are all connected.
          </p>

          {/* Interactive Workflow Node Diagram Widget */}
          <div className="p-5 rounded-2xl bg-[#1A1D27] border border-[#2A2F3D] space-y-3">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span>Live Pipeline Trigger</span>
              <span className="text-[#E8C364]">Click stage to inspect</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setActiveWorkflowNode('audit')}
                className={`p-2.5 rounded-xl border text-center font-mono text-[11px] transition-all ${
                  activeWorkflowNode === 'audit'
                    ? 'bg-[#E8C364] text-black font-bold border-[#E8C364] shadow-md'
                    : 'bg-[#0D0E12] text-slate-300 border-[#2A2F3D] hover:border-slate-500'
                }`}
              >
                🔍 Audit
              </button>

              <button
                type="button"
                onClick={() => setActiveWorkflowNode('outreach')}
                className={`p-2.5 rounded-xl border text-center font-mono text-[11px] transition-all ${
                  activeWorkflowNode === 'outreach'
                    ? 'bg-[#E8C364] text-black font-bold border-[#E8C364] shadow-md'
                    : 'bg-[#0D0E12] text-slate-300 border-[#2A2F3D] hover:border-slate-500'
                }`}
              >
                ✈ Outreach
              </button>

              <button
                type="button"
                onClick={() => setActiveWorkflowNode('engine')}
                className={`p-2.5 rounded-xl border text-center font-mono text-[11px] transition-all ${
                  activeWorkflowNode === 'engine'
                    ? 'bg-[#E8C364] text-black font-bold border-[#E8C364] shadow-md'
                    : 'bg-[#0D0E12] text-slate-300 border-[#2A2F3D] hover:border-slate-500'
                }`}
              >
                ⚡ Engine
              </button>

              <button
                type="button"
                onClick={() => setActiveWorkflowNode('crm')}
                className={`p-2.5 rounded-xl border text-center font-mono text-[11px] transition-all ${
                  activeWorkflowNode === 'crm'
                    ? 'bg-[#E8C364] text-black font-bold border-[#E8C364] shadow-md'
                    : 'bg-[#0D0E12] text-slate-300 border-[#2A2F3D] hover:border-slate-500'
                }`}
              >
                🗄 Sync
              </button>
            </div>

            {/* Workflow Stage Detail Drawer */}
            <div className="p-3 rounded-xl bg-[#0D0E12] border border-[#2A2F3D] text-xs text-slate-300 min-h-[44px] flex items-center justify-between">
              {activeWorkflowNode === 'audit' && (
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  <span>Lead Scanned: Company GST & revenue data verified instantly.</span>
                </div>
              )}
              {activeWorkflowNode === 'outreach' && (
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                  <span>Outreach Fired: Personalized WhatsApp & Email sent in 8s.</span>
                </div>
              )}
              {activeWorkflowNode === 'engine' && (
                <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Satpathy Engine: Auto-scheduled briefing meeting & synced calendar.</span>
                </div>
              )}
              {activeWorkflowNode === 'crm' && (
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                  <span>CRM & ERP Synced: Stock reserved, deal status moved to Qualified.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>


      {/* CARD 02: FIELD-FIRST MOBILE OPERATIONS (TERRACOTTA ACCENT) */}
      <motion.div
        whileHover={{ y: -6, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="p-8 rounded-3xl bg-[#D9794C] text-white space-y-6 flex flex-col justify-between shadow-2xl relative overflow-hidden group"
      >
        <div className="space-y-4 relative z-10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-white/80 uppercase tracking-wider">/ 02</span>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/20 text-white border border-white/30">
              Field Operations
            </span>
          </div>

          <h3 className="text-2xl font-bold font-heading">
            Field-first mobile operations
          </h3>

          <p className="text-xs text-white/90 leading-relaxed">
            Scan a badge, business card, or GST document. Instantly retrieve LinkedIn profiles, phone records, and company research on your phone.
          </p>

          {/* Interactive Smartphone Scanner Mockup */}
          <div className="w-full max-w-sm mx-auto p-4 rounded-3xl bg-white text-black space-y-3 shadow-2xl relative">
            <div className="flex items-center justify-between border-b pb-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#D9794C] text-white font-bold text-xs flex items-center justify-center">
                  SS
                </div>
                <div className="text-xs font-bold">Mobile Scanner</div>
              </div>
              <Smartphone className="w-4 h-4 text-slate-400" />
            </div>

            {/* Scan Tabs */}
            <div className="grid grid-cols-3 gap-1 text-[10px] font-bold">
              <button
                type="button"
                onClick={() => handleScanTrigger('card')}
                className={`py-1.5 rounded-lg border text-center transition-all ${
                  activeScanTab === 'card'
                    ? 'bg-[#D9794C] text-white border-[#D9794C]'
                    : 'bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                🎴 Business Card
              </button>
              <button
                type="button"
                onClick={() => handleScanTrigger('gst')}
                className={`py-1.5 rounded-lg border text-center transition-all ${
                  activeScanTab === 'gst'
                    ? 'bg-[#D9794C] text-white border-[#D9794C]'
                    : 'bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                📜 GST Doc
              </button>
              <button
                type="button"
                onClick={() => handleScanTrigger('linkedin')}
                className={`py-1.5 rounded-lg border text-center transition-all ${
                  activeScanTab === 'linkedin'
                    ? 'bg-[#D9794C] text-white border-[#D9794C]'
                    : 'bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                🔗 LinkedIn
              </button>
            </div>

            {/* Scan Result Area */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs min-h-[50px] flex items-center relative overflow-hidden">
              {isScanning ? (
                <div className="w-full flex items-center justify-center gap-2 text-[#D9794C] font-mono text-[11px] font-bold py-1">
                  <Scan className="w-4 h-4 animate-spin" />
                  <span>Scanning & Extracting...</span>
                </div>
              ) : (
                <div className="space-y-0.5 w-full">
                  {activeScanTab === 'card' && (
                    <>
                      <div className="font-bold text-slate-900 text-[11px]">Contact Extracted: Rajesh Kumar</div>
                      <div className="text-[10px] text-slate-500">VP Operations · Apex Logistics India</div>
                    </>
                  )}
                  {activeScanTab === 'gst' && (
                    <>
                      <div className="font-bold text-slate-900 text-[11px]">GSTIN Verified: 21LCCPS2213LZM</div>
                      <div className="text-[10px] text-emerald-600 font-semibold">Active MSME · Tax Compliant</div>
                    </>
                  )}
                  {activeScanTab === 'linkedin' && (
                    <>
                      <div className="font-bold text-slate-900 text-[11px]">Profile Matched: 1,400+ Employees</div>
                      <div className="text-[10px] text-slate-500">Tech Stack: AWS, SAP, Node.js</div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>


      {/* CARD 03: SINGLE-PANE EXECUTIVE DASHBOARD */}
      <motion.div
        whileHover={{ y: -6, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="p-8 rounded-3xl bg-[#14161F] border border-[#2A2F3D] space-y-6 flex flex-col justify-between hover:border-[#E8C364]/60 hover:shadow-[0_0_35px_rgba(232,195,100,0.12)] transition-colors group"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#E8C364] uppercase tracking-wider">/ 03</span>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#E8C364]/10 text-[#E8C364] border border-[#E8C364]/30">
              Live Metrics
            </span>
          </div>

          <h3 className="text-2xl font-bold text-white font-heading group-hover:text-[#E8C364] transition-colors">
            Single-pane executive dashboard
          </h3>

          <p className="text-xs text-slate-300 leading-relaxed">
            Gain real-time clarity over daily revenue, active team tasks, and inventory thresholds without waiting for morning PDF reports.
          </p>

          {/* Interactive Metric Switcher Widget */}
          <div className="p-4 rounded-2xl bg-[#1A1D27] border border-[#2A2F3D] space-y-3">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 uppercase">
              <span>Select Telemetry View</span>
              <Activity className="w-3.5 h-3.5 text-[#E8C364]" />
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setActiveMetricTab('visibility')}
                className={`p-2 rounded-lg border text-center font-mono text-[10px] transition-all ${
                  activeMetricTab === 'visibility'
                    ? 'bg-[#E8C364] text-black font-bold border-[#E8C364]'
                    : 'bg-[#0D0E12] text-slate-300 border-[#2A2F3D]'
                }`}
              >
                100% Visibility
              </button>

              <button
                type="button"
                onClick={() => setActiveMetricTab('vitals')}
                className={`p-2 rounded-lg border text-center font-mono text-[10px] transition-all ${
                  activeMetricTab === 'vitals'
                    ? 'bg-[#E8C364] text-black font-bold border-[#E8C364]'
                    : 'bg-[#0D0E12] text-slate-300 border-[#2A2F3D]'
                }`}
              >
                Core Vitals
              </button>

              <button
                type="button"
                onClick={() => setActiveMetricTab('velocity')}
                className={`p-2 rounded-lg border text-center font-mono text-[10px] transition-all ${
                  activeMetricTab === 'velocity'
                    ? 'bg-[#E8C364] text-black font-bold border-[#E8C364]'
                    : 'bg-[#0D0E12] text-slate-300 border-[#2A2F3D]'
                }`}
              >
                Uptime 99.9%
              </button>
            </div>

            <div className="p-3 rounded-xl bg-[#0D0E12] border border-[#2A2F3D] text-xs space-y-1.5">
              {activeMetricTab === 'visibility' && (
                <div>
                  <div className="flex items-center justify-between text-[#E8C364] font-bold">
                    <span>Real-Time Visibility</span>
                    <span>100% Synced</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#2A2F3D] rounded-full overflow-hidden mt-1">
                    <div className="h-full bg-[#E8C364] rounded-full w-full animate-pulse" />
                  </div>
                </div>
              )}

              {activeMetricTab === 'vitals' && (
                <div>
                  <div className="flex items-center justify-between text-emerald-400 font-bold">
                    <span>Largest Contentful Paint</span>
                    <span>LCP &lt; 1.2s</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#2A2F3D] rounded-full overflow-hidden mt-1">
                    <div className="h-full bg-emerald-400 rounded-full w-[90%]" />
                  </div>
                </div>
              )}

              {activeMetricTab === 'velocity' && (
                <div>
                  <div className="flex items-center justify-between text-sky-400 font-bold">
                    <span>Cloud Pipeline SLA</span>
                    <span>99.95% Uptime</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#2A2F3D] rounded-full overflow-hidden mt-1">
                    <div className="h-full bg-sky-400 rounded-full w-[98%]" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>


      {/* CARD 04: AUTONOMOUS WHATSAPP & CRM */}
      <motion.div
        whileHover={{ y: -6, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="p-8 rounded-3xl bg-[#14161F] border border-[#2A2F3D] space-y-6 flex flex-col justify-between hover:border-[#E8C364]/60 hover:shadow-[0_0_35px_rgba(232,195,100,0.12)] transition-colors group"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#E8C364] uppercase tracking-wider">/ 04</span>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#E8C364]/10 text-[#E8C364] border border-[#E8C364]/30">
              WhatsApp AI
            </span>
          </div>

          <h3 className="text-2xl font-bold text-white font-heading group-hover:text-[#E8C364] transition-colors">
            Autonomous WhatsApp & CRM
          </h3>

          <p className="text-xs text-slate-300 leading-relaxed">
            Capture incoming customer inquiries from WhatsApp, tag lead sources, and assign to sales agents in under 45 seconds.
          </p>

          {/* Interactive WhatsApp Chat Simulator */}
          <div className="p-4 rounded-2xl bg-[#1A1D27] border border-[#2A2F3D] space-y-3">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 uppercase">
              <span>WhatsApp Bot Simulator</span>
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
            </div>

            <div className="space-y-2 text-xs">
              <AnimatePresence mode="wait">
                {chatState === 'idle' && (
                  <button
                    type="button"
                    onClick={handleTriggerChat}
                    className="w-full py-2.5 px-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold hover:bg-emerald-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Simulate Incoming WhatsApp Lead</span>
                  </button>
                )}

                {chatState === 'inquiry' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-xl bg-[#0D0E12] border border-[#2A2F3D] text-slate-200"
                  >
                    <span className="text-[10px] text-emerald-400 block font-mono">Incoming WhatsApp (9:03:12 AM):</span>
                    <div>"Hi, need pricing quote for 500 units of custom cloud hardware by Friday."</div>
                  </motion.div>
                )}

                {chatState === 'replied' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-2"
                  >
                    <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300">
                      <span className="text-[10px] text-emerald-400 block font-mono font-bold">Auto-Replied in 32 Seconds:</span>
                      <div>"Quote generated! PDF brochure & calendar booking link sent to your email."</div>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 px-1">
                      <span>✓ CRM Tagged: Enterprise Pro</span>
                      <button type="button" onClick={() => setChatState('idle')} className="text-[#E8C364] hover:underline">Reset Demo</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>


      {/* CARD 05: VOICE & PHONE AI ASSISTANT */}
      <motion.div
        whileHover={{ y: -6, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="p-8 rounded-3xl bg-[#14161F] border border-[#2A2F3D] space-y-6 flex flex-col justify-between hover:border-[#E8C364]/60 hover:shadow-[0_0_35px_rgba(232,195,100,0.12)] transition-colors group"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#E8C364] uppercase tracking-wider">/ 05</span>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#E8C364]/10 text-[#E8C364] border border-[#E8C364]/30">
              Voice AI
            </span>
          </div>

          <h3 className="text-2xl font-bold text-white font-heading group-hover:text-[#E8C364] transition-colors">
            Voice & Phone AI Assistant
          </h3>

          <p className="text-xs text-slate-300 leading-relaxed">
            Call your AI assistant from your car: "Send the follow-up, update the CRM, and offer times from my calendar." It handles it.
          </p>

          {/* Interactive Voice Spectrum Tester */}
          <div className="p-4 rounded-2xl bg-[#1A1D27] border border-[#2A2F3D] space-y-3 text-center">
            <button
              type="button"
              onClick={toggleVoice}
              className={`w-full py-2.5 px-4 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                isVoiceActive
                  ? 'bg-rose-950/80 text-rose-400 border-rose-500/40 animate-pulse'
                  : 'bg-[#E8C364]/10 text-[#E8C364] border-[#E8C364]/30 hover:bg-[#E8C364] hover:text-black'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>{isVoiceActive ? 'Voice Assistant Active...' : 'Tap to Test Voice Bot'}</span>
            </button>

            <div className="p-3 rounded-xl bg-[#0D0E12] border border-[#2A2F3D] text-xs min-h-[44px] flex items-center justify-center">
              {isVoiceActive ? (
                <div className="space-y-1">
                  <div className="flex justify-center items-center gap-1.5 h-4">
                    <span className="w-1.5 bg-[#E8C364] h-3 animate-bounce" />
                    <span className="w-1.5 bg-[#E8C364] h-5 animate-bounce delay-75" />
                    <span className="w-1.5 bg-[#E8C364] h-4 animate-bounce delay-150" />
                    <span className="w-1.5 bg-[#E8C364] h-6 animate-bounce delay-100" />
                    <span className="w-1.5 bg-[#E8C364] h-3 animate-bounce delay-200" />
                  </div>
                  <div className="text-[11px] text-slate-300 font-mono">"Understood. Follow-up email sent and calendar updated."</div>
                </div>
              ) : (
                <div className="text-[11px] text-slate-500 font-mono">Click button above to trigger voice recognition simulation</div>
              )}
            </div>
          </div>
        </div>
      </motion.div>


      {/* CARD 06: INTELLIGENCE TRAINED ON YOUR DATA (DARK SLATE CONTRAST) */}
      <motion.div
        whileHover={{ y: -6, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="p-8 rounded-3xl bg-[#0F172A] border border-[#38BDF8]/40 text-white space-y-6 flex flex-col justify-between shadow-2xl group"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#38BDF8] uppercase tracking-wider">/ 06</span>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/30">
              Self-Learning AI
            </span>
          </div>

          <h3 className="text-2xl font-bold font-heading group-hover:text-[#38BDF8] transition-colors">
            Intelligence trained on your data
          </h3>

          <p className="text-xs text-slate-300 leading-relaxed">
            Not generic AI. Revenue intelligence that learns from your actual deals, your actual wins, your actual buyers — getting sharper every month.
          </p>

          {/* Interactive AI Month Timeline Progression */}
          <div className="p-4 rounded-2xl bg-[#1E293B]/80 border border-[#38BDF8]/20 space-y-3">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 uppercase">
              <span>Select Learning Horizon</span>
              <Brain className="w-3.5 h-3.5 text-[#38BDF8]" />
            </div>

            <div className="grid grid-cols-3 gap-2 text-[10px]">
              <button
                type="button"
                onClick={() => setSelectedMonth(1)}
                className={`py-2 rounded-lg font-bold border transition-all ${
                  selectedMonth === 1
                    ? 'bg-[#38BDF8] text-black border-[#38BDF8]'
                    : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                Month 1: Learns
              </button>

              <button
                type="button"
                onClick={() => setSelectedMonth(3)}
                className={`py-2 rounded-lg font-bold border transition-all ${
                  selectedMonth === 3
                    ? 'bg-[#38BDF8] text-black border-[#38BDF8]'
                    : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                Month 3: Adapts
              </button>

              <button
                type="button"
                onClick={() => setSelectedMonth(6)}
                className={`py-2 rounded-lg font-bold border transition-all ${
                  selectedMonth === 6
                    ? 'bg-[#38BDF8] text-black border-[#38BDF8]'
                    : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                Month 6: Predicts
              </button>
            </div>

            <div className="p-3 rounded-xl bg-[#0F172A] border border-[#38BDF8]/20 text-xs space-y-1.5">
              <div className="flex items-center justify-between text-[#38BDF8] font-bold font-mono">
                <span>Model Precision Score</span>
                <span>{selectedMonth === 1 ? '70% Accuracy' : selectedMonth === 3 ? '92% Accuracy' : '99.4% Precision'}</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-[#38BDF8] rounded-full transition-all duration-500"
                  style={{ width: `${selectedMonth === 1 ? 70 : selectedMonth === 3 ? 92 : 99.4}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

    </div>
  );
};

export default InteractiveFeatureGrid;
