(function (global) {
  function initTextType(element, options = {}) {
    if (!element) return;

    const {
      items = [
        { prefix: "Hi, I'm ", highlight: "Sushant" },
        { prefix: "I ", highlight: "Love C++" }
      ],
      typingSpeed = 70,
      initialDelay = 0,
      pauseDuration = 1800,
      deletingSpeed = 35,
      loop = true,
      showCursor = true,
      cursorCharacter = '|',
      cursorBlinkDuration = 0.5,
      highlightColors = ['#C084FC', '#A855F7', '#E879F9']
    } = options;

    element.innerHTML = '';
    element.className = (element.className || '') + ' text-type inline-flex items-center flex-wrap';

    const prefixSpan = document.createElement('span');
    prefixSpan.className = 'text-type__prefix text-zinc-900 dark:text-white mr-2';

    const highlightSpan = document.createElement('span');
    highlightSpan.className = 'text-type__highlight font-bold text-purple-400 drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]';

    element.appendChild(prefixSpan);
    element.appendChild(highlightSpan);

    let cursorSpan = null;
    if (showCursor) {
      cursorSpan = document.createElement('span');
      cursorSpan.className = 'text-type__cursor font-bold ml-1 text-purple-400 inline-block';
      cursorSpan.textContent = cursorCharacter;
      element.appendChild(cursorSpan);

      if (global.gsap) {
        global.gsap.set(cursorSpan, { opacity: 1 });
        global.gsap.to(cursorSpan, {
          opacity: 0,
          duration: cursorBlinkDuration,
          repeat: -1,
          yoyo: true,
          ease: 'power2.inOut'
        });
      }
    }

    let itemIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function tick() {
      let rawItem = items[itemIndex];
      let currentItem = typeof rawItem === 'string' 
        ? { prefix: '', highlight: rawItem } 
        : rawItem;

      const prefixText = currentItem.prefix || '';
      const highlightText = currentItem.highlight || '';
      const fullText = prefixText + highlightText;
      const prefixLength = prefixText.length;
      
      const currentColor = highlightColors[itemIndex % highlightColors.length] || '#C084FC';
      highlightSpan.style.color = currentColor;
      if (cursorSpan) cursorSpan.style.color = currentColor;

      if (isDeleting) {
        charIndex--;
      } else {
        charIndex++;
      }

      if (charIndex <= prefixLength) {
        prefixSpan.textContent = fullText.substring(0, charIndex);
        highlightSpan.textContent = '';
      } else {
        prefixSpan.textContent = prefixText;
        highlightSpan.textContent = fullText.substring(prefixLength, charIndex);
      }

      let delta = isDeleting ? deletingSpeed : typingSpeed;

      if (!isDeleting && charIndex === fullText.length) {
        if (!loop && itemIndex === items.length - 1) return;
        delta = pauseDuration;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        itemIndex = (itemIndex + 1) % items.length;
        delta = 350;
      }

      setTimeout(tick, delta);
    }

    setTimeout(tick, initialDelay);
  }

  global.initTextType = initTextType;
})(typeof window !== 'undefined' ? window : this);
