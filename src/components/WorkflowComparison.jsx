import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Layers, Workflow } from 'lucide-react';

const WORKFLOW_CASES = [
  {
    id: 'bajrang',
    tabLabel: '01 / Restaurant Ops',
    projectName: 'Bajrang QR Ordering',
    slug: 'bajrang-qr-ordering',
    status: 'Prototype',
    manual: {
      headline: 'Paper slips & verbal order handoffs',
      steps: [
        {
          stage: 'Order Capture',
          detail: 'Waiter writes table items by hand during rush hours; language mismatches slow down selection.',
        },
        {
          stage: 'Kitchen Sync',
          detail: 'Physical slips walked to the kitchen with no live queue status for floor staff or diners.',
        },
        {
          stage: 'Closing & Records',
          detail: 'Bills, customer feedback, and daily totals reconciled manually across separate notebooks.',
        },
      ],
    },
    automated: {
      headline: 'SSE-synced 4-role system & webhook pipeline',
      steps: [
        {
          stage: 'Multilingual QR Menu',
          detail: 'Guests scan /table/[code] in English, Gujarati, or Hindi and submit orders directly.',
          tag: '/table/[code]',
        },
        {
          stage: 'Real-Time KDS & Waiter Bus',
          detail: 'Server-Sent Events (SSE) stream order status to /kitchen and /waiter without page reloads.',
          tag: 'SSE Live Sync',
        },
        {
          stage: 'Webhooks & 7-Sheet Export',
          detail: 'Make.com & n8n webhooks fire on order/payment events alongside one-click .xlsx & PDF bills.',
          tag: 'Make / n8n + .xlsx',
        },
      ],
    },
  },
  {
    id: 'jeel-surfaces',
    tabLabel: '02 / Client Enquiries',
    projectName: 'Jeel Elegant Surfaces',
    slug: 'jeel-elegant-surfaces',
    status: 'Live',
    manual: {
      headline: 'Unstructured phone enquiries without scope',
      steps: [
        {
          stage: 'Product Discovery',
          detail: 'Customers call asking about wooden, SPC, or gym rubber flooring without visual comparison.',
        },
        {
          stage: 'Budget Clarification',
          detail: 'Repeated manual explanations of installation labour rates vs. material supply.',
        },
        {
          stage: 'Lead Intake',
          detail: 'Incomplete enquiry messages missing square footage, city, or surface type.',
        },
      ],
    },
    automated: {
      headline: 'Interactive visualizer, estimator & structured handoff',
      steps: [
        {
          stage: 'Surface Visualizer',
          detail: 'Visitors inspect textures and specs across 8 flooring & interior surface categories online.',
          tag: '8 Categories',
        },
        {
          stage: 'Installation Cost Estimator',
          detail: 'Calculates transparent labour-only budget ranges from chosen surface type and sq. ft.',
          tag: 'Live Estimator',
        },
        {
          stage: 'Pre-Filled WhatsApp Lead',
          detail: 'Routes structured consultation details directly to the business team on mobile or desktop.',
          tag: 'WhatsApp Flow',
        },
      ],
    },
  },
  {
    id: 'hydrafit',
    tabLabel: '03 / Gym Operations',
    projectName: 'HydraFit Gym OS',
    slug: 'hydrafit-gym-os',
    status: 'Prototype',
    manual: {
      headline: 'Disconnected attendance & renewal registers',
      steps: [
        {
          stage: 'Daily Check-Ins',
          detail: 'Front-desk sign-in sheets make active vs. expired membership verification slow at peak hours.',
        },
        {
          stage: 'Trainer & Plan Tracking',
          detail: 'Member plans and trainer assignments stored in separate files across reception shifts.',
        },
        {
          stage: 'Fee Renewals',
          detail: 'Upcoming expiries and payment receipts tracked manually with missed follow-ups.',
        },
      ],
    },
    automated: {
      headline: 'Role-scoped portal, QR check-in & renewal queue',
      steps: [
        {
          stage: 'QR Attendance Check-In',
          detail: 'Dedicated /checkin route logs daily visits against active member profiles automatically.',
          tag: '/checkin QR',
        },
        {
          stage: 'Role-Scoped Modules',
          detail: 'Navigation and API endpoints adapt cleanly across Owner, Reception, Trainer, and Member roles.',
          tag: '4-Role RBAC',
        },
        {
          stage: 'Renewals & Receipt Ledger',
          detail: 'Centralized renewal queue paired with payment logging and printable receipt modals.',
          tag: 'Payment Ledger',
        },
      ],
    },
  },
];

