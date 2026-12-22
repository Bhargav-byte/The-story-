import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

interface FocusContextValue {
  activeId: string | null;
  registerItem: (id: string, element: HTMLElement | null) => void;
}

const FocusReadingContext = createContext<FocusContextValue>({
  activeId: null,
  registerItem: () => {},
});

export const FocusReadingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const itemsRef = useRef<Map<string, HTMLElement>>(new Map());
  const [activeId, setActiveId] = useState<string | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const rafRef = useRef<number | null>(null);

  const evaluateClosestToCenter = useCallback(() => {
    const viewportHeight = window.innerHeight;
    // Slightly above mathematical center feels most natural while reading downward
    const focalY = viewportHeight * 0.46;

    let closestId: string | null = null;
    let smallestDistance = Infinity;

    for (const [id, el] of itemsRef.current.entries()) {
      const rect = el.getBoundingClientRect();
      // Skip elements completely offscreen
      if (rect.bottom < 0 || rect.top > viewportHeight) continue;

      const elementCenter = rect.top + rect.height / 2;
      const distance = Math.abs(elementCenter - focalY);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestId = id;
      }
    }

    setActiveId((prev) => (prev === closestId ? prev : closestId));
  }, []);

  const scheduleEvaluation = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      evaluateClosestToCenter();
    });
  }, [evaluateClosestToCenter]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      () => {
        scheduleEvaluation();
      },
      {
        rootMargin: '-10% 0px -10% 0px',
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
      window.removeEventListener('scroll', scheduleEvaluation);
      window.removeEventListener('resize', scheduleEvaluation);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [scheduleEvaluation]);

  const registerItem = useCallback(
    (id: string, element: HTMLElement | null) => {
      const existing = itemsRef.current.get(id);
      if (existing && observerRef.current) {
        observerRef.current.unobserve(existing);
      }

      if (element) {
        element.dataset.focusId = id;
        itemsRef.current.set(id, element);
        observerRef.current?.observe(element);
        scheduleEvaluation();
      } else {
        itemsRef.current.delete(id);
      }
    },
    [scheduleEvaluation]
  );

  return (
    <FocusReadingContext.Provider value={{ activeId, registerItem }}>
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
  const { activeId, registerItem } = useContext(FocusReadingContext);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerItem(id, ref.current);
    return () => registerItem(id, null);
  }, [id, registerItem]);

  // If no item is active yet (initial render), keep sharp so reading never starts blurred
  const isFocused = activeId === null || activeId === id;
  const Tag = as;

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={`focus-block ${isFocused ? 'focus-block--active' : 'focus-block--dim'} ${className}`}
    >
      {children}
    </Tag>
  );
};

