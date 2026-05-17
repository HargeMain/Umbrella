  setTimeout(() => {
      document.getElementById('boot').classList.add('hidden');
      setTimeout(() => {
        document.getElementById('boot').remove();
        init();
      }, 600);
    }, 3500);

    function updateClock() {
      const now = new Date();
      const h   = String(now.getHours()).padStart(2, '0');
      const m   = String(now.getMinutes()).padStart(2, '0');
      const s   = String(now.getSeconds()).padStart(2, '0');
      const el  = document.getElementById('clock');
      if (el) el.textContent = `${h}:${m}:${s}`;
    }
    setInterval(updateClock, 1000);
    updateClock();

    function init() {
      document.querySelectorAll('.hero-stat-num').forEach(el => {
        const target   = parseInt(el.dataset.target);
        const duration = 2000;
        const start    = performance.now();
        const animate  = (t) => {
          const progress = Math.min((t - start) / duration, 1);
          const ease     = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * ease);
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      });

      const bossEl       = document.getElementById('bossPct');
      const bossObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const start    = performance.now();
            const duration = 1800;
            const animate  = (t) => {
              const progress = Math.min((t - start) / duration, 1);
              const ease     = 1 - Math.pow(1 - progress, 3);
              bossEl.textContent = (40.9 * ease).toFixed(1) + '%';
              if (progress < 1) requestAnimationFrame(animate);
            };
            requestAnimationFrame(animate);
            bossObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      bossObserver.observe(bossEl);

      const inViewObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            const fill = entry.target.querySelector('.virus-bar-fill');
            if (fill) {
              const pct = parseFloat(entry.target.dataset.pct);
              setTimeout(() => fill.style.width = pct + '%', 100);
            }
            const featFill = entry.target.querySelector('.feat-bar-fill');
            if (featFill) {
              const val = parseFloat(entry.target.dataset.val);
              setTimeout(() => featFill.style.width = val + '%', 100);
            }
            inViewObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

      document.querySelectorAll('.virus-row, .cat-card, .feat-row').forEach(el => {
        inViewObserver.observe(el);
      });

      const timelineData = [
        { y: 1996, c: 14 }, { y: 1998, c: 24 }, { y: 1999, c: 15 }, { y: 2000, c: 24 },
        { y: 2002, c: 20 }, { y: 2003, c: 12 }, { y: 2004, c: 1  }, { y: 2005, c: 25 },
        { y: 2009, c: 26 }, { y: 2012, c: 48 }, { y: 2015, c: 18 }, { y: 2017, c: 21 },
        { y: 2019, c: 7  }, { y: 2020, c: 6  }, { y: 2021, c: 29 }, { y: 2023, c: 28 },
      ];
      const tl       = document.getElementById('timeline');
      const maxCount = Math.max(...timelineData.map(d => d.c));

      timelineData.forEach(d => {
        const bar = document.createElement('div');
        bar.className = 'tl-bar';
        bar.innerHTML = `
          <div class="tl-bar-container">
            <div class="tl-bar-fill" data-h="${(d.c / maxCount) * 100}">
              <div class="tl-count">${d.c}</div>
            </div>
          </div>
          <div class="tl-year">${d.y}</div>
        `;
        tl.appendChild(bar);
      });

      const tlObserver = new IntersectionObserver((entries) => {
        entries.forEach(() => {
          const bars = document.querySelectorAll('.tl-bar');
          bars.forEach((b, i) => {
            setTimeout(() => {
              b.classList.add('in-view');
              const fill = b.querySelector('.tl-bar-fill');
              fill.style.height = fill.dataset.h + '%';
            }, i * 80);
          });
          tlObserver.unobserve(tl);
        });
      }, { threshold: 0.2 });
      tlObserver.observe(tl);
    }