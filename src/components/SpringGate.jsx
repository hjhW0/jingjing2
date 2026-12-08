import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Backspace, LockSimple, LockSimpleOpen } from '@phosphor-icons/react';
import { COUPLE } from '../data/couple';

const KEYPAD = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'del'];

export default function SpringGate({ onUnlock }) {
  const [digits, setDigits] = useState('');
  const [status, setStatus] = useState('idle'); // idle | error | success
  const timerRef = useRef(null);

  const targetLength = COUPLE.password.length;

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingTimer, [clearPendingTimer]);

  // 独立监听位数达标后的校验，避免在 setState updater 内写副作用
  useEffect(() => {
    if (digits.length !== targetLength || status === 'success') return;

    clearPendingTimer();
    if (digits === COUPLE.password) {
      setStatus('success');
      timerRef.current = window.setTimeout(() => {
        onUnlock();
      }, 400);
    } else {
      setStatus('error');
      timerRef.current = window.setTimeout(() => {
        setDigits('');
        setStatus('idle');
      }, 520);
    }
  }, [clearPendingTimer, digits, onUnlock, status, targetLength]);

  const handleInput = useCallback(
    (char) => {
      if (status === 'success') return;
      if (status === 'error') {
        clearPendingTimer();
        setStatus('idle');
        setDigits(char);
        return;
      }
      setDigits((prev) => (prev.length >= targetLength ? prev : prev + char));
    },
    [clearPendingTimer, status, targetLength]
  );

  const handleBackspace = useCallback(() => {
    if (status === 'success') return;
    clearPendingTimer();
    setStatus('idle');
    setDigits((prev) => prev.slice(0, -1));
  }, [clearPendingTimer, status]);

  const handleClear = useCallback(() => {
    if (status === 'success') return;
    clearPendingTimer();
    setStatus('idle');
    setDigits('');
  }, [clearPendingTimer, status]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleInput(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleClear();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleBackspace, handleClear, handleInput]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } }}
      className="min-h-[100dvh] w-full bg-[var(--bg-canvas)] flex items-center justify-center px-5 py-10"
    >
      <div className="w-full max-w-[390px] bg-white border border-[var(--line-subtle)] rounded-[10px] px-6 py-8 sm:px-8 sm:py-9">
        {/* 顶部素雅画册护封标识 */}
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-2 font-medium text-[var(--ink-primary)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            {COUPLE.brandMark}
          </span>
          <span className="font-mono tabular-nums text-[var(--ink-muted)]">
            {COUPLE.startDateLabel}
          </span>
        </div>

        {/* 标题与状态 */}
        <div className="mt-7">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)]">
            {status === 'success' ? (
              <LockSimpleOpen size={15} weight="regular" />
            ) : (
              <LockSimple size={15} weight="regular" />
            )}
            <span>{status === 'success' ? '正在翻开画册…' : '私密纪念画册'}</span>
          </div>

          <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            输入密码，翻开这一册
          </h1>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
            提示：{COUPLE.passwordHint}
          </p>
        </div>

        {/* 6 位密码框 */}
        <motion.div
          animate={status === 'error' ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
          transition={{ duration: 0.36 }}
          className="mt-6 grid grid-cols-6 gap-2"
          aria-label="六位纪念密码输入位"
        >
          {Array.from({ length: targetLength }).map((_, idx) => {
            const filled = idx < digits.length;
            const isCurrent = idx === digits.length && status !== 'success';
            return (
              <div
                key={idx}
                className={`h-11 rounded-[6px] border flex items-center justify-center font-mono text-lg tabular-nums transition-colors ${
                  status === 'error'
                    ? 'border-[var(--seal)] bg-[var(--seal-soft)] text-[var(--seal)]'
                    : status === 'success'
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : isCurrent
                    ? 'border-[var(--accent)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
                    : filled
                    ? 'border-[var(--line-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
                    : 'border-[var(--line-subtle)] bg-[var(--bg-canvas)]/60 text-[var(--ink-muted)]'
                }`}
              >
                {filled ? '•' : ''}
              </div>
            );
          })}
        </motion.div>

        <div className="h-5 mt-2 flex items-center">
          {status === 'error' && (
            <p className="text-xs text-[var(--seal)] font-medium">
              密码不对哦，再想想我们在一起的那一天
            </p>
          )}
        </div>

        {/* 4x3 数字键盘 */}
        <div className="mt-2 grid grid-cols-3 gap-2.5">
          {KEYPAD.map((key) => {
            if (key === 'clear') {
              return (
                <button
                  key="clear"
                  type="button"
                  data-key="clear"
                  onClick={handleClear}
                  className="h-12 rounded-[6px] border border-[var(--line-subtle)] bg-[var(--bg-canvas)]/70 hover:bg-[var(--bg-tint)] active:scale-[0.98] transition text-xs font-medium text-[var(--ink-secondary)]"
                >
                  清空
                </button>
              );
            }
            if (key === 'del') {
              return (
                <button
                  key="del"
                  type="button"
                  data-key="del"
                  onClick={handleBackspace}
                  aria-label="删除一位"
                  className="h-12 rounded-[6px] border border-[var(--line-subtle)] bg-[var(--bg-canvas)]/70 hover:bg-[var(--bg-tint)] active:scale-[0.98] transition flex items-center justify-center text-[var(--ink-secondary)]"
                >
                  <Backspace size={20} weight="regular" />
                </button>
              );
            }
            return (
              <button
                key={key}
                type="button"
                data-key={key}
                onClick={() => handleInput(key)}
                className="h-12 rounded-[6px] border border-[var(--line-subtle)] bg-white hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98] transition font-mono text-base font-medium tabular-nums text-[var(--ink-primary)]"
              >
                {key}
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-center text-xs text-[var(--ink-muted)]">
          电脑端也可直接使用键盘数字键输入
        </p>
      </div>
    </motion.div>
  );
}
