import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

interface FocusContextValue {
  enabled: boolean;
  activeIndex: number | null;
  indexById: ReadonlyMap<string, number>;
  registerItem: (id: string, element: HTMLElement | null) => void;
}

const EMPTY_INDEX_MAP: ReadonlyMap<string, number> = new Map();

const FocusReadingContext = createContext<FocusContextValue>({
  enabled: true,
  activeIndex: null,
  indexById: EMPTY_INDEX_MAP,
  registerItem: () => {},
});

const HYSTERESIS_PX = 16;

interface FocusReadingProviderProps {
  enabled: boolean;
  children: React.ReactNode;
}

export const FocusReadingProvider: React.FC<FocusReadingProviderProps> = ({
  enabled,
  children,
}) => {
  const itemsRef = useRef<Map<string, HTMLElement>>(new Map());
  const nearViewportIdsRef = useRef<Set<string>>(new Set());
  const activeIdRef = useRef<string | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const rafRef = useRef<number | null>(null);
  const orderDirtyRef = useRef<boolean>(false);

  const [indexById, setIndexById] = useState<ReadonlyMap<string, number>>(EMPTY_INDEX_MAP);
  const [activeId, setActiveId] = useState<string | null>(null);

  const syncDocumentOrder = useCallback(() => {
    if (!orderDirtyRef.current) return;
    orderDirtyRef.current = false;

    const entries = Array.from(itemsRef.current.entries());
    entries.sort((a, b) => {
      if (a[1] === b[1]) return 0;
      const pos = a[1].compareDocumentPosition(b[1]);
      if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
      if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
      return 0;
    });

    const nextMap = new Map<string, number>();
    entries.forEach(([id], idx) => {
      nextMap.set(id, idx);
    });

    setIndexById(nextMap);
  }, []);

  const evaluateClosestToCenter = useCallback(() => {
    if (!enabled) return;

    syncDocumentOrder();

    const viewportHeight = window.innerHeight;
    const focalY = viewportHeight * 0.5;
    const minBandY = viewportHeight * 0.08;
    const maxBandY = viewportHeight * 0.92;

    const candidateIds =
      nearViewportIdsRef.current.size > 0
        ? Array.from(nearViewportIdsRef.current)
        : Array.from(itemsRef.current.keys());

    let closestId: string | null = null;
    let smallestDistance = Infinity;
    let currentActiveDistance = Infinity;

    for (const id of candidateIds) {
      const el = itemsRef.current.get(id);
      if (!el) continue;

      const rect = el.getBoundingClientRect();
      if (rect.bottom < minBandY || rect.top > maxBandY) continue;

      const elementCenter = rect.top + rect.height / 2;
      const distance = Math.abs(elementCenter - focalY);

      if (id === activeIdRef.current) {
        currentActiveDistance = distance;
      }
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestId = id;
      }
    }

    // Apply hysteresis so slow scrolling glides smoothly without flickering between neighbors
    let nextActiveId = closestId;
    if (nextActiveId === null && window.scrollY >= viewportHeight * 0.35 && activeIdRef.current !== null) {
      nextActiveId = activeIdRef.current;
    } else if (
      activeIdRef.current !== null &&
      closestId !== null &&
      closestId !== activeIdRef.current &&
      currentActiveDistance < Infinity &&
      smallestDistance >= currentActiveDistance - HYSTERESIS_PX
    ) {
      nextActiveId = activeIdRef.current;
    }

    if (nextActiveId !== activeIdRef.current) {
      activeIdRef.current = nextActiveId;
      setActiveId(nextActiveId);
    }
  }, [enabled, syncDocumentOrder]);

  const scheduleEvaluation = useCallback(() => {
    if (!enabled) return;
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      evaluateClosestToCenter();
    });
  }, [enabled, evaluateClosestToCenter]);

  useEffect(() => {
    const nearViewportIds = nearViewportIdsRef.current;

    if (!enabled) {
      nearViewportIds.clear();
      activeIdRef.current = null;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.focusId;
          if (!id) continue;
          if (entry.isIntersecting) {
            nearViewportIds.add(id);
          } else {
            nearViewportIds.delete(id);
          }
        }
        scheduleEvaluation();
      },
      {
        rootMargin: '15% 0px 15% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    observerRef.current = observer;

    itemsRef.current.forEach((el) => {
      observer.observe(el);
    });

    window.addEventListener('scroll', scheduleEvaluation, { passive: true });
    window.addEventListener('resize', scheduleEvaluation, { passive: true });
    scheduleEvaluation();

    return () => {
      observer.disconnect();
      observerRef.current = null;
      nearViewportIds.clear();
      window.removeEventListener('scroll', scheduleEvaluation);
      window.removeEventListener('resize', scheduleEvaluation);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [enabled, scheduleEvaluation]);

  const registerItem = useCallback(
    (id: string, element: HTMLElement | null) => {
      const existing = itemsRef.current.get(id);
      if (existing && observerRef.current) {
        observerRef.current.unobserve(existing);
      }

      if (element) {
        element.dataset.focusId = id;
        itemsRef.current.set(id, element);
        orderDirtyRef.current = true;
        if (enabled) {
          observerRef.current?.observe(element);
          scheduleEvaluation();
        }
      } else {
        itemsRef.current.delete(id);
        nearViewportIdsRef.current.delete(id);
        orderDirtyRef.current = true;
      }
    },
    [enabled, scheduleEvaluation]
  );

  const activeIndex =
    enabled && activeId !== null ? (indexById.get(activeId) ?? null) : null;

  const contextValue = useMemo(
    () => ({ enabled, activeIndex, indexById, registerItem }),
    [enabled, activeIndex, indexById, registerItem]
  );

  return (
    <FocusReadingContext.Provider value={contextValue}>
      {children}
    </FocusReadingContext.Provider>
  );
};

interface FocusParagraphProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  as?: 'p' | 'div' | 'blockquote';
}

export const FocusParagraph: React.FC<FocusParagraphProps> = ({
  id,
  children,
  className = '',
  as = 'p',
}) => {
  const { enabled, activeIndex, indexById, registerItem } = useContext(FocusReadingContext);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerItem(id, ref.current);
    return () => registerItem(id, null);
  }, [id, registerItem]);

  let focusTierClass = 'focus-block--off';
  if (enabled) {
    focusTierClass = 'focus-block--active';
    if (activeIndex !== null) {
      const myIndex = indexById.get(id);
      if (myIndex !== undefined) {
        const distanceFromFocus = Math.abs(myIndex - activeIndex);
        if (distanceFromFocus === 0) {
          focusTierClass = 'focus-block--active';
        } else if (distanceFromFocus === 1) {
          focusTierClass = 'focus-block--adjacent';
        } else {
          focusTierClass = 'focus-block--distant';
        }
      }
    }
  }

  const Tag = as;

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={`focus-block ${focusTierClass} ${className}`}
    >
      {children}
    </Tag>
  );
};
