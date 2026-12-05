/**
 * DriftWall - Vanilla JS (React Bits Port) with Interactive Detail Modal
 * Interactive 3D Drifting Wall Component
 */
(function (global) {
  const DEFAULT_ITEMS = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
      title: 'Binary Inspector & Reverse Engine',
      category: 'Reverse Engineering',
      tags: ['C++', 'x64 Assembly', 'Win32 API'],
      description: 'Advanced x86/x64 disassembly tool, memory structure inspector, DLL injection handler, and binary offset patcher built with modern C++. Features real-time memory address inspection and PE section header analysis.'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      title: 'Aesthetic Dark Web Platform',
      category: 'Website Design',
      tags: ['Tailwind CSS', 'JavaScript', 'WebGL'],
      description: 'High-converting web experience with WebGL liquid background effects, interactive particles, dark purple glassmorphism UI, and ultra-fast rendering architecture.'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80',
      title: 'Memory Engine & Game Modding Tools',
      category: 'Game Tools',
      tags: ['C++', 'Win32 API', 'DirectX'],
      description: 'Real-time memory address scanner, pattern searcher (AOB scan), internal overlay GUI, and process hook manager engineered for low-overhead binary analysis.'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
      title: 'System Memory & CPU Optimizer',
      category: 'Optimizer',
      tags: ['Modern C++', 'STL', 'Windows API'],
      description: 'Low-level Windows optimization utility that cleans RAM allocations, reduces system latency, and optimizes CPU thread scheduling for heavy developer workloads.'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
      title: 'Vulnerability & Code Auditing Framework',
      category: 'Code Auditing',
      tags: ['C/C++', 'Security Audit', 'Static Analysis'],
      description: 'Automated static analysis engine for detecting memory leaks, buffer overflows, double frees, and unsafe API usage across C and C++ codebases.'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
      title: 'Quant Trading & Order Book Engine',
      category: 'Quant Trading',
      tags: ['C++20', 'Order Book', 'Financial Markets'],
      description: 'High-frequency algorithmic trading system built in C++20 for real-time order book analysis, strategy backtesting, microsecond latency execution, and market depth calculations.'
    },
    {
      id: 7,
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
      title: 'PE Header & Kernel Driver Inspector',
      category: 'Reverse Engineering',
      tags: ['Windows Kernel', 'C++', 'PE Format'],
      description: 'Low-level PE format parser, section layout dumper, import/export table reconstructor, and driver signature verifier for operating system kernel research.'
    },
    {
      id: 8,
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
      title: 'ImGui Desktop Suite & Hardware Overlay',
      category: 'GUI Development',
      tags: ['Dear ImGui', 'DirectX 11', 'C++'],
      description: 'Sleek, hardware-accelerated desktop overlay interface created with Dear ImGui, DirectX 11 backend renderer, smooth keyframe animations, and custom theme presets.'
    },
    {
      id: 9,
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80',
      title: 'Network Packet Sniffer & Analyzer',
      category: 'Networking',
      tags: ['C++', 'WinPcap', 'TCP/IP Protocol'],
      description: 'Multi-threaded packet interception engine parsing raw Ethernet, IP, and TCP streams, identifying suspicious network signatures, and graphing live throughput statistics.'
    },
    {
      id: 10,
      image: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=800&q=80',
      title: 'Algorithmic Risk Management System',
      category: 'Trading Systems',
      tags: ['Python', 'C++', 'Risk Analytics'],
      description: 'Real-time financial risk analytics engine computing Value at Risk (VaR), dynamic position sizing algorithms, trailing stop loss management, and portfolio drawdown protection.'
    },
    {
      id: 11,
      image: 'https://images.unsplash.com/photo-1562813733-b31f71025d54?w=800&q=80',
      title: 'Anti-Cheat & Memory Integrity Scanner',
      category: 'Security',
      tags: ['C++', 'Memory Integrity', 'Process Hooks'],
      description: 'Real-time security integrity monitor validating code section hashes, detecting inline API hooks, preventing thread hijacking, and flagging unmapped executable memory pages.'
    },
    {
      id: 12,
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80',
      title: 'AVX2 Accelerated Matrix Math Library',
      category: 'C++ Math',
      tags: ['C++20', 'AVX2 / SIMD', 'Linear Algebra'],
      description: 'Header-only C++20 SIMD linear algebra library optimized for fast matrix multiplication, 3D vector transformations, and high-performance physics graphics calculations.'
    },
    {
      id: 13,
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
      title: 'Control Flow Obfuscator & String Protector',
      category: 'Obfuscation',
      tags: ['Assembly', 'Compiler Pass', 'C++'],
      description: 'Binary protection pass applying control flow flattening, opaque predicate insertion, instruction substitution, and string encryption to defend software against reverse engineering.'
    },
    {
      id: 14,
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
      title: 'Gandaki University BIT Student Portal',
      category: 'University Portal',
      tags: ['JavaScript', 'HTML/CSS', 'BIT API'],
      description: 'Fast, responsive student portal for Gandaki University BIT students providing real-time course schedule tracking, lab assignment submissions, and academic progress analytics.'
    }
  ];

  function prefersReducedMotion() {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function columnFactor(index, variance) {
    const pseudo = ((index * 0.6180339887 + 0.35) % 1) * 2 - 1;
    return 1 + variance * pseudo;
  }

  class DriftWall {
    constructor(container, options = {}) {
      this.container = typeof container === 'string' ? document.querySelector(container) : container;
      if (!this.container) return;

      this.items = options.items || DEFAULT_ITEMS;
      this.columns = options.columns || 5;
      this.tileWidth = options.tileWidth || 200;
      this.tileHeight = options.tileHeight || 132;
      this.gap = options.gap || 18;
      this.radius = options.radius || 14;
      this.tilt = options.tilt !== undefined ? options.tilt : 16;
      this.turn = options.turn !== undefined ? options.turn : -14;
      this.roll = options.roll || 0;
      this.perspective = options.perspective || 1200;
      this.depth = options.depth || 120;
      this.speed = options.speed || 42;
      this.direction = options.direction || 'up';
      this.variance = options.variance !== undefined ? options.variance : 0.45;
      this.parallax = options.parallax !== undefined ? options.parallax : 0.6;
      this.pauseOnHover = !!options.pauseOnHover;
      this.lift = options.lift || 64;
      this.fade = options.fade !== undefined ? options.fade : 0.6;
      this.dim = options.dim !== undefined ? options.dim : 0.55;
      this.grayscale = !!options.grayscale;
      this.overlayColor = options.overlayColor || '#060010';

      this.rafId = null;
      this.lastTs = null;
      this.containerHeight = this.container.clientHeight || 600;
      this.reduced = prefersReducedMotion();

      this.offsets = [];
      this.velocities = [];
      this.hoveredCol = -1;
      this.wallHovered = false;
      this.activeId = null;
      this.pointer = { x: 0, y: 0 };
      this.pointerDamped = { x: 0, y: 0 };

      this.trackRefs = [];
      this.planeRef = null;

      this.init();
      this.createModalUI();
    }

    init() {
      // Set CSS Custom Properties
      this.container.classList.add('drift-wall');
      if (this.reduced) this.container.classList.add('drift-wall--reduced');

      this.container.style.setProperty('--dw-tile-w', `${this.tileWidth}px`);
      this.container.style.setProperty('--dw-tile-h', `${this.tileHeight}px`);
      this.container.style.setProperty('--dw-gap', `${this.gap}px`);
      this.container.style.setProperty('--dw-radius', `${this.radius}px`);
      this.container.style.setProperty('--dw-perspective', `${this.perspective}px`);
      this.container.style.setProperty('--dw-lift', `${this.lift}px`);
      this.container.style.setProperty('--dw-dim', this.dim);
      this.container.style.setProperty('--dw-gray', this.grayscale ? 1 : 0);
      this.container.style.setProperty('--dw-overlay', this.overlayColor);
      this.container.style.setProperty('--dw-edge', `${Math.max(0, (1 - this.fade) * 100)}%`);

      // Partition items into columns
      this.columnItems = Array.from({ length: this.columns }, () => []);
      this.items.forEach((item, i) => {
        this.columnItems[i % this.columns].push(item);
      });
      this.columnItems = this.columnItems.map(col => (col.length ? col : this.items.slice(0, 1)));

      // Calculate column metadata
      const unit = this.tileHeight + this.gap;
      this.columnMeta = this.columnItems.map(col => {
        const copyHeight = Math.max(unit, col.length * unit);
        const copies = Math.max(2, Math.ceil((this.containerHeight * 1.6) / copyHeight) + 1);
        return { copyHeight, copies };
      });

      // Calculate base velocities
      const dirSign = this.direction === 'up' ? 1 : -1;
      this.baseVelocities = this.columnItems.map((_, c) => {
        const altSign = c % 2 === 0 ? 1 : -1;
        return this.speed * columnFactor(c, this.variance) * dirSign * altSign;
      });

      this.offsets = this.columnMeta.map((meta, c) => meta.copyHeight * ((c * 0.37) % 1));
      this.velocities = this.columnItems.map(() => 0);

      this.render();
      this.bindEvents();
      this.startAnimation();
    }

    render() {
      this.container.innerHTML = '';
      const plane = document.createElement('div');
      plane.className = 'drift-wall__plane';
      this.planeRef = plane;

      this.trackRefs = [];

      this.columnItems.forEach((col, c) => {
        const meta = this.columnMeta[c];
        const colEl = document.createElement('div');
        colEl.className = 'drift-wall__col';

        const trackEl = document.createElement('div');
        trackEl.className = 'drift-wall__track';
        this.trackRefs[c] = trackEl;

        for (let copyIndex = 0; copyIndex < meta.copies; copyIndex++) {
          col.forEach((item, itemIndex) => {
            const tileId = `${c}-${copyIndex}-${itemIndex}`;
            const tileEl = document.createElement('div');
            tileEl.className = 'drift-wall__tile';
            tileEl.setAttribute('data-tile-id', tileId);
            tileEl.setAttribute('data-col', c);
            tileEl.tabIndex = 0;
            tileEl.role = 'button';
            tileEl.setAttribute('aria-label', item.title || 'tile');

            const inner = document.createElement('span');
            inner.className = 'drift-wall__inner';

            const img = document.createElement('img');
            img.src = item.image;
            img.alt = item.title || '';
            img.loading = 'lazy';
            img.draggable = false;
            inner.appendChild(img);

            const overlay = document.createElement('span');
            overlay.className = 'drift-wall__overlay';
            overlay.setAttribute('aria-hidden', 'true');
            inner.appendChild(overlay);

            if (item.title) {
              const titleEl = document.createElement('span');
              titleEl.className = 'drift-wall__tile-title';
              titleEl.textContent = item.title;
              inner.appendChild(titleEl);
            }

            tileEl.appendChild(inner);

            tileEl.addEventListener('focus', () => this.activate(tileId, c));
            tileEl.addEventListener('blur', () => this.release());
            tileEl.addEventListener('click', (e) => {
              e.preventDefault();
              e.stopPropagation();
              this.openModal(item);
            });

            trackEl.appendChild(tileEl);
          });
        }

        colEl.appendChild(trackEl);
        plane.appendChild(colEl);
      });

      this.container.appendChild(plane);
    }

    createModalUI() {
      if (document.getElementById('drift-wall-modal')) return;

      const modal = document.createElement('div');
      modal.id = 'drift-wall-modal';
      modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-xl opacity-0 pointer-events-none transition-all duration-300';
      modal.innerHTML = `
        <div class="relative w-full max-w-xl bg-zinc-900 border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-950/50 transform scale-95 transition-transform duration-300" id="drift-wall-modal-card">
          <button id="drift-wall-modal-close" class="absolute top-5 right-5 w-9 h-9 rounded-full bg-zinc-800 text-zinc-400 hover:text-white hover:bg-purple-600 transition-colors flex items-center justify-center font-bold text-base">&times;</button>
          
          <div class="rounded-2xl overflow-hidden mb-6 h-56 w-full border border-white/10 relative">
            <img id="drift-wall-modal-img" src="" alt="" class="w-full h-full object-cover" />
            <span id="drift-wall-modal-cat" class="absolute top-4 left-4 text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-purple-600/90 text-white backdrop-blur-md shadow-lg border border-purple-400/30">Category</span>
          </div>

          <h3 id="drift-wall-modal-title" class="font-display font-bold text-2xl sm:text-3xl text-white mb-3 leading-tight">Project Title</h3>
          
          <div id="drift-wall-modal-tags" class="flex flex-wrap gap-2 mb-4"></div>

          <p id="drift-wall-modal-desc" class="text-zinc-300 text-sm leading-relaxed mb-6 font-light">Project description goes here...</p>

          <div class="flex items-center justify-between pt-4 border-t border-zinc-800">
            <span class="text-xs text-purple-400 font-mono">Sushant Work Showcase</span>
            <button id="drift-wall-modal-btn" class="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-medium px-5 py-2.5 rounded-full shadow-lg shadow-purple-500/25 hover:from-purple-500 hover:to-indigo-500 transition-all">Close Details</button>
          </div>
        </div>
      `;

      document.body.appendChild(modal);

      const closeBtn = document.getElementById('drift-wall-modal-close');
      const actionBtn = document.getElementById('drift-wall-modal-btn');

      const closeModal = () => {
        modal.classList.add('opacity-0', 'pointer-events-none');
        const card = document.getElementById('drift-wall-modal-card');
        if (card) card.classList.add('scale-95');
      };

      closeBtn.addEventListener('click', closeModal);
      actionBtn.addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
      });
    }

    openModal(item) {
      const modal = document.getElementById('drift-wall-modal');
      const card = document.getElementById('drift-wall-modal-card');
      const img = document.getElementById('drift-wall-modal-img');
      const cat = document.getElementById('drift-wall-modal-cat');
      const title = document.getElementById('drift-wall-modal-title');
      const tagsContainer = document.getElementById('drift-wall-modal-tags');
      const desc = document.getElementById('drift-wall-modal-desc');

      if (!modal || !item) return;

      img.src = item.image;
      img.alt = item.title || '';
      cat.textContent = item.category || 'Project';
      title.textContent = item.title || 'Untitled Project';
      desc.textContent = item.description || 'Interactive showcase project engineered by Sushant.';

      tagsContainer.innerHTML = '';
      if (item.tags && Array.isArray(item.tags)) {
        item.tags.forEach(tag => {
          const badge = document.createElement('span');
          badge.className = 'text-xs bg-purple-500/10 text-purple-300 border border-purple-500/30 px-3 py-1 rounded-full font-medium';
          badge.textContent = tag;
          tagsContainer.appendChild(badge);
        });
      }

      modal.classList.remove('opacity-0', 'pointer-events-none');
      if (card) card.classList.remove('scale-95');
    }

    bindEvents() {
      this.onPointerMove = (e) => {
        const rect = this.container.getBoundingClientRect();
        if (!rect) return;
        if (this.parallax > 0 && !this.reduced) {
          this.pointer.x = (e.clientX - rect.left) / rect.width - 0.5;
          this.pointer.y = (e.clientY - rect.top) / rect.height - 0.5;
        }

        const hit = document.elementFromPoint(e.clientX, e.clientY);
        const tile = hit && hit.closest ? hit.closest('[data-tile-id]') : null;
        if (!tile) return;
        const id = tile.dataset.tileId;
        if (id === this.activeId) return;

        this.activate(id, Number(tile.dataset.col));
      };

      this.onPointerEnter = () => {
        this.wallHovered = true;
      };

      this.onPointerLeave = () => {
        this.wallHovered = false;
        this.pointer = { x: 0, y: 0 };
        this.release();
      };

      this.container.addEventListener('pointermove', this.onPointerMove);
      this.container.addEventListener('pointerenter', this.onPointerEnter);
      this.container.addEventListener('pointerleave', this.onPointerLeave);

      this.onResize = () => {
        this.containerHeight = this.container.clientHeight || 600;
      };
      window.addEventListener('resize', this.onResize);
    }

    activate(id, colIndex) {
      if (this.activeId) {
        const prev = this.container.querySelector(`[data-tile-id="${this.activeId}"]`);
        if (prev) prev.classList.remove('is-active');
      }
      this.activeId = id;
      this.hoveredCol = colIndex;

      const curr = this.container.querySelector(`[data-tile-id="${id}"]`);
      if (curr) curr.classList.add('is-active');
    }

    release() {
      if (this.activeId) {
        const prev = this.container.querySelector(`[data-tile-id="${this.activeId}"]`);
        if (prev) prev.classList.remove('is-active');
      }
      this.activeId = null;
      this.hoveredCol = -1;
    }

    applyPlaneTransform(px, py) {
      if (!this.planeRef) return;
      this.planeRef.style.transform =
        `translate(-50%, -50%) scale(1.18) ` +
        `rotateX(${this.tilt + py}deg) rotateY(${this.turn + px}deg) rotateZ(${this.roll}deg) ` +
        `translateZ(${-this.depth}px)`;
    }

    startAnimation() {
      const animate = (ts) => {
        if (this.lastTs === null) this.lastTs = ts;
        const dt = Math.min(0.05, Math.max(0, ts - this.lastTs) / 1000);
        this.lastTs = ts;

        const maxTilt = this.parallax * 8;
        const targetX = this.pointer.x * maxTilt;
        const targetY = -this.pointer.y * maxTilt;
        const damp = 1 - Math.exp(-dt / 0.12);

        this.pointerDamped.x += (targetX - this.pointerDamped.x) * damp;
        this.pointerDamped.y += (targetY - this.pointerDamped.y) * damp;

        this.applyPlaneTransform(this.pointerDamped.x, this.pointerDamped.y);

        if (!this.reduced) {
          for (let c = 0; c < this.trackRefs.length; c++) {
            const meta = this.columnMeta[c];
            if (!meta) continue;

            const paused = this.wallHovered && this.pauseOnHover;
            const factor = paused || this.hoveredCol === c ? 0 : 1;
            const target = this.baseVelocities[c] * factor;

            const ease = 1 - Math.exp(-dt / (target === 0 ? 0.16 : 0.28));
            this.velocities[c] += (target - this.velocities[c]) * ease;

            let next = (this.offsets[c] ?? 0) + this.velocities[c] * dt;
            next = ((next % meta.copyHeight) + meta.copyHeight) % meta.copyHeight;
            this.offsets[c] = next;

            const el = this.trackRefs[c];
            if (el) el.style.transform = `translate3d(0, ${-next}px, 0)`;
          }
        }

        this.rafId = requestAnimationFrame(animate);
      };

      this.rafId = requestAnimationFrame(animate);
    }

    destroy() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.container.removeEventListener('pointermove', this.onPointerMove);
      this.container.removeEventListener('pointerenter', this.onPointerEnter);
      this.container.removeEventListener('pointerleave', this.onPointerLeave);
      window.removeEventListener('resize', this.onResize);
    }
  }

  global.DriftWall = DriftWall;
})(typeof window !== 'undefined' ? window : this);
