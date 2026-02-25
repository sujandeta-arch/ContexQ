/* ============================================================
   CONTEXQ INTERACTIVE HUB  —  hub.js
   Real Earth globe (Three.js) + GSAP + sector & pill interactions
   ============================================================ */
'use strict';

/* ──────────────────────────────────────────────────────────
   1. SECTOR DATA
─────────────────────────────────────────────────────────── */
var SECTORS = {
  banking: {
    name: 'Banking & Financial Services', badge: 'Banking',
    page: 'usecase.html',
    color: '#3b82f6',
    belief: 'Financial crime is network-based, not transaction-based. The crime lives in the connections — shell companies, shared addresses, layered flows — invisible when you look at transactions one by one.',
    useCases: [
      { id:'01', title:'Financial Crime & AML',
        hook:'Detect money laundering rings invisible to rules-based monitoring',
        challenge:'Layering schemes exploit siloed monitoring. Each transaction looks clean in isolation. Regulators demand explainable decisions, not black-box scores.',
        solution:'ContexQ\'s entity graph connects accounts, beneficial owners, and transaction flows. Ring structures and circular flows are detected in real time with a full, auditable trail.',
        wantLess:'Fewer false positives (currently 95%+), less manual investigation time, less black-box AI.',
        wantMore:'Network-level context per alert, pre-loaded investigation packs, OOB typologies (FATF, Wolfsberg).' },
      { id:'02', title:'KYC & Customer Onboarding',
        hook:'Automate identity resolution and PEP/sanctions screening at scale',
        challenge:'KYC is slow, manual, and misses cross-product entity relationships — creating compliance risk and poor CX.',
        solution:'Automated golden record creation with real-time PEP/sanctions graph screening and full lineage trace.',
        wantLess:'Less repetitive document collection, fewer duplicate records, less onboarding time.',
        wantMore:'Automated match justification, deeper relationship graph, ongoing monitoring.' },
      { id:'03', title:'Customer 360',
        hook:'Build a real-time unified profile across every product and channel',
        challenge:'Customer data scattered across retail, private banking, and digital creates conflicting profiles.',
        solution:'Real-time entity resolution delivers a unified profile enriched with a relationship graph enabling next-best-action.',
        wantLess:'Less fragmented data, fewer conflicting records, less data latency.',
        wantMore:'A living 360 view updating in real time with household and counterparty context.' },
      { id:'04', title:'Credit Risk & Lending',
        hook:'Surface related-party and network risk invisible to traditional scoring',
        challenge:'Traditional credit scoring misses related-party exposure and early-warning signals in the entity network.',
        solution:'Network-enriched credit models factor in entity relationships and ownership chains catching concentration risk early.',
        wantLess:'Less reliance on bureau data alone, fewer surprise NPL events.',
        wantMore:'Network-aware scoring, early-warning signals, explainable output for credit committees.' }
    ]
  },
  insurance: {
    name: 'Insurance', badge: 'Insurance',
    page: 'usecase.html',
    color: '#818cf8',
    belief: 'Insurance fraud does not operate claim-by-claim. Organized rings share lawyers, garages, and addresses across hundreds of claims. The fraud is in the network — only visible when you connect the data.',
    useCases: [
      { id:'01', title:'Claims Fraud Detection',
        hook:'Surface organized fraud rings before payment is processed',
        challenge:'Organized fraud rings share service providers, addresses, and legal representation across many claims.',
        solution:'Network analysis across claimants, providers, and policies surfaces rings. Pre-payment fraud scoring with full explainability.',
        wantLess:'Less post-payment fraud recovery, fewer manual investigator hours on noise.',
        wantMore:'Pre-payment decisioning, network visualization for SIU, automatic case prioritization.' },
      { id:'02', title:'Underwriting Risk Scoring',
        hook:'Enrich underwriting with real-time entity and relationship context',
        challenge:'Underwriting models use thin data with no relationship context, missing correlated risks.',
        solution:'Contextual AI enriches underwriting with entity graph signals and third-party data fusion.',
        wantLess:'Less adverse selection, fewer pricing surprises.',
        wantMore:'Dynamic risk scoring, portfolio correlation detection, explainable model output.' },
      { id:'03', title:'Customer Lifetime Value',
        hook:'Understand the full household and relationship value of every customer',
        challenge:'Insurers hold multiple policies per household but cannot link them — missing cross-sell opportunities.',
        solution:'Entity resolution links household members and life events enabling true LTV modeling.',
        wantLess:'Less churn from unrecognized loyalty, fewer missed cross-sell moments.',
        wantMore:'A unified household view identifying relationship-level opportunity.' },
      { id:'04', title:'Reinsurance Exposure Mapping',
        hook:'Map concentration risk across your full reinsurance book',
        challenge:'Reinsurance books hide geographic and counterparty concentration risks only visible during a major loss event.',
        solution:'Entity graph maps policyholder-to-reinsurer exposure chains with real-time concentration risk and scenario modeling.',
        wantLess:'Less surprise exposure concentration, fewer post-event fire-fighting exercises.',
        wantMore:'Live concentration dashboards, automated exposure alerts, what-if scenario modeling.' }
    ]
  },
  telecom: {
    name: 'Telecom', badge: 'Telecom',
    page: 'usecase.html',
    color: '#22d3ee',
    belief: 'Telecom fraud exploits the gap between systems — retail, digital, support, and billing never fully communicate. Identity is fractured by design. ContexQ stitches it back together in real time.',
    useCases: [
      { id:'01', title:'SIM Swap & Account Takeover',
        hook:'Detect identity fraud before port or swap is completed',
        challenge:'Fraudsters exploit information gaps between retail stores, digital channels, and customer support.',
        solution:'Real-time identity graph detects inconsistent subscriber signals across channels and flags high-risk SIM activity before completion.',
        wantLess:'Less account takeover liability, fewer regulatory fines.',
        wantMore:'Real-time cross-channel identity signals, automated friction injection, full audit trail.' },
      { id:'02', title:'Subscriber Identity Resolution',
        hook:'One golden subscriber record across prepaid, postpaid, and digital',
        challenge:'Subscribers interact across prepaid, postpaid, and IoT plans creating duplicate records and inability to understand true customer value.',
        solution:'Automated entity resolution creates a golden subscriber record across all products enabling true LTV and churn prediction.',
        wantLess:'Less duplicate outreach, fewer conflicting subscriber records.',
        wantMore:'A unified subscriber entity updating in real time across all products.' },
      { id:'03', title:'Revenue Assurance',
        hook:'Detect leakage, interconnect fraud, and subscription abuse',
        challenge:'Revenue leakage from billing errors and interconnect fraud goes undetected because CDRs and billing data live in separate silos.',
        solution:'End-to-end entity reconciliation across CDRs, billing events, and network topology surfaces leakage patterns in near real time.',
        wantLess:'Less undetected revenue leakage, fewer manual reconciliation workflows.',
        wantMore:'Automated leakage detection with root cause, interconnect fraud alerts.' },
      { id:'04', title:'Network Topology Risk',
        hook:'Map infrastructure dependencies and cascade failure risk',
        challenge:'Network engineers cannot see the full dependency graph between infrastructure, customers, and services — making resilience planning reactive.',
        solution:'ContexQ maps infrastructure entities to customers and services enabling proactive risk scoring and outage impact modeling.',
        wantLess:'Less reactive incident management, fewer service-level breaches.',
        wantMore:'Live topology risk map, outage impact prediction, automated escalation.' }
    ]
  },
  supply: {
    name: 'Supply Chain', badge: 'Supply Chain',
    page: 'supplychain.html',
    color: '#34d399',
    belief: 'Supply chain disruptions do not start at Tier 1. They start at Tier 3 — a single-source supplier in a conflict zone that nobody in procurement has heard of. Visibility requires network intelligence, not spreadsheets.',
    useCases: [
      { id:'01', title:'Supplier Network Mapping',
        hook:'Full Tier N supplier visibility — not just Tier 1',
        challenge:'Tier 2 and Tier 3 supplier dependencies are completely opaque, creating hidden concentration risks.',
        solution:'Entity graph maps the full supplier network across all tiers using corporate registry and trade data with real-time risk scoring.',
        wantLess:'Less blind-spot exposure, fewer crisis-driven sourcing decisions.',
        wantMore:'Full supplier network map, live risk scoring, automated alternative-source recommendations.' },
      { id:'02', title:'Sanctions & ESG Screening',
        hook:'Screen your full supply chain for sanctions, ESG, and ownership risk',
        challenge:'Sanctioned entities and ESG violations hide behind layers of subsidiaries invisible to name-only screening.',
        solution:'Ownership graph traversal screens suppliers against sanctions lists, beneficial owner databases, and ESG registries across all tiers.',
        wantLess:'Less regulatory fine exposure, fewer reputational risks from ESG violations.',
        wantMore:'Continuous screening that updates with ownership changes, clear evidence trails.' },
      { id:'03', title:'Procurement Fraud Detection',
        hook:'Detect shell companies, related-party transactions, and bid rigging',
        challenge:'Shell companies, related-party vendor relationships, and invoice fraud go undetected in fragmented ERP systems.',
        solution:'Vendor entity resolution and ownership graph flags related-party relationships and suspicious award patterns automatically.',
        wantLess:'Less procurement fraud loss, fewer related-party conflicts.',
        wantMore:'Automated vendor relationship graph, bid anomaly scoring, continuous vendor risk monitoring.' },
      { id:'04', title:'Supply Chain Resilience Scoring',
        hook:'Predict disruption risk before it cascades into operations',
        challenge:'Operations teams have no early-warning system for supplier distress — they find out when delivery fails.',
        solution:'Contextual AI monitors supplier entities for financial distress signals and delivery pattern changes triggering alerts weeks before failure.',
        wantLess:'Less reactive crisis management, fewer stock-out events.',
        wantMore:'Continuous supplier health scoring, early-warning alerts, scenario modeling.' }
    ]
  },
  government: {
    name: 'Government', badge: 'Government',
    page: 'usecase.html',
    color: '#fbbf24',
    belief: 'Government data is the most fragmented on earth — agencies do not share, formats do not align, and citizens exist in dozens of systems simultaneously. The cost of that fragmentation is fraud, inefficiency, and failed services.',
    useCases: [
      { id:'01', title:'Benefits & Tax Fraud Detection',
        hook:'Surface fraud networks that operate across agency boundaries',
        challenge:'Benefits fraud and tax evasion networks operate across multiple citizen identities and agencies invisible to siloed analysis.',
        solution:'Cross-agency entity resolution surfaces fraudulent identity networks using privacy-compliant data linkage with full audit trail.',
        wantLess:'Less benefit overpayment, fewer fraudulent tax claims.',
        wantMore:'Cross-agency network intelligence, privacy-preserving data linkage, explainable alerts.' },
      { id:'02', title:'Citizen Identity Resolution',
        hook:'One trusted citizen record across all agencies and services',
        challenge:'Citizens interact with dozens of services using inconsistent identity data, creating duplicate records and service failures.',
        solution:'Privacy-by-design entity resolution creates a single golden citizen record queryable by authorized agencies while preserving sovereignty.',
        wantLess:'Less duplicate service delivery, fewer identity-driven service failures.',
        wantMore:'A federated citizen identity fabric respecting data sovereignty and enabling real-time resolution.' },
      { id:'03', title:'National Security Intelligence',
        hook:'Connect signals across agencies for national security decisioning',
        challenge:'Threat actors exploit information boundaries between intelligence, law enforcement, and border agencies.',
        solution:'Secure, policy-controlled entity graph links threat signals across agencies with full access logging without centralizing sensitive data.',
        wantLess:'Less missed threat signal due to siloing.',
        wantMore:'Federated, privacy-preserving graph intelligence with strict access controls and full audit trails.' },
      { id:'04', title:'Public Procurement Oversight',
        hook:'Detect corruption and related-party risk in public spending',
        challenge:'Public procurement corruption is difficult to detect when contract and vendor data lives across dozens of agencies.',
        solution:'Vendor entity resolution and ownership graph audits public procurement surfacing suspicious award patterns and beneficial owner conflicts.',
        wantLess:'Less corruption exposure, fewer audit findings.',
        wantMore:'Continuous procurement integrity monitoring, automated beneficial owner checks.' }
    ]
  }
};

