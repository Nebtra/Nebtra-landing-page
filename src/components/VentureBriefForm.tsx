import React, { useEffect, useRef, useState } from 'react';
import { BRAND } from '../data/content';
import { IconArrowUpRight, IconCheck, IconCopy } from './Icons';
import Reveal from './Reveal';

export type ModelChoice = 'Shared Revenue' | 'Fixed Build' | 'Not Sure Yet';
type ProjectTrack = 'Custom Web App' | 'AI Tool / LLM System' | 'Full Venture';
type TimelineChoice = 'Immediate (2–4 wks)' | 'Next 1–2 Months' | 'Exploratory';
type SubmitStage = 'idle' | 'packaging' | 'ready';
type FieldKey = 'name' | 'email' | 'summary';

interface VentureBriefFormProps {
  preferredModel: ModelChoice;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const VentureBriefForm: React.FC<VentureBriefFormProps> = ({
  preferredModel,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState<ProjectTrack>('Custom Web App');
  const [model, setModel] = useState<ModelChoice>(preferredModel);
  const [timeline, setTimeline] = useState<TimelineChoice>('Immediate (2–4 wks)');
  const [summary, setSummary] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [invalidField, setInvalidField] = useState<FieldKey | null>(null);
  const [shakeTick, setShakeTick] = useState(0);
  const [submitStage, setSubmitStage] = useState<SubmitStage>('idle');
  const [briefText, setBriefText] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const stageTimersRef = useRef<number[]>([]);

  useEffect(() => {
    setModel(preferredModel);
  }, [preferredModel]);

  useEffect(() => {
    return () => {
      stageTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const emailValid = EMAIL_RE.test(email.trim());

  const buildBrief = () => {
    const date = new Date().toISOString().slice(0, 10);
    return [
      `NEBTRA VENTURE BRIEF — ${date}`,
      `From: ${name.trim()} (${email.trim()})`,
      `Track: ${track}`,
      `Model: ${model}`,
      `Timeline: ${timeline}`,
      ``,
      summary.trim(),
    ].join('\n');
  };

  const mailtoHref = (body: string) => {
    const subject = encodeURIComponent(
      `New Venture Brief: ${track} (${name.trim() || 'Founder'})`
    );
    return `mailto:${BRAND.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  const triggerFieldError = (field: FieldKey, message: string) => {
    setInvalidField(field);
    setError(message);
    setShakeTick((n) => n + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitStage !== 'idle') return;

    if (!name.trim()) {
      triggerFieldError('name', 'Please add your name or company.');
      return;
    }
    if (!emailValid) {
      triggerFieldError('email', 'Please enter a valid work email (e.g. alex@company.com).');
      return;
    }
    if (summary.trim().length < 20) {
      triggerFieldError('summary', 'Share a quick summary of your idea (at least 20 characters).');
      return;
    }

    setError(null);
    setInvalidField(null);
    const packaged = buildBrief();

    // UberDesigner Feedback Patterns — tactile progress button sequence
    setSubmitStage('packaging');
    const t1 = window.setTimeout(() => {
      setSubmitStage('ready');
      const t2 = window.setTimeout(() => {
        setBriefText(packaged);
        setSubmitStage('idle');
      }, 420);
      stageTimersRef.current.push(t2);
    }, 460);
    stageTimersRef.current.push(t1);
  };

  const copyText = async (text: string, setFlag: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setFlag(true);
      window.setTimeout(() => setFlag(false), 2100);
    } catch {
      setFlag(false);
    }
  };

  return (
    <section
      className="studio-section"
      id="brief"
      aria-labelledby="brief-heading"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div className="container">
        <Reveal>
          <div className="brief-grid">
            <div>
              <p className="eyebrow-label">Start a Conversation</p>
              <h2 className="section-heading" id="brief-heading">
                Have an idea worth building?
              </h2>
              <p className="section-copy" style={{ marginTop: 20 }}>
                Tell us what you are imagining. No sales reps or scripted calls — you hear directly from the engineers who will architect and ship your first release within 24 hours.
              </p>

              {/* UberDesigner Feedback Patterns — Copy pill with flash + floating tooltip */}
              <div className="email-pill-card" data-copied={copiedEmail}>
                <span className="mono" style={{ fontSize: '14px', fontWeight: 600 }}>
                  {BRAND.email}
                </span>
                <div className="copy-feedback-anchor">
                  <span className="copy-float-tip" data-show={copiedEmail} aria-hidden="true">
                    Copied
                  </span>
                  <button
                    type="button"
                    className="cta-pill cta-ghost cta-compact copy-pill-btn"
                    data-copied={copiedEmail}
                    onClick={() => copyText(BRAND.email, setCopiedEmail)}
                    aria-label="Copy hello@nebtra.tech"
                  >
                    {copiedEmail ? <IconCheck size={14} /> : <IconCopy size={14} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="brief-card">
              {briefText ? (
                <div style={{ display: 'grid', gap: 20 }} role="status" aria-live="polite">
                  <div>
                    <p className="eyebrow-label" style={{ marginBottom: 6 }}>
                      Ready to Send
                    </p>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '28px',
                        fontWeight: 700,
                        letterSpacing: '-0.03em',
                        margin: 0,
                      }}
                    >
                      Your brief is packaged.
                    </h3>
                    <p style={{ margin: '8px 0 0', color: 'var(--ink-muted)', fontSize: '15px' }}>
                      Launch your email app with everything pre-filled or copy the summary directly.
                    </p>
                  </div>

                  <pre className="brief-confirm-pre">{briefText}</pre>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                      <a href={mailtoHref(briefText)} className="cta-pill cta-coral">
                        <span>Send via Email</span>
                        <IconArrowUpRight size={15} />
                      </a>
                      <div className="copy-feedback-anchor">
                        <span className="copy-float-tip" data-show={copiedBrief} aria-hidden="true">
                          Copied
                        </span>
                        <button
                          type="button"
                          className="cta-pill cta-ghost copy-pill-btn"
                          data-copied={copiedBrief}
                          onClick={() => copyText(briefText, setCopiedBrief)}
                        >
                          {copiedBrief ? <IconCheck size={14} /> : <IconCopy size={14} />}
                          <span>{copiedBrief ? 'Copied' : 'Copy Brief'}</span>
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="cta-pill cta-ghost cta-compact"
                      onClick={() => setBriefText(null)}
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-grid">
                    <div
                      key={`name-${invalidField === 'name' ? shakeTick : 0}`}
                      className={`field-group${invalidField === 'name' ? ' is-invalid is-shaking' : ''}`}
                    >
                      <label htmlFor="brief-name" className="field-label">
                        Your Name *
                      </label>
                      <div className="field-input-wrap">
                        <input
                          id="brief-name"
                          type="text"
                          className="field-control"
                          placeholder="Alex Mercer"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (invalidField === 'name') {
                              setInvalidField(null);
                              setError(null);
                            }
                          }}
                          required
                        />
                        {name.trim().length >= 2 && (
                          <span className="field-valid-badge" aria-hidden="true">
                            <IconCheck size={12} />
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      key={`email-${invalidField === 'email' ? shakeTick : 0}`}
                      className={`field-group${invalidField === 'email' ? ' is-invalid is-shaking' : ''}`}
                    >
                      <label htmlFor="brief-email" className="field-label">
                        Work Email *
                      </label>
                      <div className="field-input-wrap">
                        <input
                          id="brief-email"
                          type="email"
                          className="field-control"
                          placeholder="alex@company.com"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (invalidField === 'email') {
                              setInvalidField(null);
                              setError(null);
                            }
                          }}
                          required
                        />
                        {emailValid && (
                          <span className="field-valid-badge" aria-hidden="true">
                            <IconCheck size={12} />
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="field-group field-full">
                      <span className="field-label">What are we building?</span>
                      <div className="chip-group" role="group" aria-label="Project track">
                        {(
                          ['Custom Web App', 'AI Tool / LLM System', 'Full Venture'] as ProjectTrack[]
                        ).map((item) => (
                          <button
                            key={item}
                            type="button"
                            className="select-chip"
                            aria-pressed={track === item}
                            onClick={() => setTrack(item)}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="field-group">
                      <label htmlFor="brief-model" className="field-label">
                        Partnership Model
                      </label>
                      <select
                        id="brief-model"
                        className="field-control"
                        value={model}
                        onChange={(e) => setModel(e.target.value as ModelChoice)}
                      >
                        <option value="Shared Revenue">Shared Venture (Revenue Share)</option>
                        <option value="Fixed Build">Fixed Sprint (100% IP)</option>
                        <option value="Not Sure Yet">Not Sure Yet</option>
                      </select>
                    </div>

                    <div className="field-group">
                      <label htmlFor="brief-timeline" className="field-label">
                        Target Timeline
                      </label>
                      <select
                        id="brief-timeline"
                        className="field-control"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value as TimelineChoice)}
                      >
                        <option value="Immediate (2–4 wks)">Immediate (2–4 weeks)</option>
                        <option value="Next 1–2 Months">Next 1–2 Months</option>
                        <option value="Exploratory">Exploratory</option>
                      </select>
                    </div>

                    <div
                      key={`summary-${invalidField === 'summary' ? shakeTick : 0}`}
                      className={`field-group field-full${invalidField === 'summary' ? ' is-invalid is-shaking' : ''}`}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                        <label htmlFor="brief-summary" className="field-label">
                          Tell us about your idea *
                        </label>
                        <span
                          className="brief-char-count"
                          data-ready={summary.trim().length >= 20}
                        >
                          {summary.trim().length >= 20
                            ? `${summary.trim().length} chars · Ready`
                            : `${summary.trim().length} / 20 min`}
                        </span>
                      </div>
                      <textarea
                        id="brief-summary"
                        className="field-control"
                        placeholder="Who is it for, what problem does it solve, and what does a great v1 look like?"
                        value={summary}
                        onChange={(e) => {
                          setSummary(e.target.value);
                          if (invalidField === 'summary') {
                            setInvalidField(null);
                            setError(null);
                          }
                        }}
                        required
                      />
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="brief-error-banner"
                    >
                      {error}
                    </p>
                  )}

                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14, marginTop: 24 }}>
                    <button
                      type="submit"
                      className={`cta-pill cta-primary progress-submit-btn is-${submitStage}`}
                      disabled={submitStage !== 'idle'}
                    >
                      {submitStage === 'packaging' && (
                        <>
                          <span className="btn-spinner" aria-hidden="true" />
                          <span>Packaging Brief…</span>
                        </>
                      )}
                      {submitStage === 'ready' && (
                        <>
                          <IconCheck size={15} />
                          <span>Brief Packaged</span>
                        </>
                      )}
                      {submitStage === 'idle' && (
                        <>
                          <span>Prepare Venture Brief</span>
                          <span className="cta-arrow">
                            <IconArrowUpRight size={15} />
                          </span>
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:${BRAND.email}?subject=${encodeURIComponent('New Nebtra Venture Inquiry')}`}
                      style={{ fontSize: '13.5px', color: 'var(--ink-muted)' }}
                    >
                      or email directly ↗
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
