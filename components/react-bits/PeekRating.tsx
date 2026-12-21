'use client';

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import { FavouriteIcon, FlashIcon, StarIcon } from '@hugeicons/core-free-icons';

import './PeekRating.css';

const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';

type Shape = 'star' | 'heart' | 'bolt';

const SHAPES: Record<Shape, IconSvgElement> = {
  star: StarIcon as IconSvgElement,
  heart: FavouriteIcon as IconSvgElement,
  bolt: FlashIcon as IconSvgElement,
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export type PeekRatingProps = {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  onPreview?: (value: number | null) => void;
  count?: number;
  shape?: Shape;
  icon?: ReactNode;
  labels?: string[];
  activeColor?: string;
  idleColor?: string;
  tipColor?: string;
  tipTextColor?: string;
  size?: number;
  lift?: number;
  magnify?: number;
  riseDuration?: number;
  popScale?: number;
  showTip?: boolean;
  allowClear?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
};

type PointerState = {
  hover: number | null;
  pressing: boolean;
  pointerId: number | null;
  settled: boolean;
  rect: DOMRect | null;
  rtl: boolean;
};

export default function PeekRating({
  value: valueProp,
  defaultValue = 0,
  onChange,
  onPreview,
  count = 5,
  shape = 'star',
  icon,
  labels = [],
  activeColor = '#ffb627',
  idleColor = '#52525b',
  tipColor = '#202023',
  tipTextColor = '#f5f5f5',
  size = 28,
  lift = 6,
  magnify = 1.15,
  riseDuration = 320,
  popScale = 1.3,
  showTip = true,
  allowClear = true,
  readOnly = false,
  disabled = false,
  ariaLabel = 'Rating',
  className = '',
}: PeekRatingProps) {
  const [inner, setInner] = useState(defaultValue);
  const value = clamp(valueProp ?? inner, 0, count);
  const interactive = !readOnly && !disabled;

  const rootRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const tipEl = useRef<HTMLSpanElement>(null);
  const starEls = useRef<Array<HTMLElement | null>>([]);
  const liftEls = useRef<Array<HTMLSpanElement | null>>([]);
  const glyphEls = useRef<Array<HTMLSpanElement | null>>([]);
  const st = useRef<PointerState>({
    hover: null,
    pressing: false,
    pointerId: null,
    settled: false,
    rect: null,
    rtl: false,
  });

  const paint = () => {
    const { hover, settled, rtl } = st.current;
    const previewing = hover !== null && !settled;
    const activeHover = previewing ? hover : null;
    const shown = activeHover !== null ? activeHover + 1 : value;
    const still = reducedMotion();

    for (let i = 0; i < count; i++) {
      const liftEl = liftEls.current[i];
      const glyphEl = glyphEls.current[i];
      if (!liftEl || !glyphEl) continue;
      const lifted = activeHover !== null && !still && i <= activeHover;
      liftEl.style.transform = lifted
        ? `translateY(${-lift * Math.max(0.25, 1 - (activeHover - i) * 0.22)}px) scale(${i === activeHover ? magnify : 1})`
        : 'translateY(0px) scale(1)';
      glyphEl.dataset.lit = String(i < shown);
    }

    const tip = tipEl.current;
    if (!tip) return;
    if (activeHover !== null && showTip) {
      const row = rowRef.current;
      const slot = row ? row.clientWidth / count : size;
      const visual = rtl ? count - 1 - activeHover : activeHover;
      const wasHidden = tip.dataset.show !== 'true';
      if (wasHidden) tip.style.transition = 'none';
      tip.textContent = labels[activeHover] ?? String(activeHover + 1);
      tip.style.transform = `translate(calc(${slot * (visual + 0.5)}px - 50%), 0)`;
      if (wasHidden) {
        void tip.offsetWidth;
        tip.style.transition = '';
      }
      tip.dataset.show = 'true';
    } else {
      tip.dataset.show = 'false';
    }
  };

  useLayoutEffect(paint);

  const setHover = (index: number | null) => {
    if (index === st.current.hover) return;
    st.current.hover = index;
    if (index !== null) st.current.settled = false;
    paint();
    onPreview?.(index === null ? null : index + 1);
  };

  const setHoverRef = useRef(setHover);
  setHoverRef.current = setHover;

  const measure = () => {
    const row = rowRef.current;
    if (!row) return;
    st.current.rect = row.getBoundingClientRect();
    st.current.rtl = getComputedStyle(row).direction === 'rtl';
  };

  const indexAt = (x: number, y: number) => {
    const { rect, pressing, rtl } = st.current;
    if (!rect || !rect.width) return null;
    if (pressing && (y < rect.top - size || y > rect.bottom + size)) return null;
    const index = clamp(
      Math.floor(((x - rect.left) / rect.width) * count),
      0,
      count - 1,
    );
    return rtl ? count - 1 - index : index;
  };

  const commit = (next: number, pop = true) => {
    if (valueProp === undefined) setInner(next);
    onChange?.(next);
    st.current.settled = true;
    paint();
    const glyph = glyphEls.current[next - 1];
    if (
      pop &&
      next > 0 &&
      popScale > 1 &&
      glyph &&
      typeof glyph.animate === 'function' &&
      !reducedMotion()
    ) {
      glyph.getAnimations().forEach((animation) => animation.cancel());
      glyph.animate(
        [
          { transform: 'scale(1)', easing: EASE_OUT },
          { transform: `scale(${popScale})`, offset: 0.35, easing: EASE_OUT },
          { transform: 'scale(1)' },
        ],
        { duration: 300 },
      );
    }
  };

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactive || event.pointerType !== 'mouse') return;
    rootRef.current?.removeAttribute('data-instant');
    measure();
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactive || event.button !== 0 || st.current.pointerId !== null) return;
    rootRef.current?.removeAttribute('data-instant');
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {}
    st.current.pointerId = event.pointerId;
    st.current.pressing = true;
    measure();
    setHover(indexAt(event.clientX, event.clientY));
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const { pressing, pointerId } = st.current;
    if (event.pointerType !== 'mouse' && !pressing) return;
    if (pressing && event.pointerId !== pointerId) return;
    if (!pressing && !st.current.rect) measure();
    setHover(indexAt(event.clientX, event.clientY));
  };

  const endPress = (event: ReactPointerEvent<HTMLDivElement>) => {
    const { pressing, pointerId, hover } = st.current;
    if (!pressing || event.pointerId !== pointerId) return;
    st.current.pressing = false;
    st.current.pointerId = null;
    if (event.type === 'pointerup' && hover !== null) {
      const next = hover + 1;
      commit(allowClear && next === value ? 0 : next);
    }
    if (event.type !== 'pointerup' || event.pointerType !== 'mouse') setHover(null);
  };

  const handlePointerLeave = () => {
    if (!st.current.pressing) setHover(null);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const min = allowClear ? 0 : 1;
    let next: number;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowLeft': {
        const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
        next = clamp(
          value + ((event.key === 'ArrowRight') !== rtl ? 1 : -1),
          min,
          count,
        );
        break;
      }
      case 'ArrowUp':
        next = clamp(value + 1, min, count);
        break;
      case 'ArrowDown':
        next = clamp(value - 1, min, count);
        break;
      case 'Home':
        next = 1;
        break;
      case 'End':
        next = count;
        break;
      case 'Backspace':
      case 'Delete':
        if (!allowClear) return;
        next = 0;
        break;
      case ' ':
      case 'Enter': {
        const index = starEls.current.indexOf(event.target as HTMLElement);
        if (index === -1) return;
        next = allowClear && index + 1 === value ? 0 : index + 1;
        break;
      }
      default:
        return;
    }

    event.preventDefault();
    rootRef.current?.setAttribute('data-instant', 'true');
    st.current.hover = null;
    commit(next, false);
    starEls.current[Math.max(next, 1) - 1]?.focus();
  };

  useEffect(() => {
    const reset = () => {
      st.current.pressing = false;
      st.current.pointerId = null;
      setHoverRef.current(null);
    };
    const onVisibility = () => {
      if (document.hidden) reset();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', reset);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', reset);
    };
  }, []);

  const tipHeight = clamp(Math.round(size * 0.72), 25, 34);
  const tipRoom =
    interactive && showTip ? tipHeight + Math.max(0, magnify - 1) * size + 5 : 0;
  const shapeIcon = SHAPES[shape] || SHAPES.star;

  return (
    <div
      ref={rootRef}
      role={readOnly ? 'img' : 'radiogroup'}
      aria-label={readOnly ? `${value} of ${count}` : ariaLabel}
      aria-disabled={disabled || undefined}
      className={`peek-rating${className ? ` ${className}` : ''}`}
      style={
        {
          '--pr-active': activeColor,
          '--pr-idle': idleColor,
          '--pr-tip': tipColor,
          '--pr-tip-height': `${tipHeight}px`,
          '--pr-tip-text': tipTextColor,
          '--pr-size': `${size}px`,
          '--pr-gap': `${Math.round(size * 0.22)}px`,
          '--pr-room': `${lift + tipRoom}px`,
          '--pr-rise': `${riseDuration}ms`,
        } as CSSProperties
      }
      onKeyDown={readOnly ? undefined : handleKeyDown}
    >
      <div
        ref={rowRef}
        className="peek-rating__row"
        onPointerEnter={handlePointerEnter}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endPress}
        onPointerCancel={endPress}
        onLostPointerCapture={endPress}
        onPointerLeave={handlePointerLeave}
      >
        {interactive && showTip ? (
          <span ref={tipEl} className="peek-rating__tip" aria-hidden="true" />
        ) : null}

        {Array.from({ length: count }, (_, i) => {
          const checked = value === i + 1;
          const label = labels[i]
            ? `${i + 1} of ${count}, ${labels[i]}`
            : `${i + 1} of ${count}`;

          const content = (
            <span
              ref={(el) => {
                liftEls.current[i] = el;
              }}
              className="peek-rating__lift"
            >
              <span
                ref={(el) => {
                  glyphEls.current[i] = el;
                }}
                className="peek-rating__glyph"
              >
                {icon ?? (
                  <HugeiconsIcon
                    icon={shapeIcon}
                    size={size}
                    fill="currentColor"
                    strokeWidth={1.5}
                  />
                )}
              </span>
            </span>
          );

          const sharedRef = (el: HTMLElement | null) => {
            starEls.current[i] = el;
          };

          if (readOnly) {
            return (
              <span
                key={i}
                ref={sharedRef}
                className="peek-rating__star"
                aria-hidden
              >
                {content}
              </span>
            );
          }

          return (
            <button
              key={i}
              ref={sharedRef}
              type="button"
              className="peek-rating__star"
              role="radio"
              aria-checked={checked}
              aria-label={label}
              tabIndex={
                !interactive ? -1 : (value === 0 ? i === 0 : checked) ? 0 : -1
              }
              onClick={(event) => {
                if (interactive && event.detail === 0) {
                  commit(allowClear && checked ? 0 : i + 1, false);
                }
              }}
            >
              {content}
            </button>
          );
        })}
      </div>
    </div>
  );
}