export function WorkflowComparison() {
  const [selectedCaseId, setSelectedCaseId] = useState(WORKFLOW_CASES[0].id);
  const [mode, setMode] = useState('automated');

  const activeCase =
    WORKFLOW_CASES.find((item) => item.id === selectedCaseId) || WORKFLOW_CASES[0];
  const isAutomated = mode === 'automated';
  const activeFlow = isAutomated ? activeCase.automated : activeCase.manual;

  return (
    <div className="mt-10 border border-[#F5F6F0]/12 bg-[#10141C] corner-chamfer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-5 border-b border-[#F5F6F0]/10 p-5 sm:p-6 lg:flex-row lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#777CFF]">
            <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Systems Thinking · Before → After</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F6F0]">
            Manual Process vs. Engineered Workflow
          </h3>
          <p className="mt-1 text-sm text-[#9CA4AD]">
            Toggle between the operational bottleneck and the implemented software flow across verified builds.
          </p>
        </div>

        {/* Mode Switcher */}
        <div
          role="group"
          aria-label="Compare manual process and automated system"
          className="inline-flex self-start border border-[#F5F6F0]/15 bg-[#090B0F] p-1 lg:self-auto"
        >
          <button
            type="button"
            aria-pressed={!isAutomated}
            onClick={() => setMode('manual')}
            className={`px-3.5 py-2 font-mono-tech text-xs uppercase tracking-[0.08em] transition-colors ${
              !isAutomated
                ? 'bg-[#F5F6F0] font-semibold text-[#090B0F]'
                : 'text-[#9CA4AD] hover:text-[#F5F6F0]'
            }`}
          >
            Before · Manual
          </button>
          <button
            type="button"
            aria-pressed={isAutomated}
            onClick={() => setMode('automated')}
            className={`px-3.5 py-2 font-mono-tech text-xs uppercase tracking-[0.08em] transition-colors ${
              isAutomated
                ? 'bg-[#C4F56D] font-semibold text-[#090B0F]'
                : 'text-[#9CA4AD] hover:text-[#F5F6F0]'
            }`}
          >
            After · Automated
          </button>
        </div>
      </div>

      {/* Case Selector Tabs */}
      <div
        role="tablist"
        aria-label="Select project workflow example"
        className="flex flex-wrap gap-2 border-b border-[#F5F6F0]/10 bg-[#090B0F]/60 px-5 py-3.5 sm:px-6"
      >
        {WORKFLOW_CASES.map((item) => {
          const isSelected = item.id === activeCase.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCaseId(item.id)}
              className={`border px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.08em] transition-colors ${
                isSelected
                  ? 'border-[#777CFF] bg-[#777CFF]/15 font-semibold text-[#F5F6F0]'
                  : 'border-[#F5F6F0]/12 bg-[#10141C] text-[#9CA4AD] hover:border-[#F5F6F0]/30 hover:text-[#F5F6F0]'
              }`}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Flow Content */}
      <div className="p-5 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCase.id}-${mode}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] ${
                    isAutomated
                      ? 'border-[#C4F56D]/45 bg-[#C4F56D]/10 text-[#C4F56D]'
                      : 'border-[#F5F6F0]/20 bg-[#090B0F] text-[#9CA4AD]'
                  }`}
                >
                  <Layers className="h-3 w-3" aria-hidden="true" />
                  {isAutomated ? 'Engineered System' : 'Manual Bottleneck'}
                </span>
                <span className="font-display text-lg font-bold text-[#F5F6F0]">
                  {activeFlow.headline}
                </span>
              </div>

              <Link
                to={`/work/${activeCase.slug}`}
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#C4F56D] transition-colors hover:text-[#F5F6F0]"
              >
                <span>Inspect {activeCase.projectName}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* 3-Stage Flow Cards */}
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {activeFlow.steps.map((step, index) => (
                <div
                  key={step.stage}
                  className={`relative flex flex-col justify-between border p-4 sm:p-5 ${
                    isAutomated
                      ? 'border-[#C4F56D]/30 bg-[#090B0F]'
                      : 'border-[#F5F6F0]/12 bg-[#090B0F]/70'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-tech text-[11px] uppercase tracking-[0.12em] ${
                          isAutomated ? 'text-[#C4F56D]' : 'text-[#6C7582]'
                        }`}
                      >
                        Step 0{index + 1}
                      </span>
                      {step.tag && (
                        <span className="border border-[#777CFF]/35 bg-[#777CFF]/12 px-2 py-0.5 font-mono-tech text-[10px] text-[#AEB2FF]">
                          {step.tag}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-2.5 font-display text-base font-bold text-[#F5F6F0]">
                      {step.stage}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#9CA4AD] sm:text-sm">
                      {step.detail}
                    </p>
                  </div>

                  {index < activeFlow.steps.length - 1 && (
                    <div className="mt-4 hidden items-center justify-end text-[#6C7582] md:flex">
                      <ArrowRight
                        className={`h-3.5 w-3.5 ${isAutomated ? 'text-[#C4F56D]/70' : ''}`}
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
