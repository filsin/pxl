'use client';
import * as Primitive from 'fumadocs-core/toc';
import {
  type ComponentProps,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { cn } from '../../lib/cn';
import { useTOCItems } from './index';
import { mergeRefs } from '../../lib/merge-refs';
import { useTranslations } from '@fuma-translate/react';

interface ComputedSVG {
  width: number;
  height: number;
  content: ReactNode;
  d: string;
  positions: [top: number, bottom: number, x: number][];
  itemLineLengths: [top: number, bottom: number][];
  pathLength: number;
}

// Keep the connector in the same orthogonal, pixel-art language as the rest
// of the layout. Every row owns the middle half of its height: the vertical
// stroke starts at 25% and ends at 75%, leaving the text edges unobstructed.
const ROW_START_RATIO = 0.25;
const ROW_END_RATIO = 0.75;

export interface TOCItemsProps extends ComponentProps<'div'> {
  thumbBox?: boolean;
}

export function TOCItems({ ref, className, thumbBox = true, children, ...props }: TOCItemsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const items = useTOCItems();
  const [svg, setSvg] = useState<ComputedSVG | null>(null);

  const onPrint = useCallback(() => {
    const container = containerRef.current;
    if (!container || container.clientHeight === 0) return;
    if (items.length === 0) {
      setSvg(null);
      return;
    }
    let w = 0;
    let h = 0;
    let d = '';
    const positions: [top: number, bottom: number, x: number][] = [];
    const itemLineLengths: [top: number, bottom: number][] = [];
    const output: ReactNode[] = [];
    let pathLength = 0;
    let currentPoint: [x: number, y: number] | null = null;

    const moveTo = (x: number, y: number) => {
      currentPoint = [x, y];
    };

    const lineTo = (x: number, y: number) => {
      if (!currentPoint) {
        d += ` M${x} ${y}`;
        moveTo(x, y);
        return pathLength;
      }

      // A depth transition can keep the same x coordinate. Do not emit a
      // zero-length segment: browsers are allowed to normalise those
      // segments differently for SVG and CSS motion paths, which makes the
      // animated head appear detached from the white route.
      if (currentPoint[0] === x && currentPoint[1] === y) return pathLength;

      pathLength += Math.hypot(x - currentPoint[0], y - currentPoint[1]);
      d += ` L ${x} ${y}`;
      currentPoint = [x, y];
      return pathLength;
    };

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const element: HTMLElement | null = container.querySelector(`a[href="${item.url}"]`);
      if (!element) continue;

      const x = getLineOffset(item.depth) + 0.5;
      // Keep every item's vertical segment inside its row. Starting and
      // ending at 25%/75% leaves the text's top and bottom edges clear while
      // keeping all depth changes orthogonal and aligned to the same rhythm.
      const rowTop = element.offsetTop;
      const rowBottom = rowTop + element.clientHeight;
      const rowHeight = rowBottom - rowTop;
      const top = rowTop + rowHeight * ROW_START_RATIO;
      const bottom = rowTop + rowHeight * ROW_END_RATIO;

      w = Math.max(x + 8, w);
      h = Math.max(h, rowBottom);

      if (positions.length === 0) {
        d += ` M${x} ${top}`;
        moveTo(x, top);
        const topDistance = pathLength;
        const bottomDistance = lineTo(x, bottom);
        itemLineLengths.push([topDistance, bottomDistance]);
      } else {
        const previous = positions[positions.length - 1];
        if (!previous) continue;

        const [, upperBottom, upperX] = previous;
        // Route a depth change through the middle of the inter-row gap. The
        // row-owned vertical strokes still stop at 75% and start at 25%, but
        // the horizontal elbow no longer hugs either heading's text.
        const bridgeY = upperBottom + (top - upperBottom) / 2;
        lineTo(upperX, bridgeY);
        lineTo(x, bridgeY);
        const topDistance = lineTo(x, top);
        const bottomDistance = lineTo(x, bottom);
        itemLineLengths.push([topDistance, bottomDistance]);
      }

      if (item._step !== undefined) {
        output.push(
          <g key={i} transform={`translate(${x}, ${(top + bottom) / 2})`}>
            <circle cx="0" cy="0" r="8" className="fill-teal-900 dark:fill-white" />
            <text
              cx="0"
              cy="0"
              textAnchor="middle"
              alignmentBaseline="central"
              dominantBaseline="middle"
              className="fill-white font-block text-xs leading-none rtl:-scale-x-100 dark:fill-black"
            >
              {item._step}
            </text>
          </g>,
        );
      }

      positions.push([top, bottom, x]);
    }

    setSvg({
      content: output,
      width: w,
      height: h,
      d,
      itemLineLengths,
      positions,
      pathLength,
    });
  }, [items, thumbBox]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(onPrint);
    observer.observe(container);
    onPrint();
    return () => {
      observer.unobserve(container);
    };
  }, [onPrint]);

  return (
    <div
      ref={mergeRefs(containerRef, ref)}
      className={cn('relative flex flex-col', className)}
      {...props}
    >
      {svg && <ThumbTrack computed={svg} thumbBox={thumbBox} />}
      {children}
    </div>
  );
}

export function TOCEmpty() {
  const t = useTranslations({ note: 'table of contents' });

  return (
    <div className="rounded-lg border border-teal-900/28 bg-teal-900/10 p-3 text-xs text-teal-900/72 dark:border-[#404040] dark:bg-[#202020] dark:text-[#888888]">
      {t('No Headings')}
    </div>
  );
}

interface ThumbBoxInfo {
  startIdx: number;
  endIdx: number;
  isUp: boolean;
  scrollY: number;
}

