// Restrained word reveals and scroll-linked architectural imagery, inspired by Sequel.
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const scope = document.querySelector('.home-redesign, .contact-page');
if (scope && 'IntersectionObserver' in window) {
  const headings = [...document.querySelectorAll<HTMLElement>(
    '.home-hero h1, .home-redesign .home-heading, .video-section__lead, .final-cta h2, .contact-start h1, .contact-process__intro h2, .contact-direct h2'
  )].filter(node => !node.querySelector('a, button') && !node.closest('.video-section'));
  const lineTargets = [...document.querySelectorAll<HTMLElement>('.video-section h2, .video-section__lead')];
  const originalLines = new WeakMap<HTMLElement, string>();
  const seenLines = new WeakSet<HTMLElement>();
  let lineObserver: IntersectionObserver | undefined;
  function wrapLines(element: HTMLElement) {
    const text = originalLines.get(element) || element.textContent!.trim().replace(/\s+/g, ' ');
    originalLines.set(element, text);
    element.setAttribute('aria-label', text);
    element.replaceChildren();
    const words = text.split(' ').map(word => {
      const span = document.createElement('span');
      span.style.display = 'inline-block';
      span.textContent = word;
      element.append(span, ' ');
      return span;
    });
    const lines: string[][] = [];
    let lastTop = -Infinity;
    for (const word of words) {
      if (Math.abs(word.offsetTop - lastTop) > 2) { lines.push([]); lastTop = word.offsetTop; }
      lines[lines.length - 1].push(word.textContent!);
    }
    element.replaceChildren(...lines.map(wordsInLine => {
      const line = document.createElement('span');
      line.className = 'motion-line';
      line.setAttribute('aria-hidden', 'true');
      line.textContent = wordsInLine.join(' ');
      return line;
    }));
  }
  const seen = new WeakSet<HTMLElement>();
  const running = new Set<Animation>();
  let headingObserver: IntersectionObserver | undefined;
  let sceneObserver: IntersectionObserver | undefined;
  let frame = 0;
  const scenes = [...document.querySelectorAll<HTMLElement>(
    '.home-hero__architecture, .home-closing__building, [data-scene-motion]'
  )];
  const visibleScenes = new Set<HTMLElement>();
  const wordmarks = [...document.querySelectorAll<HTMLElement>('.home-footer__wordmark')];
  let wordmarkObserver: IntersectionObserver | undefined;
  const revealedWordmarks = new WeakSet<HTMLElement>();

  function updateScenes() {
    frame = 0;
    if (motionPreference.matches) return;
    for (const scene of visibleScenes) {
      const bounds = scene.getBoundingClientRect();
      const shift = Math.max(-16, Math.min(16, (innerHeight / 2 - bounds.top - bounds.height / 2) * .035));
      scene.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0) scale(1.035)`;
    }
  }
  function scheduleScenes() {
    if (!motionPreference.matches && !frame && visibleScenes.size) frame = requestAnimationFrame(updateScenes);
  }
  function setupMotion() {
    headingObserver?.disconnect();
    sceneObserver?.disconnect();
    wordmarkObserver?.disconnect();
    lineObserver?.disconnect();
    visibleScenes.clear();
    cancelAnimationFrame(frame);
    frame = 0;
    if (motionPreference.matches) {
      running.forEach(animation => { animation.finish(); animation.cancel(); });
      running.clear();
      scenes.forEach(scene => scene.style.removeProperty('transform'));
      return;
    }
    headingObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const heading = entry.target as HTMLElement;
        headingObserver?.unobserve(heading);
        if (seen.has(heading)) continue;
        seen.add(heading);
        const text = heading.textContent?.trim().replace(/\s+/g, ' ');
        if (!text) continue;
        heading.setAttribute('aria-label', text);
        // Preserve editorial line breaks and inline emphasis while revealing words.
        const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
        const textNodes: Text[] = [];
        while (walker.nextNode()) textNodes.push(walker.currentNode as Text);
        for (const node of textNodes) {
          const fragment = document.createDocumentFragment();
          node.data.split(/(\s+)/).forEach(word => {
            if (!word) return;
            if (/^\s+$/.test(word)) { fragment.append(word); return; }
            const span = document.createElement('span');
            span.className = 'motion-word';
            span.setAttribute('aria-hidden', 'true');
            span.textContent = word;
            fragment.append(span);
          });
          node.replaceWith(fragment);
        }
        heading.querySelectorAll<HTMLElement>('.motion-word').forEach((word, index) => {
          const animation = word.animate([
            { opacity: 0, filter: 'blur(6px)', transform: 'translate3d(0, 10px, 0)' },
            { opacity: 1, filter: 'blur(0px)', transform: 'translate3d(0, 0, 0)' },
          ], { duration: 650, delay: Math.min(index * 45, 360), easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
          running.add(animation);
          animation.onfinish = () => { running.delete(animation); animation.cancel(); };
        });
      }
    }, { threshold: .15, rootMargin: '0px 0px -30px 0px' });
    headings.forEach(heading => { if (!seen.has(heading)) headingObserver!.observe(heading); });
    lineObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        if (!entry.isIntersecting || seenLines.has(element)) continue;
        seenLines.add(element);
        lineObserver?.unobserve(element);
        void document.fonts.ready.then(() => {
          if (motionPreference.matches) return;
          wrapLines(element);
          element.querySelectorAll<HTMLElement>('.motion-line').forEach((line, index) => {
            const animation = line.animate([
              { opacity: 0, filter: 'blur(8px)', transform: 'translate3d(0, 40px, 0)' },
              { opacity: 1, filter: 'blur(0px)', transform: 'translate3d(0, 0, 0)' },
            ], { duration: 1000, delay: index * 140, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
            running.add(animation);
            animation.onfinish = () => { running.delete(animation); animation.cancel(); };
          });
        });
      }
    }, { threshold: .2 });
    lineTargets.forEach(element => { if (!seenLines.has(element)) lineObserver!.observe(element); });
    // A single entrance for the signature; its position stays fixed during scrolling.
    wordmarkObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const wordmark = entry.target as HTMLElement;
        if (!entry.isIntersecting || revealedWordmarks.has(wordmark)) continue;
        revealedWordmarks.add(wordmark);
        wordmarkObserver?.unobserve(wordmark);
        const animation = wordmark.animate([
          { opacity: 0, transform: 'translate3d(0, 24px, 0)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ], { duration: 1000, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
        running.add(animation);
        animation.onfinish = () => { running.delete(animation); animation.cancel(); };
      }
    }, { threshold: .25 });
    wordmarks.forEach(wordmark => {
      if (!revealedWordmarks.has(wordmark)) wordmarkObserver!.observe(wordmark);
    });
    sceneObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visibleScenes.add(entry.target as HTMLElement);
        else visibleScenes.delete(entry.target as HTMLElement);
      });
      scheduleScenes();
    }, { rootMargin: '80px' });
    scenes.forEach(scene => sceneObserver!.observe(scene));
  }
  setupMotion();
  motionPreference.addEventListener('change', setupMotion);
  addEventListener('scroll', scheduleScenes, { passive: true });
  addEventListener('resize', scheduleScenes, { passive: true });
  let lineResizeTimer: ReturnType<typeof setTimeout>;
  addEventListener('resize', () => {
    clearTimeout(lineResizeTimer);
    lineResizeTimer = setTimeout(() => lineTargets.forEach(element => {
      if (originalLines.has(element)) wrapLines(element);
    }), 150);
  }, { passive: true });
}