/* ──────────────────────────────────────────────────────────
   2. GLOBE INFO PANE DATA (Purpose / Team / Use Cases overview)
─────────────────────────────────────────────────────────── */
var INFO_PANES = {
  purpose: {
    badge: 'Purpose',
    title: 'Our Purpose',
    render: function (body) {
      body.innerHTML =
        '<div class="gip-highlight-box">' +
          '<strong>Our Mission</strong>' +
          '<p>ContexQ empowers organisations to make <em>enlightened decisions</em> by delivering Contextual Decision Intelligence — fusing entity resolution, dynamic knowledge graphs, and explainable AI into a single platform.</p>' +
        '</div>' +
        '<div>' +
          '<div class="gip-section-label">The Problem We Solve</div>' +
          '<p class="gip-section-text">Enterprises sit on vast data lakes but cannot connect the dots across entities, systems, and time. ContexQ bridges that gap — transforming fragmented data into a living, connected context layer that powers real-time decisions.</p>' +
        '</div>' +
        '<div>' +
          '<div class="gip-section-label">Why It Matters</div>' +
          '<p class="gip-section-text">Every financial crime alert, every credit decision, every supply chain disruption — they all share one root cause: a lack of context. ContexQ provides that missing context at enterprise scale.</p>' +
        '</div>' +
        '<div>' +
          '<div class="gip-section-label">Our Approach</div>' +
          '<p class="gip-section-text">We approach every problem from the customer\'s pain point first, then resolve it through technology — combining Out-of-the-Box (OOB) precision with your specific operational context.</p>' +
        '</div>' +
        '<div class="gip-highlight-box">' +
          '<strong>Contextual Decision Intelligence</strong>' +
          '<p>We believe intelligence without context is just noise. Every decision ContexQ powers is explainable, auditable, and grounded in the full relational context of your data.</p>' +
        '</div>';
    }
  },
  team: {
    badge: 'Team',
    title: 'Our Core Team',
    render: function (body) {
      var members = [
        { initials:'AK', name:'Ajay Kakarania',      role:'Founder & CEO',           prev:'Quantexa · Teradata · Barclays · Credit Suisse' },
        { initials:'MI', name:'Meenakshy Iyer',       role:'Co-Founder & CPO',        prev:'Oracle · TCS' },
        { initials:'JC', name:'Jean-Michel Coeur',    role:'Co-Founder & CTO',        prev:'Google · LinkedIn · Sourced Group' },
        { initials:'GK', name:'Gilbert Kohnke',       role:'Co-Founder & CRO',        prev:'Teradata · Danske Bank · OCBC Bank' },
        { initials:'RJ', name:'Ritesh Jain',           role:'Strategic Advisor',       prev:'Kyndryl · Stanford GSB · IBM · Wipro' },
        { initials:'LL', name:'Lalit Lohia',           role:'Independent Director',    prev:'Trust Bank SG · Standard Chartered · Barclays · Citi' },
        { initials:'IA', name:'Inderjit Aujla',        role:'Advisor',                 prev:'Teradata' },
        { initials:'PD', name:'Partha Dasgupta',       role:'Chief Mentor & Head BD',  prev:'Financial Services & Banking' },
        { initials:'AS', name:'Aditya Sharma',         role:'Advisor — Data & Infra',  prev:'S&P Global · Prudential Asia · Wipro' },
        { initials:'BM', name:'Bharat Mada',           role:'Supply Chain Expert',     prev:'Apollo Tyres · GlobalFoundries' }
      ];

      var html = '<div class="gip-section-label">Leadership & Advisory</div><div class="gip-team-grid">';
      members.forEach(function (m) {
        html +=
          '<div class="gip-team-card">' +
            '<div class="gip-team-avatar">' + m.initials + '</div>' +
            '<div class="gip-team-info">' +
              '<div class="gip-team-name">' + m.name + '</div>' +
              '<div class="gip-team-role">' + m.role + '</div>' +
              '<div class="gip-team-prev">' + m.prev + '</div>' +
            '</div>' +
          '</div>';
      });
      html += '</div>';
      body.innerHTML = html;
    }
  },
  usecases: {
    badge: 'Use Cases',
    title: 'All Use Cases',
    render: function (body) {
      var html = '<div class="gip-section-label">Click a use case to explore in detail</div><div class="gip-uc-grid">';
      var keys = ['banking','insurance','telecom','supply','government'];
      var colors = { banking:'#3b82f6', insurance:'#818cf8', telecom:'#22d3ee', supply:'#34d399', government:'#fbbf24' };
      keys.forEach(function (key) {
        var s = SECTORS[key];
        s.useCases.forEach(function (uc) {
          html +=
            '<div class="gip-uc-card" data-sector="' + key + '">' +
              '<div class="gip-uc-sector" style="color:' + colors[key] + '">' + s.badge + '</div>' +
              '<div class="gip-uc-title">' + uc.title + '</div>' +
              '<div class="gip-uc-hook">' + uc.hook + '</div>' +
            '</div>';
        });
      });
      html += '</div>';
      body.innerHTML = html;
    }
  },
  sectors: {
    badge: 'Sectors',
    title: 'Our Sectors',
    render: function (body) {
      var keys   = ['banking','insurance','telecom','supply','government'];
      var colors = { banking:'#3b82f6', insurance:'#818cf8', telecom:'#22d3ee', supply:'#34d399', government:'#fbbf24' };
      var icons  = {
        banking:    '&#127970;',
        insurance:  '&#128736;',
        telecom:    '&#128225;',
        supply:     '&#128666;',
        government: '&#127963;'
      };
      var html = '<div class="gip-section-label">Click a sector to explore its use cases</div><div class="gip-uc-grid">';
      keys.forEach(function (key) {
        var s = SECTORS[key];
        html +=
          '<div class="gip-uc-card gip-sector-card" data-sector="' + key + '" style="border-left:3px solid ' + colors[key] + '">' +
            '<div class="gip-uc-sector" style="color:' + colors[key] + '">' + icons[key] + ' ' + s.badge + '</div>' +
            '<div class="gip-uc-title">' + s.name + '</div>' +
            '<div class="gip-uc-hook">' + s.useCases.length + ' use cases &mdash; ' + s.useCases[0].title + ', &hellip;</div>' +
          '</div>';
      });
      html += '</div>';
      body.innerHTML = html;
    }
  }
};

