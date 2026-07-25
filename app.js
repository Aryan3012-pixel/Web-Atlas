/**
 * ATLAS Platform Main Interactive Engine
 * Real Estate Co-ownership Business Logic
 * - Filterable Property Portfolio (Real High-Res Building & Land Images)
 * - Dynamic ROI Investment Calculator & Live SVG Chart
 * - Digital Property Deed & Share Certificate Viewer
 * - Regional Growth Map
 * - Dashboard & FAQ Accordion
 */

(function () {
  'use strict';

  // Real Estate Property Portfolio Database (Real Property Images)
  const propertiesData = [
    {
      id: 1,
      title: "Azure Heights, Mumbai",
      type: "RESIDENTIAL",
      minInvest: "₹10,000",
      projectedRoi: "14.2%",
      fundedPercent: 82,
      location: "Worli, Mumbai",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      badgeColor: "bg-primary/20 text-primary-fixed-dim border-primary/30",
      description: "Ultra-luxury high-rise residential apartment complex located in Mumbai's premium coastal line with high monthly rental yield."
    },
    {
      id: 2,
      title: "Tech-Logistics Hub",
      type: "INDUSTRIAL",
      minInvest: "₹25,000",
      projectedRoi: "18.5%",
      fundedPercent: 45,
      location: "Bhiwandi, Maharashtra",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
      badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
      description: "Modern grade-A industrial warehouse leased to top e-commerce companies on long-term corporate leases."
    },
    {
      id: 3,
      title: "Neo-Corridor Alpha",
      type: "SMART CITY",
      minInvest: "₹10,000",
      projectedRoi: "21.0%",
      fundedPercent: 12,
      location: "Outer Ring Road, Bangalore",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      badgeColor: "bg-primary/20 text-primary-fixed-dim border-primary/30",
      description: "Integrated commercial tech park and modern green township in Bangalore's fastest growing IT hub."
    },
    {
      id: 4,
      title: "Cyber Tower One",
      type: "COMMERCIAL",
      minInvest: "₹15,000",
      projectedRoi: "16.8%",
      fundedPercent: 94,
      location: "Gachibowli, Hyderabad",
      image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=800&q=80",
      badgeColor: "bg-primary/20 text-primary-fixed-dim border-primary/30",
      description: "High-tech glass commercial office skyscraper occupied by Fortune 500 MNC tech tenants."
    },
    {
      id: 5,
      title: "Eco Valley Reserve",
      type: "LAND BANK",
      minInvest: "₹10,000",
      projectedRoi: "24.5%",
      fundedPercent: 30,
      location: "Pune Express Corridor, Pune",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
      badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
      description: "High-value open land plot located along Pune's major growth highway earmarked for commercial development."
    },
    {
      id: 6,
      title: "Aura Oceanfront Residences",
      type: "RESIDENTIAL",
      minInvest: "₹12,500",
      projectedRoi: "15.4%",
      fundedPercent: 68,
      location: "North Goa Beach Strip",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
      badgeColor: "bg-primary/20 text-primary-fixed-dim border-primary/30",
      description: "Premium vacation villas yielding strong seasonal rental returns and steady land appreciation."
    }
  ];

  // --- 1. Investment Universe Filtering ---
  function initAssetFilters() {
    const filterButtons = document.querySelectorAll('.asset-filter-btn');
    const container = document.getElementById('assets-grid-container');
    if (!container) return;

    function renderAssets(filter = 'ALL') {
      container.innerHTML = '';
      const filtered = filter === 'ALL' 
        ? propertiesData 
        : propertiesData.filter(p => p.type === filter);

      filtered.forEach(asset => {
        const card = document.createElement('div');
        card.className = "glass group relative overflow-hidden rounded-xl border border-white/5 hover:border-primary/40 transition-all duration-500 cursor-pointer";
        card.setAttribute('data-id', asset.id);
        card.innerHTML = `
          <div class="h-64 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style="background-image: url('${asset.image}')"></div>
          <div class="absolute inset-0 bg-gradient-to-t from-surface-dim via-transparent to-transparent"></div>
          <div class="absolute top-4 right-4">
            <span class="${asset.badgeColor} text-label-sm font-mono-data px-3 py-1 rounded-full backdrop-blur-md border">${asset.type}</span>
          </div>
          <div class="relative p-6 -mt-16 glass mx-4 mb-4 rounded-lg">
            <h3 class="font-bold text-xl mb-1 group-hover:text-primary transition-colors">${asset.title}</h3>
            <p class="text-xs text-on-surface-variant mb-3 font-mono-data">${asset.location}</p>
            <div class="grid grid-cols-2 gap-4 text-label-sm">
              <div>
                <span class="text-on-surface-variant block uppercase text-[10px]">Min Investment</span>
                <span class="text-on-surface font-bold text-base">${asset.minInvest}</span>
              </div>
              <div>
                <span class="text-on-surface-variant block uppercase text-[10px]">Projected Rental ROI</span>
                <span class="text-primary font-bold text-base">${asset.projectedRoi}</span>
              </div>
            </div>
            <div class="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
              <span class="text-label-sm font-mono-data text-on-surface-variant">${asset.fundedPercent}% Funded</span>
              <div class="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div class="h-full bg-primary shadow-[0_0_8px_#00d9ff]" style="width: ${asset.fundedPercent}%"></div>
              </div>
            </div>
          </div>
        `;

        card.addEventListener('click', () => openAssetModal(asset));
        container.appendChild(card);
      });
    }

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => {
          b.classList.remove('bg-primary', 'text-on-primary-fixed', 'font-bold');
          b.classList.add('glass', 'text-on-surface-variant');
        });
        btn.classList.remove('glass', 'text-on-surface-variant');
        btn.classList.add('bg-primary', 'text-on-primary-fixed', 'font-bold');

        const category = btn.getAttribute('data-filter') || 'ALL';
        renderAssets(category);
      });
    });

    renderAssets('ALL');
  }

  // --- 2. Dynamic ROI Investment Calculator ---
  function initRoiCalculator() {
    const amountSlider = document.getElementById('calc-amount-slider');
    const horizonSlider = document.getElementById('calc-horizon-slider');
    const amountDisplay = document.getElementById('calc-amount-display');
    const horizonDisplay = document.getElementById('calc-horizon-display');

    const totalValEl = document.getElementById('calc-total-val');
    const capGainEl = document.getElementById('calc-cap-gain');
    const monthlyYieldEl = document.getElementById('calc-monthly-yield');
    const svgChartPath = document.getElementById('calc-chart-path');

    if (!amountSlider || !horizonSlider) return;

    function calculate() {
      const initial = parseFloat(amountSlider.value);
      const years = parseInt(horizonSlider.value);
      const roiRate = 0.124; // 12.4% avg ROI

      amountDisplay.innerText = `₹${initial.toLocaleString('en-IN')}`;
      horizonDisplay.innerText = `${years} Year${years > 1 ? 's' : ''}`;

      // Compound valuation
      const futureVal = initial * Math.pow(1 + roiRate, years);
      const gain = futureVal - initial;
      const monthlyYield = (futureVal * roiRate) / 12;

      totalValEl.innerText = `₹${Math.round(futureVal).toLocaleString('en-IN')}`;
      capGainEl.innerText = `+₹${Math.round(gain).toLocaleString('en-IN')}`;
      monthlyYieldEl.innerText = `₹${Math.round(monthlyYield).toLocaleString('en-IN')}`;

      // SVG path line graph
      if (svgChartPath) {
        let points = [];
        const steps = 10;
        const width = 300;
        const height = 100;

        for (let i = 0; i <= steps; i++) {
          const t = (i / steps) * years;
          const val = initial * Math.pow(1 + roiRate, t);
          const x = (i / steps) * width;
          const maxVal = initial * Math.pow(1 + roiRate, 15);
          const y = height - ((val / maxVal) * (height - 20) + 10);
          points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
        }

        svgChartPath.setAttribute('d', `M ${points.join(' L ')}`);
      }
    }

    amountSlider.addEventListener('input', calculate);
    horizonSlider.addEventListener('input', calculate);
    calculate();
  }

  // --- 3. Digital Deed Card 3D Tilt ---
  function initHoloCard() {
    const card = document.getElementById('holographic-nft-card');
    if (!card) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -18;
      const rotateY = ((x - centerX) / centerX) * 18;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(12deg) rotateY(12deg) scale3d(1, 1, 1)`;
    });
  }

  // --- 4. Interactive Growth Map Pins ---
  function initMapPins() {
    const pins = document.querySelectorAll('.map-pin-hotspot');
    const infoTitle = document.getElementById('map-info-title');
    const infoDesc = document.getElementById('map-info-desc');
    const infoYield = document.getElementById('map-info-yield');

    if (!pins.length) return;

    const pinDetails = {
      ncr: { title: "Northern Tech Hub (Gurgaon-Noida)", desc: "High commercial demand along Dwarka Expressway.", yield: "12.8% Annual Yield" },
      mumbai: { title: "Western Financial Corridor (Mumbai-Pune)", desc: "Luxury residential and logistics warehouses.", yield: "15.4% Annual Yield" },
      blr: { title: "Southern Innovation Valley (Bangalore-Hyd)", desc: "Commercial tech parks backed by corporate leases.", yield: "18.2% Annual Yield" }
    };

    pins.forEach(pin => {
      pin.addEventListener('click', () => {
        const key = pin.getAttribute('data-region');
        if (pinDetails[key] && infoTitle && infoDesc && infoYield) {
          infoTitle.innerText = pinDetails[key].title;
          infoDesc.innerText = pinDetails[key].desc;
          infoYield.innerText = pinDetails[key].yield;
          
          pins.forEach(p => p.classList.remove('ring-4', 'ring-primary'));
          pin.classList.add('ring-4', 'ring-primary');
        }
      });
    });
  }

  // --- 5. Dashboard Preview Tabs ---
  function initDashboardTabs() {
    const tabs = document.querySelectorAll('.dash-tab-btn');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => {
          t.classList.remove('bg-primary/10', 'text-primary', 'font-bold');
          t.classList.add('hover:bg-white/5', 'text-on-surface-variant');
        });
        tab.classList.remove('hover:bg-white/5', 'text-on-surface-variant');
        tab.classList.add('bg-primary/10', 'text-primary', 'font-bold');
      });
    });
  }

  // --- 6. Modal Dialog Manager ---
  function openAssetModal(asset) {
    const modal = document.getElementById('asset-detail-modal');
    if (!modal) return;

    document.getElementById('modal-asset-img').src = asset.image;
    document.getElementById('modal-asset-title').innerText = asset.title;
    document.getElementById('modal-asset-type').innerText = asset.type;
    document.getElementById('modal-asset-location').innerText = asset.location;
    document.getElementById('modal-asset-min').innerText = asset.minInvest;
    document.getElementById('modal-asset-roi').innerText = asset.projectedRoi;
    document.getElementById('modal-asset-desc').innerText = asset.description;
    document.getElementById('modal-asset-progress').style.width = `${asset.fundedPercent}%`;
    document.getElementById('modal-asset-funded-text').innerText = `${asset.fundedPercent}% Funded`;

    modal.classList.remove('hidden');
  }

  function initModals() {
    const closeBtns = document.querySelectorAll('.close-modal-btn');
    closeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.modal-overlay');
        if (modal) modal.classList.add('hidden');
      });
    });

    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.add('hidden');
        }
      });
    });

    const demoBtns = document.querySelectorAll('.trigger-demo-modal');
    const demoModal = document.getElementById('demo-video-modal');
    demoBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (demoModal) demoModal.classList.remove('hidden');
      });
    });
  }

  // --- 7. FAQ Accordion Toggle ---
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
      const btn = item.querySelector('.faq-btn');
      const content = item.querySelector('.faq-content');
      const icon = item.querySelector('.faq-icon');

      if (btn && content) {
        btn.addEventListener('click', () => {
          const isOpen = !content.classList.contains('hidden');
          
          document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
          document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)');

          if (!isOpen) {
            content.classList.remove('hidden');
            if (icon) icon.style.transform = 'rotate(180deg)';
          }
        });
      }
    });
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    initAssetFilters();
    initRoiCalculator();
    initHoloCard();
    initMapPins();
    initDashboardTabs();
    initModals();
    initFaqAccordion();
  });

})();
