(function (global) {
  function initClickSpark(options = {}) {
    const {
      sparkColor = '#C084FC',
      sparkSize = 12,
      sparkRadius = 25,
      sparkCount = 10,
      duration = 450,
      easing = 'ease-out',
      extraScale = 1.2
    } = options;

    const canvas = document.createElement('canvas');
    canvas.id = 'click-spark-canvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '99999';
    canvas.style.userSelect = 'none';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let sparks = [];
    let animating = false;
    let pixelRatio = 1;

    function resizeCanvas() {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(window.innerWidth * pixelRatio);
      canvas.height = Math.round(window.innerHeight * pixelRatio);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function easeFunc(t) {
      switch (easing) {
        case 'linear':
          return t;
        case 'ease-in':
          return t * t;
        case 'ease-in-out':
          return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        default:
          return t * (2 - t);
      }
    }

    function draw(timestamp) {
      if (sparks.length === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        animating = false;
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      sparks = sparks.filter(spark => {
        const elapsed = timestamp - spark.startTime;
        if (elapsed >= duration) return false;

        const progress = elapsed / duration;
        const eased = easeFunc(progress);

        const currentDistance = eased * sparkRadius * extraScale * pixelRatio;
        const lineLength = sparkSize * (1 - eased) * pixelRatio;

        const x1 = spark.x * pixelRatio + currentDistance * Math.cos(spark.angle);
        const y1 = spark.y * pixelRatio + currentDistance * Math.sin(spark.angle);
        const x2 = spark.x * pixelRatio + (currentDistance + lineLength) * Math.cos(spark.angle);
        const y2 = spark.y * pixelRatio + (currentDistance + lineLength) * Math.sin(spark.angle);

        ctx.strokeStyle = spark.color || sparkColor;
        ctx.lineWidth = 2.5 * pixelRatio;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        return true;
      });

      if (sparks.length > 0) {
        requestAnimationFrame(draw);
      } else {
        animating = false;
      }
    }

    window.addEventListener('click', e => {
      const x = e.clientX;
      const y = e.clientY;
      const now = performance.now();
      const palette = ['#C084FC', '#A855F7', '#E879F9', '#FFFFFF', '#818CF8'];

      const newSparks = Array.from({ length: sparkCount }, (_, i) => ({
        x,
        y,
        angle: (2 * Math.PI * i) / sparkCount,
        startTime: now,
        color: palette[i % palette.length]
      }));

      sparks.push(...newSparks);
      if (!animating) {
        animating = true;
        requestAnimationFrame(draw);
      }
    });
  }

  global.initClickSpark = initClickSpark;
})(typeof window !== 'undefined' ? window : this);
