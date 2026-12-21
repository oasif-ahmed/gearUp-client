'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import './TimeWheel.css';

const wrap = (n: number, count: number) => ((n % count) + count) % count;
const pad = (n: number) => String(n).padStart(2, '0');
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(n, max));

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface DateWheelProps {
  value?: string;
  defaultValue?: string;
  onChange?: (date: string) => void;
  minYear?: number;
  maxYear?: number;
  rowHeight?: number;
  visibleRows?: number;
  fontSize?: number;
  inertia?: number;
  settle?: number;
  surfaceColor?: string;
  selectionColor?: string;
  inkColor?: string;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

export default function DateWheel({
  value,
  defaultValue,
  onChange,
  minYear = new Date().getFullYear(),
  maxYear = new Date().getFullYear() + 3,
  rowHeight = 34,
  visibleRows = 3,
  fontSize = 16,
  inertia = 0.15,
  settle = 0.32,
  surfaceColor = 'var(--fog)',
  selectionColor = 'var(--card)',
  inkColor = 'var(--foreground)',
  disabled = false,
  ariaLabel = 'Date',
  className = '',
}: DateWheelProps) {
  const today = new Date();
  const fallback = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  const [local, setLocal] = useState(defaultValue || fallback);

  const raw = value || local || fallback;
  const parts = raw.split('-').map(Number);
  const year = clamp(parts[0] || today.getFullYear(), minYear, maxYear);
  const month = clamp((parts[1] || today.getMonth() + 1) - 1, 0, 11);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const day = clamp(parts[2] || today.getDate(), 1, daysInMonth);

  const yearCount = Math.max(1, maxYear - minYear + 1);
  const wheel = { height: clamp(rowHeight, 28, 72), rows: visibleRows, inertia, settle, disabled };

  const change = (y: number, m: number, d: number) => {
    const maxD = new Date(y, m + 1, 0).getDate();
    const clampedD = clamp(d, 1, maxD);
    const next = `${y}-${pad(m + 1)}-${pad(clampedD)}`;
    if (value === undefined) setLocal(next);
    onChange?.(next);
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`time-wheel ${className}`}
      style={{
        height: wheel.height * visibleRows + 12,
        width: '100%',
        background: surfaceColor,
        color: inkColor,
        fontSize,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <div className="tw-selection" style={{ height: wheel.height, background: selectionColor }} />
      <Wheel
        {...wheel}
        label="Day"
        count={daysInMonth}
        index={day - 1}
        text={(i) => pad(i + 1)}
        change={(i) => change(year, month, i + 1)}
      />
      <Wheel
        {...wheel}
        label="Month"
        count={12}
        index={month}
        text={(i) => MONTHS[i]}
        change={(i) => change(year, i, day)}
      />
      <Wheel
        {...wheel}
        label="Year"
        count={yearCount}
        index={year - minYear}
        text={(i) => String(minYear + i)}
        change={(i) => change(minYear + i, month, day)}
        bounded
      />
    </div>
  );
}

interface WheelProps {
  label: string;
  index: number;
  count: number;
  text: (i: number) => string;
  change: (i: number) => void;
  rows: number;
  height: number;
  inertia: number;
  settle: number;
  disabled: boolean;
  bounded?: boolean;
}

function Wheel({
  label,
  index,
  count,
  text,
  change,
  rows,
  height,
  inertia,
  settle,
  disabled,
  bounded = false,
}: WheelProps) {
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const position = useMotionValue(index);
  const [center, setCenter] = useState(index);
  const drag = useRef<{
    id: number;
    start: number;
    last: number;
    from: number;
    at: number;
    velocity: number;
  } | null>(null);
  const wheelDelta = useRef(0);
  const wheelAt = useRef(0);

  useMotionValueEvent(position, 'change', (v) => setCenter(Math.round(v)));

  const valid = (n: number) => (bounded ? clamp(n, 0, count - 1) : wrap(n, count));
  const target = useCallback(
    (n: number) => (bounded ? n : position.get() + wrap(n - position.get() + count / 2, count) - count / 2),
    [bounded, count, position]
  );
  const snap = useCallback(
    (n: number) => {
      if (reduced || settle <= 0) position.jump(n);
      else animate(position, n, { type: 'spring', duration: settle, bounce: 0.14 });
    },
    [position, reduced, settle]
  );

  useLayoutEffect(() => {
    if (disabled) drag.current = null;
    if (!drag.current) snap(target(index));
  }, [index, target, snap, disabled]);

  const choose = (n: number) => {
    const next = valid(Math.round(n));
    if (next !== index) change(next);
    snap(target(index));
  };

  useEffect(() => {
    const el = root.current;
    if (!el || disabled) return;
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || !e.deltaY || drag.current) return;
      e.preventDefault();
      if (e.timeStamp - wheelAt.current > 130) wheelDelta.current = 0;
      wheelAt.current = e.timeStamp;
      wheelDelta.current += e.deltaY * (e.deltaMode === 0 ? 1 : height);
      if (Math.abs(wheelDelta.current) >= height * 0.65) {
        choose(index + Math.sign(wheelDelta.current));
        wheelDelta.current = 0;
      }
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  });

  const keyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const steps: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowUp: index - 1,
      PageDown: index + 5,
      PageUp: index - 5,
      Home: 0,
      End: count - 1,
    };
    if (!Object.prototype.hasOwnProperty.call(steps, e.key)) return;
    e.preventDefault();
    drag.current = null;
    choose(steps[e.key]);
  };

  const end = (e: React.PointerEvent<HTMLDivElement>, cancel = false) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    if (cancel || disabled) {
      snap(target(index));
      return;
    }
    if (Math.abs(d.start - e.clientY) < 4) {
      const rect = e.currentTarget.getBoundingClientRect();
      const offset = ((e.clientY - rect.top - rect.height / 2) / rect.height) * rows;
      choose(d.from + offset);
    } else {
      const carry =
        reduced || e.timeStamp - d.at > 85
          ? 0
          : clamp(d.velocity * inertia, -Math.min(count / 2 - 0.1, 7), Math.min(count / 2 - 0.1, 7));
      choose(position.get() + carry);
    }
  };

  return (
    <div
      className="tw-column"
      role="spinbutton"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={count - 1}
      aria-valuenow={index}
      aria-valuetext={text(index)}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      ref={root}
      onKeyDown={keyDown}
      onPointerDown={(e) => {
        if (disabled || !e.isPrimary || e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        position.stop();
        drag.current = {
          id: e.pointerId,
          start: e.clientY,
          last: e.clientY,
          from: position.get(),
          at: e.timeStamp,
          velocity: 0,
        };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d || disabled || d.id !== e.pointerId) return;
        const pitch = e.currentTarget.getBoundingClientRect().height / rows;
        const next = d.from + (d.start - e.clientY) / pitch;
        const interval = Math.max(8, e.timeStamp - d.at);
        const speed = (((d.last - e.clientY) / pitch) * 1000) / interval;
        d.velocity = interval > 90 ? 0 : d.velocity * 0.45 + speed * 0.55;
        d.at = e.timeStamp;
        d.last = e.clientY;
        position.set(bounded ? clamp(next, -0.18, count - 0.82) : next);
      }}
      onPointerUp={(e) => end(e)}
      onLostPointerCapture={(e) => end(e, true)}
    >
      {Array.from({ length: rows + 4 }, (_, i) => {
        const slot = center + i - Math.floor(rows / 2) - 2;
        if (bounded && (slot < 0 || slot >= count)) return null;
        return <Tick key={slot} slot={slot} position={position} rows={rows} height={height} text={text(valid(slot))} />;
      })}
    </div>
  );
}

function Tick({
  position,
  slot,
  rows,
  height,
  text,
}: {
  position: MotionValue<number>;
  slot: number;
  rows: number;
  height: number;
  text: string;
}) {
  const transform = useTransform(() => {
    const angle = clamp((slot - position.get()) / (rows * 0.49), -1.6, 1.6);
    return `translateY(${Math.sin(angle) * height * rows * 0.49}px) scale(${0.81 + 0.19 * Math.cos(angle)}) rotateX(${-angle * 47}deg)`;
  });
  const opacity = useTransform(() =>
    Math.pow(Math.max(0, 1 - Math.abs(slot - position.get()) / (rows / 2 + 0.4)), 1.6)
  );
  return (
    <motion.span aria-hidden="true" className="tw-digit" style={{ height, marginTop: -height / 2, transform, opacity }}>
      {text}
    </motion.span>
  );
}
