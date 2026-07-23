export const HOME_HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
<link rel="icon" href="/icon.png?v=2" type="image/png">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>LayerCraftLog — Your 3D Printing Resource Hub</title>
  <meta name="description" content="Expert guides, reviews, and tutorials for FDM, resin, and industrial 3D printing. From filament choices to slicer tips.">
  <meta name="msvalidate.01" content="C396E9907374E29FB46754412E4E3FB7" />
  <meta property="og:title" content="LayerCraftLog — Your 3D Printing Resource Hub">
  <meta property="og:description" content="Expert guides, reviews, and tutorials for FDM, resin, and industrial 3D printing.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://layercraftlog.com">
  <meta property="og:image" content="https://s.alicdn.com/@sc02/kf/Ab6d3fa49678a4e33ae92a53990ac58afU.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="LayerCraftLog — Your 3D Printing Resource Hub">
  <meta name="twitter:description" content="Expert guides, reviews, and tutorials for FDM, resin, and industrial 3D printing.">
  <meta name="twitter:image" content="https://s.alicdn.com/@sc02/kf/Ab6d3fa49678a4e33ae92a53990ac58afU.jpg">
  <link rel="canonical" href="https://layercraftlog.com">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-95PY8PSZ0Y"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-95PY8PSZ0Y');</script>
  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    :root{--primary:#f97316;--primary-dark:#c2410c;--secondary:#1e293b;--accent:#06b6d4;--bg:#0f172a;--surface:#1e293b;--text:#e2e8f0;--text-muted:#94a3b8;--radius:12px}
    body{font-family:'Inter',sans-serif;background:var(--bg);color:var(--text);line-height:1.6;padding-top:72px}
    a{color:inherit;text-decoration:none}
    .container{max-width:1200px;margin:0 auto;padding:0 24px}

    .site-header{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(15,23,42,0.95);backdrop-filter:blur(12px);border-bottom:1px solid rgba(249,115,22,0.1);height:72px;display:flex;align-items:center}
    .site-header .container{display:flex;align-items:center;justify-content:space-between;width:100%}
    .site-header .logo{font-family:'Space Grotesk',sans-serif;font-size:1.4rem;font-weight:700;background:linear-gradient(135deg,var(--primary),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:-0.5px}
    .site-header .main-nav{display:flex;gap:28px;align-items:center}
    .site-header .main-nav a{font-size:0.85rem;font-weight:500;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;transition:color 0.2s}
    .site-header .main-nav a:hover{color:var(--primary)}

    .hero{padding:80px 0;text-align:center;position:relative;overflow:hidden}
    .hero::before{content:'';position:absolute;top:0;left:0;right:0;bottom:0;background:radial-gradient(ellipse at center,rgba(249,115,22,0.08) 0%,transparent 70%)}
    .hero-content{position:relative;z-index:1;max-width:800px;margin:0 auto}
    .hero h1{font-family:'Space Grotesk',sans-serif;font-size:3.5rem;font-weight:700;margin-bottom:20px;line-height:1.1}
    .hero h1 span{background:linear-gradient(135deg,var(--primary),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
    .hero p{font-size:1.2rem;color:var(--text-muted);margin-bottom:32px;max-width:600px;margin-left:auto;margin-right:auto}
    .hero-img{width:100%;max-width:900px;border-radius:var(--radius);margin:40px auto 0;box-shadow:0 20px 60px rgba(0,0,0,0.4)}

    .stats{padding:40px 0;border-top:1px solid rgba(255,255,255,0.05);border-bottom:1px solid rgba(255,255,255,0.05)}
    .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;text-align:center}
    .stat-item h3{font-family:'Space Grotesk',sans-serif;font-size:2rem;color:var(--primary);font-weight:700}
    .stat-item p{font-size:0.85rem;color:var(--text-muted);margin-top:4px}

    .topics{padding:80px 0}
    .section-title{font-family:'Space Grotesk',sans-serif;font-size:2rem;text-align:center;margin-bottom:48px}
    .section-title span{background:linear-gradient(135deg,var(--primary),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
    .topics-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
    .topic-card{background:var(--surface);border-radius:var(--radius);overflow:hidden;transition:transform 0.2s,box-shadow 0.2s}
    .topic-card:hover{transform:translateY(-4px);box-shadow:0 12px 40px rgba(249,115,22,0.15)}
    .topic-card img{width:100%;height:180px;object-fit:cover}
    .topic-card .topic-info{padding:20px}
    .topic-card h3{font-size:1.1rem;margin-bottom:8px}
    .topic-card p{font-size:0.85rem;color:var(--text-muted)}

    .articles{padding:80px 0;background:rgba(30,41,59,0.3)}
    .articles-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:40px}
    .article-card{background:var(--surface);border-radius:var(--radius);overflow:hidden;transition:transform 0.2s}
    .article-card:hover{transform:translateY(-3px)}
    .article-card .card-img{width:100%;height:160px;object-fit:cover;background:var(--secondary)}
    .article-card .card-body{padding:20px}
    .article-card .card-cat{font-size:0.75rem;text-transform:uppercase;color:var(--accent);font-weight:600;letter-spacing:0.5px}
    .article-card h3{font-size:1rem;margin:8px 0;line-height:1.4}

    .authors-section{padding:80px 0}
    .authors-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}
    .author-card{text-align:center;padding:24px;background:var(--surface);border-radius:var(--radius)}
    .author-card img{width:80px;height:80px;border-radius:50%;object-fit:cover;margin-bottom:12px;border:2px solid var(--primary)}
    .author-card h4{font-size:0.95rem;margin-bottom:4px}
    .author-card p{font-size:0.8rem;color:var(--text-muted)}

    .features{padding:80px 0;background:rgba(30,41,59,0.3)}
    .features-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:32px}
    .feature-item{text-align:center;padding:32px}
    .feature-icon{font-size:2.5rem;margin-bottom:16px}
    .feature-item h3{font-size:1.1rem;margin-bottom:8px}
    .feature-item p{font-size:0.85rem;color:var(--text-muted)}

    .cta{padding:80px 0;text-align:center}
    .cta h2{font-family:'Space Grotesk',sans-serif;font-size:2rem;margin-bottom:12px}
    .cta p{color:var(--text-muted);margin-bottom:24px}
    .cta-btn{display:inline-block;padding:14px 32px;background:linear-gradient(135deg,var(--primary),var(--primary-dark));color:white;font-weight:600;border-radius:8px;transition:opacity 0.2s}
    .cta-btn:hover{opacity:0.9}

    .site-footer{padding:48px 0;border-top:1px solid rgba(255,255,255,0.05);background:var(--secondary)}
    .footer-content{display:grid;grid-template-columns:2fr 1fr 1fr;gap:40px}
    .footer-brand .footer-logo{font-family:'Space Grotesk',sans-serif;font-size:1.2rem;font-weight:700;background:linear-gradient(135deg,var(--primary),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
    .footer-brand p{font-size:0.85rem;color:var(--text-muted);margin-top:8px}
    .footer-nav h4{font-size:0.9rem;margin-bottom:12px;color:var(--text)}
    .footer-nav ul{list-style:none}
    .footer-nav li{margin-bottom:8px}
    .footer-nav a{font-size:0.85rem;color:var(--text-muted);transition:color 0.2s}
    .footer-nav a:hover{color:var(--primary)}
    .footer-bottom{text-align:center;margin-top:32px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.05);font-size:0.8rem;color:var(--text-muted)}

    @media(max-width:768px){
      .hero h1{font-size:2rem}
      .stats-grid{grid-template-columns:repeat(2,1fr)}
      .topics-grid,.articles-grid{grid-template-columns:1fr}
      .authors-grid{grid-template-columns:repeat(2,1fr)}
      .features-grid{grid-template-columns:1fr}
      .footer-content{grid-template-columns:1fr}
      .site-header .main-nav{display:none}
    }
  </style>
</head>
<body>
  <header class="site-header">
    <div class="container">
      <a href="/" class="logo">layercraftlog.com</a>
      <nav class="main-nav">
        <a href="/fdm-printing">FDM Printing</a>
        <a href="/resin-printing">Resin Printing</a>
        <a href="/filaments">Filaments</a>
        <a href="/slicer-software">Slicer &amp; Software</a>
        <a href="/3d-modeling">3D Modeling</a>
        <a href="/printer-reviews">Printer Reviews</a>
        <a href="/author/team">Authors</a>
      </nav>
    </div>
  </header>

  <section class="hero">
    <div class="container hero-content">
      <h1>Print Smarter, <span>Build Better</span></h1>
      <p>Expert guides, honest reviews, and practical tutorials for every layer of your 3D printing journey.</p>
      <a href="/fdm-printing" class="cta-btn">Explore Guides</a>
    </div>
    <div class="container">
      <img src="https://s.alicdn.com/@sc02/kf/A359375b0c6e5453e8ba142df8fef679c8.jpg" alt="3D printer creating intricate object" class="hero-img" width="900" height="506">
    </div>
  </section>

  <section class="stats">
    <div class="container">
      <div class="stats-grid">
        <div class="stat-item"><h3>500+</h3><p>In-Depth Articles</p></div>
        <div class="stat-item"><h3>6</h3><p>Expert Topics</p></div>
        <div class="stat-item"><h3>8</h3><p>Specialist Authors</p></div>
        <div class="stat-item"><h3>30+</h3><p>Printers Reviewed</p></div>
      </div>
    </div>
  </section>

  <section class="topics">
    <div class="container">
      <h2 class="section-title">Explore <span>Topics</span></h2>
      <div class="topics-grid">
        <a href="/fdm-printing" class="topic-card">
          <img src="https://s.alicdn.com/@sc02/kf/Ab94a5a32c1a84978985e222fbf796368e.jpg" alt="FDM Printing" width="400" height="180">
          <div class="topic-info"><h3>FDM Printing</h3><p>Guides and tips for fused deposition modeling.</p></div>
        </a>
        <a href="/resin-printing" class="topic-card">
          <img src="https://s.alicdn.com/@sc02/kf/A33859822d7d0436899f85d870708dd3aC.jpg" alt="Resin Printing" width="400" height="180">
          <div class="topic-info"><h3>Resin Printing</h3><p>SLA, MSLA, and DLP resin printing tutorials.</p></div>
        </a>
        <a href="/filaments" class="topic-card">
          <img src="https://s.alicdn.com/@sc02/kf/Ab4d3735ea43349c2aba99db0f36ddce4c.jpg" alt="Filaments and Materials" width="400" height="180">
          <div class="topic-info"><h3>Filaments &amp; Materials</h3><p>PLA, PETG, ABS, TPU, and specialty filaments.</p></div>
        </a>
        <a href="/slicer-software" class="topic-card">
          <img src="https://s.alicdn.com/@sc02/kf/A7fe28d1acd6e4dbb824e220fee8acbae9.jpg" alt="Slicer Software" width="400" height="180">
          <div class="topic-info"><h3>Slicer &amp; Software</h3><p>Master Cura, PrusaSlicer, and Bambu Studio.</p></div>
        </a>
        <a href="/3d-modeling" class="topic-card">
          <img src="https://s.alicdn.com/@sc02/kf/Ae03b67c16b624df1949b9cdaef2ca231z.jpg" alt="3D Modeling" width="400" height="180">
          <div class="topic-info"><h3>3D Modeling &amp; Design</h3><p>CAD tutorials and design-for-print tips.</p></div>
        </a>
        <a href="/printer-reviews" class="topic-card">
          <img src="https://s.alicdn.com/@sc02/kf/A4dd2a444f2e841819cd0da5eaa4cf6b7J.jpg" alt="Printer Reviews" width="400" height="180">
          <div class="topic-info"><h3>Printer Reviews</h3><p>In-depth reviews across all price points.</p></div>
        </a>
      </div>
    </div>
  </section>

  <section class="articles">
    <div class="container">
      <h2 class="section-title">Latest <span>Articles</span></h2>
      <div class="articles-grid">
        <a href="/fdm-printing/are-enclosed-fdm-printers-better-for-printing-abs" class="article-card">
          <img class="card-img" src="https://s.alicdn.com/@sc02/kf/A3e0d838aa41147aba33d962a83b99cfbL.jpg" alt="Enclosed FDM Printers Best for ABS">
          <div class="card-body"><span class="card-cat">FDM Printing</span><h3>Enclosed FDM Printers: Best for ABS? (2024 Buyer's Guide)</h3></div>
        </a>
        <a href="/resin-printing/are-resin-printer-prints-fragile-after-curing" class="article-card">
          <img class="card-img" src="https://s.alicdn.com/@sc02/kf/Ad2789a7de0af4adb9ee700dc6aa9ecf77.jpg" alt="Resin Printer Prints Fragile After Curing">
          <div class="card-body"><span class="card-cat">Resin Printing</span><h3>Are Resin Printer Prints Fragile After Curing?</h3></div>
        </a>
        <a href="/filaments/are-abs-filament-prints-resistant-to-uv-degradation" class="article-card">
          <img class="card-img" src="https://s.alicdn.com/@sc02/kf/A6bbf2d30f0e144a997e243e8f139fd53f.jpg" alt="ABS Filament UV Resistance">
          <div class="card-body"><span class="card-cat">Filaments</span><h3>ABS Filament UV Resistance: The Truth Behind the Myth</h3></div>
        </a>
        <a href="/slicer-software/are-3d-printer-enclosures-compatible-with-all-printer-sizes" class="article-card">
          <img class="card-img" src="https://s.alicdn.com/@sc02/kf/Ac9040e76746d451e9383d7da5ffb3a6aj.jpg" alt="3D Printer Enclosures Size Compatibility">
          <div class="card-body"><span class="card-cat">Slicer &amp; Software</span><h3>3D Printer Enclosures: Size Compatibility Guide</h3></div>
        </a>
        <a href="/3d-modeling/are-there-3d-design-software-tools-for-creating-custom-jewelry" class="article-card">
          <img class="card-img" src="https://s.alicdn.com/@sc02/kf/A497a28f7643c4165b92f21fcf93802fdM.jpg" alt="3D Design Software for Custom Jewelry">
          <div class="card-body"><span class="card-cat">3D Modeling</span><h3>Best 3D Design Software for Custom Jewelry (2024)</h3></div>
        </a>
        <a href="/printer-reviews/are-there-large-format-3d-printer-kits-for-bigger-prints" class="article-card">
          <img class="card-img" src="https://s.alicdn.com/@sc02/kf/Afdb17b88ad9a40c194e7455b7017f44bG.jpg" alt="Large Format 3D Printer Kits">
          <div class="card-body"><span class="card-cat">Printer Reviews</span><h3>Large Format 3D Printer Kits: Big Prints, Real Results</h3></div>
        </a>
      </div>
    </div>
  </section>

  <section class="authors-section">
    <div class="container">
      <h2 class="section-title">Meet Our <span>Authors</span></h2>
      <div class="authors-grid">
        <a href="/author/alex-mercer" class="author-card">
          <img src="https://s.alicdn.com/@sc02/kf/A91a7f5ee38764428b8a34018955898b4B.jpg" alt="Alex Mercer" width="80" height="80">
          <h4>Alex Mercer</h4><p>FDM Specialist</p>
        </a>
        <a href="/author/maya-chen" class="author-card">
          <img src="https://s.alicdn.com/@sc02/kf/A40ac6c8261284c1e9cb04f4e56c8503ch.jpg" alt="Maya Chen" width="80" height="80">
          <h4>Maya Chen</h4><p>Resin Expert</p>
        </a>
        <a href="/author/james-worth" class="author-card">
          <img src="https://s.alicdn.com/@sc02/kf/A95d7dbfc41e84390bbaa3f746110fb52K.jpg" alt="James Worth" width="80" height="80">
          <h4>James Worth</h4><p>Materials Scientist</p>
        </a>
        <a href="/author/sofia-reyes" class="author-card">
          <img src="https://s.alicdn.com/@sc02/kf/Ad51919fed3a241d08a499b06d0c9a5e7F.jpg" alt="Sofia Reyes" width="80" height="80">
          <h4>Sofia Reyes</h4><p>3D Designer</p>
        </a>
        <a href="/author/daniel-park" class="author-card">
          <img src="https://s.alicdn.com/@sc02/kf/A22d6ee5d5e804c739faafcf765dad124x.jpg" alt="Daniel Park" width="80" height="80">
          <h4>Daniel Park</h4><p>Slicer Expert</p>
        </a>
        <a href="/author/emma-taylor" class="author-card">
          <img src="https://s.alicdn.com/@sc02/kf/A82106d03c1df4246afe67f3c2d98837b8.jpg" alt="Emma Taylor" width="80" height="80">
          <h4>Emma Taylor</h4><p>Reviewer</p>
        </a>
        <a href="/author/ryan-walsh" class="author-card">
          <img src="https://s.alicdn.com/@sc02/kf/Afda85eebf23442b8b5a9cd8d17a9e468r.jpg" alt="Ryan Walsh" width="80" height="80">
          <h4>Ryan Walsh</h4><p>DIY Maker</p>
        </a>
        <a href="/author/lisa-zhang" class="author-card">
          <img src="https://s.alicdn.com/@sc02/kf/A51d5a20635514ba3af03148251ff2c32J.jpg" alt="Lisa Zhang" width="80" height="80">
          <h4>Lisa Zhang</h4><p>Industrial Specialist</p>
        </a>
      </div>
    </div>
  </section>

  <section class="features">
    <div class="container">
      <h2 class="section-title">Why <span>LayerCraftLog</span></h2>
      <div class="features-grid">
        <div class="feature-item">
          <div class="feature-icon">&#x1F3AF;</div>
          <h3>Tested, Not Theoretical</h3>
          <p>Every guide is based on real prints, real failures, and real solutions from our lab.</p>
        </div>
        <div class="feature-item">
          <div class="feature-icon">&#x1F52C;</div>
          <h3>Deep Material Science</h3>
          <p>We test filament properties — tensile strength, heat resistance, layer adhesion — so you pick the right material.</p>
        </div>
        <div class="feature-item">
          <div class="feature-icon">&#x1F6E0;</div>
          <h3>Practical Settings</h3>
          <p>Actual slicer profiles, temperature charts, and speed tables you can apply to your next print.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="cta">
    <div class="container">
      <h2>Ready to Level Up Your Prints?</h2>
      <p>Browse 500+ guides covering every aspect of 3D printing — from first layer calibration to production-grade workflows.</p>
      <a href="/fdm-printing" class="cta-btn">Start Reading</a>
    </div>
  </section>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand">
          <span class="footer-logo">layercraftlog.com</span>
          <p>Expert guides, reviews, and tutorials for FDM, resin, and industrial 3D printing.</p>
        </div>
        <nav class="footer-nav">
          <h4>Topics</h4>
          <ul>
            <li><a href="/fdm-printing">FDM Printing</a></li>
            <li><a href="/resin-printing">Resin Printing</a></li>
            <li><a href="/filaments">Filaments</a></li>
            <li><a href="/slicer-software">Slicer &amp; Software</a></li>
            <li><a href="/3d-modeling">3D Modeling</a></li>
            <li><a href="/printer-reviews">Printer Reviews</a></li>
          </ul>
        </nav>
        <nav class="footer-nav">
          <h4>Site</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/author/team">Authors</a></li>
          </ul>
        </nav>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 layercraftlog.com. All rights reserved.</p>
      </div>
    </div>
  </footer>
</body>
</html>`;