/* ──────────────────────────────────────────────────────────
   3. PARTICLE BACKGROUND (2-D canvas)
─────────────────────────────────────────────────────────── */
(function () {
  var c = document.getElementById('bgCanvas');
  if (!c) return;
  var x = c.getContext('2d');
  var pts = [];
  function resize() { c.width = innerWidth; c.height = innerHeight; }
  function init() {
    pts = [];
    for (var i = 0; i < 65; i++) {
      pts.push({
        x: Math.random() * c.width, y: Math.random() * c.height,
        vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.6 + 0.6, o: Math.random() * 0.35 + 0.1
      });
    }
  }
  function draw() {
    x.clearRect(0, 0, c.width, c.height);
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > c.width)  a.vx *= -1;
      if (a.y < 0 || a.y > c.height) a.vy *= -1;
      for (var j = i + 1; j < pts.length; j++) {
        var b = pts[j], dx = a.x - b.x, dy = a.y - b.y;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < 125) {
          x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y);
          x.strokeStyle = 'rgba(26,86,219,' + ((1 - d / 125) * 0.15) + ')';
          x.lineWidth = 0.7; x.stroke();
        }
      }
      x.beginPath(); x.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      x.fillStyle = 'rgba(59,130,246,' + a.o + ')'; x.fill();
    }
    requestAnimationFrame(draw);
  }
  resize(); init(); draw();
  window.addEventListener('resize', function () { resize(); init(); });
}());

