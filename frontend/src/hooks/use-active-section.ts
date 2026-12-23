import { useCallback, useEffect, useRef, useState } from 'react';
import type { SectionId } from '@/constants/portfolio-data';

interface UseActiveSectionOptions {
  sectionIds: readonly SectionId[];
  resetSectionId?: SectionId;
}

interface UseActiveSectionResult {
  activeSection: SectionId | null;
  selectSection: (sectionId: SectionId | null) => void;
}

export function useActiveSection({
  sectionIds,
  resetSectionId,
}: UseActiveSectionOptions): UseActiveSectionResult {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const intersectingIdsRef = useRef<Set<SectionId>>(new Set());
  const isLockedRef = useRef(false);
  const releaseLockCleanupRef = useRef<(() => void) | null>(null);
  const wasAtTopRef = useRef(true);
  const wasAtBottomRef = useRef(false);

  useEffect(() => {
    const observedIds: SectionId[] = resetSectionId
      ? [resetSectionId, ...sectionIds]
      : [...sectionIds];
    const navSectionSet = new Set<SectionId>(sectionIds);
    const observedElements: Array<{ id: SectionId; element: HTMLElement }> = [];

    for (const id of observedIds) {
      const element = document.getElementById(id);
      if (element) {
        observedElements.push({ id, element });
      }
    }

    if (observedElements.length === 0) {
      return;
    }

    const resolveActiveSection = (): SectionId | null => {
      const docElement = document.documentElement;
      if (
        docElement.scrollHeight > window.innerHeight &&
        window.innerHeight + window.scrollY >= docElement.scrollHeight - 24
      ) {
        return sectionIds[sectionIds.length - 1] ?? null;
      }

      if (window.scrollY < 40) {
        return null;
      }

      const activationY = window.innerHeight * 0.255;
      const intersecting = observedElements.filter(({ id }) =>
        intersectingIdsRef.current.has(id),
      );

      if (intersecting.length > 0) {
        let bestId: SectionId | null = null;
        let bestDistance = Number.POSITIVE_INFINITY;
        let foundCovering = false;

        for (const { id, element } of intersecting) {
          const rect = element.getBoundingClientRect();
          const covers = rect.top <= activationY && rect.bottom >= activationY;
          const distance = Math.abs(rect.top - activationY);

          if (covers && !foundCovering) {
            foundCovering = true;
            bestId = id;
            bestDistance = distance;
          } else if (covers === foundCovering && distance < bestDistance) {
            bestId = id;
            bestDistance = distance;
          }
        }

        if (bestId !== null) {
          return navSectionSet.has(bestId) ? bestId : null;
        }
      }

      for (let i = observedElements.length - 1; i >= 0; i--) {
        const { id, element } = observedElements[i];
        if (element.getBoundingClientRect().top <= activationY) {
          return navSectionSet.has(id) ? id : null;
        }
      }

      return null;
    };

    const syncActiveSection = () => {
      if (isLockedRef.current) {
        return;
      }
      setActiveSection(resolveActiveSection());
    };

    const intersectingIds = intersectingIdsRef.current;
    intersectingIds.clear();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) {
            intersectingIds.add(id);
          } else {
            intersectingIds.delete(id);
          }
        }
        syncActiveSection();
      },
      {
        rootMargin: '-25% 0px -74% 0px',
        threshold: 0,
      },
    );

    for (const { element } of observedElements) {
      observer.observe(element);
    }

    const handleScroll = () => {
      const docElement = document.documentElement;
      const isAtTop = window.scrollY < 40;
      const isAtBottom =
        docElement.scrollHeight > window.innerHeight &&
        window.innerHeight + window.scrollY >= docElement.scrollHeight - 24;

      if (
        isAtTop !== wasAtTopRef.current ||
        isAtBottom !== wasAtBottomRef.current
      ) {
        wasAtTopRef.current = isAtTop;
        wasAtBottomRef.current = isAtBottom;
        syncActiveSection();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      intersectingIds.clear();
      releaseLockCleanupRef.current?.();
    };
  }, [sectionIds, resetSectionId]);

  const selectSection = useCallback((sectionId: SectionId | null) => {
    releaseLockCleanupRef.current?.();
    setActiveSection(sectionId);
    isLockedRef.current = true;

    let timeoutId: number | null = null;

    const releaseLock = () => {
      isLockedRef.current = false;
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
        timeoutId = null;
      }
      window.removeEventListener('scrollend', releaseLock);
      window.removeEventListener('wheel', releaseLock);
      window.removeEventListener('touchstart', releaseLock);
      releaseLockCleanupRef.current = null;
    };

    window.addEventListener('scrollend', releaseLock, { once: true });
    window.addEventListener('wheel', releaseLock, { once: true, passive: true });
    window.addEventListener('touchstart', releaseLock, {
      once: true,
      passive: true,
    });
    timeoutId = window.setTimeout(releaseLock, 900);

    releaseLockCleanupRef.current = releaseLock;
  }, []);

  return { activeSection, selectSection };
}