function ThumbTrack({ computed, thumbBox }: { computed: ComputedSVG; thumbBox: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const previousRef = useRef<ThumbBoxInfo>(null);
  const tocInfo = Primitive.useTOC();

  function calculate(items: Primitive.TOCItemInfo[]) {
    const out: Record<string, string> = {};
    const startIdx = items.findIndex((item) => item.active);
    if (startIdx === -1) return out;

    const endIdx = items.findLastIndex((item) => item.active);
    out['--track-top'] = `${computed.positions[startIdx][0]}px`;
    out['--track-bottom'] = `${computed.positions[endIdx][1]}px`;

    if (thumbBox) {
      // Active anchors can temporarily be non-contiguous while the
      // IntersectionObservers settle (especially with repeated headings).
      // Inferring direction from their indexes makes a downward scroll look
      // like an upward one and parks the head at the beginning of the range.
      // The document scroll position is the source of truth; preserve the
      // last direction for callbacks fired at the same position.
      const scrollY = typeof window === 'undefined' ? 0 : window.scrollY;
      const previous = previousRef.current;
      const isUp = previous
        ? scrollY < previous.scrollY || (scrollY === previous.scrollY && previous.isUp)
        : false;

      previousRef.current = { startIdx, endIdx, isUp, scrollY };
      const distance = isUp
        ? computed.itemLineLengths[startIdx][0]
        : computed.itemLineLengths[endIdx][1];
      const offset = computed.pathLength > 0 ? (distance / computed.pathLength) * 100 : 0;
      out['--offset-distance'] = `${offset}%`;
      out['--opacity'] = items[isUp ? startIdx : endIdx].original._step !== undefined ? '0' : '1';
    }

    return out;
  }

  Primitive.useTOCListener((items) => {
    const element = ref.current;
    if (!element) return;

    for (const [k, v] of Object.entries(calculate(items))) {
      element.style.setProperty(k, v);
    }
  });

  return (
    <div
      ref={ref}
      className="absolute top-0 inset-s-0 origin-center rtl:-scale-x-100"
      style={{
        width: computed.width,
        height: computed.height,
        ...calculate(tocInfo.get()),
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${computed.width} ${computed.height}`}
        className="absolute pointer-events-none"
        style={{
          width: computed.width,
          height: computed.height,
        }}
      >
        <path
          d={computed.d}
          className="stroke-teal-900/32 dark:stroke-[#444444]"
          strokeWidth="1.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
          fill="none"
        />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${computed.width} ${computed.height}`}
        className="absolute pointer-events-none transition-[clip-path]"
        style={{
          width: computed.width,
          height: computed.height,
          clipPath: `polygon(0 var(--track-top,0), 100% var(--track-top,0), 100% var(--track-bottom,0), 0 var(--track-bottom,0))`,
        }}
      >
        <path
          d={computed.d}
          className="stroke-teal-900 dark:stroke-white"
          strokeWidth="1.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
          fill="none"
        />
        {computed.content}
      </svg>
      {thumbBox && (
        <div
          className="absolute left-0 size-3 rounded-none bg-teal-900 dark:bg-white [offset-distance:var(--offset-distance,0)] opacity-(--opacity,0) transition-[opacity,offset-distance]"
          style={{
            offsetPath: `path("${computed.d}")`,
          }}
        />
      )}
    </div>
  );
}

const BASE = 8;
const DEPTH_STEP = 8;
const TEXT_GAP = 12;

function getItemOffset(depth: number): number {
  return getLineOffset(depth) + TEXT_GAP;
}

function getLineOffset(depth: number): number {
  return BASE + Math.max(0, depth - 2) * DEPTH_STEP;
}

export function TOCItem({
  item,
  ...props
}: Primitive.TOCItemProps & { item: Primitive.TOCItemType }) {
  const items = useTOCItems();
  const { isFirst, isLast, svg } = useMemo(() => {
    const index = items.indexOf(item);
    const isFirst = index === 0;
    const isLast = index === items.length - 1;

    const l1 = getLineOffset(item.depth);
    const l0 = isFirst ? l1 : getLineOffset(items[index - 1].depth);
    const l2 = isLast ? l1 : getLineOffset(items[index + 1].depth);

    return {
      isFirst,
      isLast,
      svg: item._step === undefined ? null : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={cn(
            'absolute -top-1.5 inset-s-0 bottom-0 h-[calc(100%+--spacing(1.5))] -z-1 rtl:-scale-x-100',
            l1 !== l2 && 'h-full bottom-1.5',
          )}
          style={{
            width: Math.max(l0, l1) + 9,
          }}
        >
          {item._step !== undefined && (
            <g transform={`translate(${l1 + 0.5}, ${l1 === l2 ? '3' : '6'})`}>
              <circle cx="0" cy="50%" r="8" className="fill-teal-900/8 dark:fill-[#242424]" />
              <text
                x="0"
                y="50%"
                textAnchor="middle"
                alignmentBaseline="central"
                dominantBaseline="middle"
                className="fill-teal-900/68 font-block text-xs leading-none rtl:-scale-x-100 dark:fill-[#a3a3a3]"
              >
                {item._step}
              </text>
            </g>
          )}
        </svg>
      ),
    };
  }, [items, item]);

  return (
    <Primitive.TOCItem
      href={item.url}
      {...props}
      className={cn(
        'relative scroll-m-4 py-2 font-block text-sm text-teal-900/72 transition-colors wrap-anywhere hover:text-teal-900 data-[active=true]:font-bold data-[active=true]:text-teal-900 dark:text-[#888888] dark:hover:text-white dark:data-[active=true]:text-white',
        isFirst && 'pt-0',
        isLast && 'pb-0',
        props.className,
      )}
      style={{
        paddingInlineStart: getItemOffset(item.depth),
        ...props.style,
      }}
    >
      {svg}
      {item.title}
    </Primitive.TOCItem>
  );
}