/* ──────────────────────────────────────────────────────────
   4. THREE.JS EARTH GLOBE  (animated floating dots)
─────────────────────────────────────────────────────────── */
var globeScene, globeCamera, globeRenderer;
var globeMesh, globeWireframe, glowMesh;
var globeRotY = 0;

/* Animated dot data — each dot drifts independently */
var DOT_COUNT    = 320;
var dotPositions = null; /* Float32Array — updated each frame */
var dotGeoRef    = null;
var dotAnims     = [];   /* per-dot phi/theta + velocities    */

function initGlobe() {
  var canvas = document.getElementById('globeCanvas');
  var wrap   = document.getElementById('globeWrap');
  if (!canvas || !wrap || typeof THREE === 'undefined') return;

  var W = wrap.offsetWidth  || 560;
  var H = wrap.offsetHeight || 560;

  globeScene  = new THREE.Scene();
  /* Bring camera a little closer so globe fills the canvas better */
  globeCamera = new THREE.PerspectiveCamera(40, W / H, 0.1, 100);
  globeCamera.position.set(0, 0, 2.55);

  globeRenderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  globeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  globeRenderer.setSize(W, H);
  globeRenderer.setClearColor(0x000000, 0);

  /* ── Lights ── */
  globeScene.add(new THREE.AmbientLight(0xffffff, 0.6));
  var sun = new THREE.DirectionalLight(0xd4eaff, 1.8);
  sun.position.set(3, 2, 2);
  globeScene.add(sun);
  var fill = new THREE.DirectionalLight(0x1a3a88, 0.5);
  fill.position.set(-3, -1, -2);
  globeScene.add(fill);
  /* Rim light for dramatic edge glow */
  var rim = new THREE.DirectionalLight(0x3b82f6, 0.7);
  rim.position.set(0, -2, -3);
  globeScene.add(rim);

  /* ── Earth sphere ── */
  var earthTex = makeEarthTexture();
  globeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 72, 72),
    new THREE.MeshPhongMaterial({
      map:         earthTex,
      specular:    new THREE.Color(0x2255cc),
      shininess:   22,
      transparent: false
    })
  );
  globeScene.add(globeMesh);

  /* ── Atmosphere glow (larger, more visible) ── */
  glowMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.09, 32, 32),
    new THREE.MeshBasicMaterial({
      color: 0x1a56db, transparent: true, opacity: 0.10,
      side: THREE.BackSide
    })
  );
  globeScene.add(glowMesh);

  /* Outer halo */
  var halo = new THREE.Mesh(
    new THREE.SphereGeometry(1.16, 32, 32),
    new THREE.MeshBasicMaterial({
      color: 0x3b82f6, transparent: true, opacity: 0.04,
      side: THREE.BackSide
    })
  );
  globeScene.add(halo);

  /* ── Lat/lon wireframe grid ── */
  globeWireframe = new THREE.Mesh(
    new THREE.SphereGeometry(1.008, 28, 18),
    new THREE.MeshBasicMaterial({
      color: 0x3b82f6, wireframe: true, transparent: true, opacity: 0.09
    })
  );
  globeScene.add(globeWireframe);

  /* ── Orbit rings ── */
  var rAngles  = [Math.PI / 2, Math.PI / 2.8, Math.PI / 5.5];
  var rAnglesY = [0, Math.PI / 3.5, Math.PI / 7];
  var rOpacity = [0.22, 0.13, 0.06];
  for (var ri = 0; ri < 3; ri++) {
    var ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.20 + ri * 0.10, 0.0035, 8, 128),
      new THREE.MeshBasicMaterial({ color: 0x1a56db, transparent: true, opacity: rOpacity[ri] })
    );
    ring.rotation.x = rAngles[ri];
    ring.rotation.y = rAnglesY[ri];
    globeScene.add(ring);
  }

  /* ── ANIMATED SURFACE DOTS ──
     Each dot lives at spherical coords (phi, theta) on radius 1.015.
     Each frame we advance theta by its own angular velocity so dots
     appear to drift/orbit independently around the globe.           */
  dotPositions = new Float32Array(DOT_COUNT * 3);
  dotAnims     = [];

  for (var di = 0; di < DOT_COUNT; di++) {
    /* Fibonacci sphere distribution for even initial spread */
    var phi0   = Math.acos(1 - (2 * (di + 0.5)) / DOT_COUNT);
    var theta0 = Math.PI * (1 + Math.sqrt(5)) * di;

    dotAnims.push({
      phi:        phi0,
      theta:      theta0,
      /* Each dot has a tiny unique speed: ±0.0008 to ±0.0022 rad/frame */
      vTheta:     (Math.random() - 0.5) * 0.0028,
      /* Slight latitude drift for vertical float */
      vPhi:       (Math.random() - 0.5) * 0.0006,
      /* Pulse offset for size variation */
      pulseOff:   Math.random() * Math.PI * 2,
      /* Radius jitter so some dots hover slightly above surface */
      r:          1.012 + Math.random() * 0.018
    });
  }

  dotGeoRef = new THREE.BufferGeometry();
  dotGeoRef.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));

  var dotPoints = new THREE.Points(dotGeoRef, new THREE.PointsMaterial({
    color: 0x60a5fa, size: 0.022, transparent: true, opacity: 0.72,
    sizeAttenuation: true
  }));
  globeScene.add(dotPoints);

  /* ── Render loop ── */
  var clock = 0;
  (function loop() {
    requestAnimationFrame(loop);
    clock += 0.016;

    /* Base globe spin */
    globeRotY += 0.0022;
    globeMesh.rotation.y      = globeRotY;
    globeWireframe.rotation.y = globeRotY * 0.6;

    /* Update each dot position */
    for (var di = 0; di < DOT_COUNT; di++) {
      var da = dotAnims[di];

      /* Advance angles */
      da.theta += da.vTheta;
      da.phi   += da.vPhi;

      /* Clamp phi to valid range [0.05, π-0.05] and bounce */
      if (da.phi < 0.05 || da.phi > Math.PI - 0.05) {
        da.vPhi *= -1;
        da.phi   = Math.max(0.05, Math.min(Math.PI - 0.05, da.phi));
      }

      /* Compute 3-D position */
      var sp = Math.sin(da.phi);
      var cp = Math.cos(da.phi);
      var st = Math.sin(da.theta + globeRotY); /* co-rotate with globe */
      var ct = Math.cos(da.theta + globeRotY);
      var r  = da.r;

      dotPositions[di * 3]     = sp * ct * r;
      dotPositions[di * 3 + 1] = cp * r;
      dotPositions[di * 3 + 2] = sp * st * r;
    }

    dotGeoRef.attributes.position.needsUpdate = true;

    globeRenderer.render(globeScene, globeCamera);
  }());

  /* Resize */
  window.addEventListener('resize', function () {
    var W2 = wrap.offsetWidth  || 560;
    var H2 = wrap.offsetHeight || 560;
    globeCamera.aspect = W2 / H2;
    globeCamera.updateProjectionMatrix();
    globeRenderer.setSize(W2, H2);
  });
}

/* ── Procedural Earth texture ── */
function makeEarthTexture() {
  var size = 1024;
  var cvs  = document.createElement('canvas');
  cvs.width = size; cvs.height = size / 2;
  var ctx = cvs.getContext('2d');

  /* Ocean base */
  var ocean = ctx.createLinearGradient(0, 0, 0, size / 2);
  ocean.addColorStop(0,    '#071428');
  ocean.addColorStop(0.3,  '#0a1f48');
  ocean.addColorStop(0.7,  '#0d2460');
  ocean.addColorStop(1,    '#071428');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, size, size / 2);

  /* Continent blobs — approximate shapes with filled paths */
  ctx.fillStyle = '#1a3a6e';

  /* North America */
  ctx.beginPath();
  ctx.ellipse(195, 115, 72, 62, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(178, 165, 42, 38, 0.1, 0, Math.PI * 2);
  ctx.fill();

  /* South America */
  ctx.beginPath();
  ctx.ellipse(230, 240, 38, 55, 0.1, 0, Math.PI * 2);
  ctx.fill();

  /* Europe */
  ctx.beginPath();
  ctx.ellipse(470, 105, 42, 34, -0.1, 0, Math.PI * 2);
  ctx.fill();

  /* Africa */
  ctx.beginPath();
  ctx.ellipse(480, 195, 44, 62, 0.05, 0, Math.PI * 2);
  ctx.fill();

  /* Asia */
  ctx.beginPath();
  ctx.ellipse(650, 110, 105, 68, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(700, 170, 65, 40, 0.05, 0, Math.PI * 2);
  ctx.fill();

  /* Australia */
  ctx.beginPath();
  ctx.ellipse(740, 235, 42, 28, 0.1, 0, Math.PI * 2);
  ctx.fill();

  /* Antarctica */
  ctx.fillStyle = '#1e4080';
  ctx.beginPath();
  ctx.ellipse(512, 490, 160, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  /* City / node dots (connection hubs) */
  var cities = [
    [195, 110],[480, 100],[640, 105],[740, 130],[720, 170],
    [230, 240],[470,  90],[480, 180],[195, 160],[200, 130],
    [490,  85],[510,  95],[680, 120],[760, 235],[520, 120]
  ];
  cities.forEach(function (c) {
    /* glow */
    var g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 6);
    g.addColorStop(0,   'rgba(59,130,246,0.85)');
    g.addColorStop(0.4, 'rgba(59,130,246,0.3)');
    g.addColorStop(1,   'rgba(59,130,246,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(c[0], c[1], 6, 0, Math.PI * 2);
    ctx.fill();
    /* core dot */
    ctx.fillStyle = '#60a5fa';
    ctx.beginPath();
    ctx.arc(c[0], c[1], 1.8, 0, Math.PI * 2);
    ctx.fill();
  });

  /* Connection lines between cities */
  ctx.strokeStyle = 'rgba(59,130,246,0.18)';
  ctx.lineWidth = 0.6;
  var pairs = [[0,2],[1,4],[2,3],[0,1],[5,1],[6,7],[3,7],[8,9],[2,14],[10,11]];
  pairs.forEach(function (p) {
    var a = cities[p[0]], b = cities[p[1]];
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  });

  /* Polar ice caps */
  var iceN = ctx.createRadialGradient(512, 0, 0, 512, 0, 80);
  iceN.addColorStop(0,   'rgba(180,220,255,0.55)');
  iceN.addColorStop(0.6, 'rgba(120,170,220,0.2)');
  iceN.addColorStop(1,   'rgba(0,0,0,0)');
  ctx.fillStyle = iceN;
  ctx.fillRect(0, 0, size, 80);

  var iceS = ctx.createRadialGradient(512, size / 2, 0, 512, size / 2, 50);
  iceS.addColorStop(0,   'rgba(200,230,255,0.5)');
  iceS.addColorStop(1,   'rgba(0,0,0,0)');
  ctx.fillStyle = iceS;
  ctx.fillRect(0, size / 2 - 50, size, 50);

  var tex = new THREE.CanvasTexture(cvs);
  tex.needsUpdate = true;
  return tex;
}

function pulseGlobe(hexStr) {
  if (!globeMesh) return;
  if (typeof THREE === 'undefined') return;
  var col = new THREE.Color(hexStr);
  /* flash wireframe + glow color */
  if (globeWireframe) globeWireframe.material.color.set(col);
  if (glowMesh) glowMesh.material.color.set(col);
  setTimeout(function () {
    if (globeWireframe) globeWireframe.material.color.set(0x3b82f6);
    if (glowMesh) glowMesh.material.color.set(0x1a56db);
  }, 800);
}

/* ──────────────────────────────────────────────────────────
   5. MAIN INIT
─────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {

  /* DOM refs */
  var globeWrapEl   = document.getElementById('globeWrap');
  var globeInfoPane = document.getElementById('globeInfoPane');
  var hubHint       = document.getElementById('hubHint');
  var gipClose      = document.getElementById('gipClose');
  var gipBadge      = document.getElementById('gipBadge');
  var gipTitle      = document.getElementById('gipTitle');
  var gipBody       = document.getElementById('gipBody');

  /* State */
  var infoPaneOpen = false;
  var activePill   = null;

  /* ─── GSAP initial states ─── */
  gsap.set(globeInfoPane, { x: '100%', opacity: 0 });
  gsap.set(globeWrapEl,   { scale: 0.88, opacity: 0 });
  gsap.set(hubHint,       { opacity: 0 });

  /* ─── Boot Globe ─── */
  initGlobe();

  /* ─── Entry animation ─── */
  gsap.timeline({ delay: 0.1 })
    .to(globeWrapEl, { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.4)' })
    .to(hubHint,     { opacity: 1, duration: 0.5 }, 0.5);

  /* ─── GET GLOBE SLIDE AMOUNT ─── */
  function getShift() {
    var stage = document.querySelector('.hub-stage');
    if (!stage) return 110;
    return -Math.round(stage.offsetWidth * 0.26);
  }

  /* ─── RENDER SECTOR USE CASES into the open pane ─── */
  function showSectorDetail(key) {
    var d = SECTORS[key];
    if (!d) return;

    pulseGlobe(d.color);

    /* Update header */
    gipBadge.textContent = d.badge;
    gipTitle.textContent = d.name;

    /* Build use-case content */
    var html =
      '<button class="gip-back-btn" id="gipBack">&#8592; All Sectors</button>' +
      '<div class="gip-belief"><strong>What We Believe</strong> ' + d.belief + '</div>' +
      '<div class="gip-uc-list" id="gipUcList">';

    d.useCases.forEach(function (uc, idx) {
      html +=
        '<div class="uc-item' + (idx === 0 ? ' expanded' : '') + '">' +
          '<button class="uc-item-trigger">' +
            '<span class="uc-item-num">' + uc.id + '</span>' +
            '<div class="uc-item-main">' +
              '<div class="uc-item-title">' + uc.title + '</div>' +
              '<div class="uc-item-hook">' + uc.hook + '</div>' +
            '</div>' +
            '<svg class="uc-item-chevron" width="14" height="14" viewBox="0 0 14 14" fill="none">' +
              '<path d="M3 5l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
            '</svg>' +
          '</button>' +
          '<div class="uc-item-body"><div class="uc-item-body-inner">' +
            '<div class="uc-row challenge"><div class="uc-row-label">Global Challenge</div><p>' + uc.challenge + '</p></div>' +
            '<div class="uc-row solution"><div class="uc-row-label">ContexQ Resolves It</div><p>' + uc.solution + '</p></div>' +
            '<div class="uc-row wantless"><div class="uc-row-label">Want Less Of</div><p>' + uc.wantLess + '</p></div>' +
            '<div class="uc-row wantmore"><div class="uc-row-label">Want More Of</div><p>' + uc.wantMore + '</p></div>' +
            '<a href="' + (d.page || 'usecase.html') + '" class="uc-item-link">Full deep dive &#8594;</a>' +
          '</div></div>' +
        '</div>';
    });
    html += '</div>';

    gsap.to(gipBody, { opacity: 0, duration: 0.15, onComplete: function () {
      gipBody.innerHTML = html;

      /* Accordion expand/collapse */
      gipBody.querySelectorAll('.uc-item-trigger').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var item = btn.closest('.uc-item');
          var wasOpen = item.classList.contains('expanded');
          gipBody.querySelectorAll('.uc-item.expanded').forEach(function (x) { x.classList.remove('expanded'); });
          if (!wasOpen) item.classList.add('expanded');
        });
      });

      /* Back button → return to sectors list */
      var backBtn = document.getElementById('gipBack');
      if (backBtn) {
        backBtn.addEventListener('click', function () {
          switchPaneContent('sectors');
        });
      }

      gsap.fromTo(gipBody,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' });
    }});
  }

  /* ─── SWITCH PANE CONTENT (stay open, just change content) ─── */
  function switchPaneContent(action) {
    var cfg = INFO_PANES[action];
    if (!cfg) return;

    gipBadge.textContent = cfg.badge;
    gipTitle.textContent = cfg.title;

    gsap.to(gipBody, { opacity: 0, duration: 0.15, onComplete: function () {
      cfg.render(gipBody);
      wireSectorCards(action);
      gsap.fromTo(gipBody,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' });
    }});
  }

  /* ─── WIRE SECTOR CARD CLICKS ─── */
  function wireSectorCards(action) {
    if (action === 'sectors') {
      gipBody.querySelectorAll('.gip-uc-card[data-sector]').forEach(function (card) {
        card.addEventListener('click', function () {
          var key = card.dataset.sector;
          if (key) showSectorDetail(key);
        });
      });
    }
    if (action === 'usecases') {
      gipBody.querySelectorAll('.gip-uc-card[data-sector]').forEach(function (card) {
        card.addEventListener('click', function () {
          var key = card.dataset.sector;
          if (key) showSectorDetail(key);
        });
      });
    }
  }

  /* ─── OPEN INFO PANE (Purpose / Team / Use Cases / Sectors) ─── */
  function openInfoPane(action, pill) {
    var cfg = INFO_PANES[action];
    if (!cfg) return;

    infoPaneOpen = true;
    activePill   = pill;

    gipBadge.textContent = cfg.badge;
    gipTitle.textContent = cfg.title;
    cfg.render(gipBody);
    wireSectorCards(action);

    var shift = getShift();
    gsap.timeline()
      .to(globeWrapEl,   { x: shift, duration: 0.6, ease: 'power3.inOut' })
      .to(hubHint,       { opacity: 0, duration: 0.2 }, '<')
      .to(globeInfoPane, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.25')
      .fromTo('.gip-team-card, .gip-uc-card, .gip-highlight-box',
        { y: 12, opacity: 0 },
        { y: 0,  opacity: 1, stagger: 0.05, duration: 0.35, ease: 'power2.out' }, '-=0.15');
  }

  /* ─── CLOSE INFO PANE ─── */
  function closeInfoPane() {
    infoPaneOpen = false;
    clearActivePills();
    gsap.timeline()
      .to(globeInfoPane, { x: '100%', opacity: 0, duration: 0.35, ease: 'power3.in' })
      .to(globeWrapEl,   { x: 0, duration: 0.6, ease: 'power3.inOut' }, '-=0.15')
      .to(hubHint,       { opacity: 1, duration: 0.4 }, '-=0.1');
  }

  /* ─── CLOSE BUTTON + ESC ─── */
  if (gipClose) gipClose.addEventListener('click', closeInfoPane);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && infoPaneOpen) closeInfoPane();
  });

  /* ─── SEG LABEL PILLS ─── */
  var segPills = document.querySelectorAll('.seg-label-pill');

  function clearActivePills() {
    segPills.forEach(function (p) { p.classList.remove('active'); });
  }

  segPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      var action = pill.dataset.action;
      /* Clicking the active pill closes it */
      if (infoPaneOpen && activePill === pill) {
        closeInfoPane();
        return;
      }
      clearActivePills();
      pill.classList.add('active');
      openInfoPane(action, pill);
    });
  });

}); /* end DOMContentLoaded */
