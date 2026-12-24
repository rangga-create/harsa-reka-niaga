import Link from "next/link";
export const metadata = { title: "Documentation", description: "Harsa Reka Niaga — Guides, shipment records, photos, and videos that show how sourcing and trade move from inquiry to delivery." };

export default function DocumentationPage() {
  return (
    <div className="pg-documentation" style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      background: "#FBF7EE",
      color: "#45524C",
      fontSize: "17px",
      lineHeight: "1.75",
      overflow: "hidden",
    }}>
      {/* ================= HERO ================= */}
      <section style={{ position: "relative", background: "#0E241D" }}>
        <img src="/images/documentation-hero.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(10,30,23,0.97) 0%, rgba(10,30,23,0.88) 52%, rgba(10,30,23,0.4) 100%)" }} />
        <div style={{
          position: "relative",
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "0 24px",
        }}>
          <header style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            padding: "20px 0",
            borderBottom: "1px solid rgba(227,201,155,0.28)",
          }}>
            <Link href="/" style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}>
              <div style={{ width: "46px", height: "46px", border: "1px solid #E3C99B", display: "flex", alignItems: "center", justifyContent: "center", color: "#E3C99B", fontFamily: "'Fraunces', serif", fontSize: "21px" }}><img src="/logo.png" alt="Logo Harsa Reka Niaga" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div>
              <div style={{ lineHeight: "1.3" }}>
                <div style={{ color: "#FFFFFF", fontWeight: "700", fontSize: "14px", letterSpacing: "0.08em" }}>HARSA REKA NIAGA</div>
                <div style={{ color: "#C9D4CE", fontSize: "11px", letterSpacing: "0.22em" }}>SOURCING & TRADE</div>
              </div>
            </Link>
            <nav style={{ display: "flex", flexWrap: "wrap", gap: "28px", fontSize: "14px", fontWeight: "500" }}> <Link href="/" style={{ color: "#FFFFFF" }}>Home</Link> <Link href="/about" style={{ color: "#FFFFFF" }}>About Us</Link> <Link href="/solutions" style={{ color: "#FFFFFF" }}>Our Solutions</Link> <Link href="/products" style={{ color: "#FFFFFF" }}>Products</Link> <Link href="/documentation" aria-current="page" style={{ color: "#E3C99B", borderBottom: "2px solid #E3C99B" }}>Documentation</Link> </nav>
            <a className="btn" href="#request" style={{ background: "#E3C99B", color: "#122B23", fontWeight: "700", fontSize: "14px", padding: "10px 24px", borderRadius: "999px" }}>Partner with us</a>
          </header>
          <div id="top" className="rise" style={{
            padding: "112px 0 128px",
            maxWidth: "920px",
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", color: "#E3C99B", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}><span style={{ width: "48px", height: "1px", background: "#E3C99B" }} />DOCUMENTATION</div>
            <h1 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(50px, 8.4vw, 112px)", lineHeight: "0.98", color: "#FFFFFF" }}>Every step, <em style={{ color: "#E3C99B" }}>documented.</em></h1>
            <p style={{ margin: "0", maxWidth: "580px", color: "#E2E9E5", fontSize: "19px" }}>Guides, shipment records, photos, and videos that show how sourcing and trade move from inquiry to delivery.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}> <a className="chip" href="#documents" style={{ color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.55)", fontWeight: "700", fontSize: "14px", padding: "12px 24px", borderRadius: "999px" }}>Documents</a> <a className="chip" href="#photos" style={{ color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.55)", fontWeight: "700", fontSize: "14px", padding: "12px 24px", borderRadius: "999px" }}>Photos</a> <a className="chip" href="#videos" style={{ color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.55)", fontWeight: "700", fontSize: "14px", padding: "12px 24px", borderRadius: "999px" }}>Videos</a> </div>
          </div>
        </div>
      </section>
      {/* ================= TICKER ================= */}
      <section style={{ background: "#E3C99B" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto", padding: "28px 24px", overflow: "hidden", fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: "28px", color: "#122B23" }}>
          <div className="ticker-track">
            <span>Inquiry</span><span aria-hidden="true">✦</span><span>Quotation</span><span aria-hidden="true">✦</span><span>Coordination</span><span aria-hidden="true">✦</span><span>Shipping</span><span aria-hidden="true">✦</span><span>Delivery</span><span aria-hidden="true">✦</span>
            <span aria-hidden="true">Inquiry</span><span aria-hidden="true">✦</span><span aria-hidden="true">Quotation</span><span aria-hidden="true">✦</span><span aria-hidden="true">Coordination</span><span aria-hidden="true">✦</span><span aria-hidden="true">Shipping</span><span aria-hidden="true">✦</span><span aria-hidden="true">Delivery</span><span aria-hidden="true">✦</span>
          </div>
        </div>
      </section>
      {/* ================= DOCUMENTS ================= */}
      <section id="documents" style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "120px 24px 80px",
        display: "flex",
        flexDirection: "column",
        gap: "56px",
      }}>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          gap: "32px",
        }}>
          <div style={{ flex: "2 1 540px", minWidth: "0" }}>
            <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>01 · DOCUMENTS</div>
            <h2 style={{ margin: "16px 0 0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 5.6vw, 76px)", lineHeight: "1.06", color: "#122B23" }}>Guides <em style={{ color: "#835C2E" }}>& references</em></h2>
          </div>
          <p style={{ flex: "1 1 300px", margin: "0" }}>Reference materials for preparing a requirement and understanding shipping and trade paperwork.</p>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
        }}>
          <article style={{
            background: "#FFFFFF",
            border: "1px solid #E6DFCF",
            borderRadius: "20px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}>
            <div className="pic" style={{ height: "210px" }}><img src="/images/documentation-checklist.jpg" alt="Reviewing a checklist beside laptops" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              flex: "1",
            }}>
              <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>SOURCING GUIDE</div>
              <h3 style={{ margin: "10px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.15", color: "#122B23" }}>Product Requirement Checklist</h3>
              <p style={{ margin: "0 0 22px", fontSize: "15px", flex: "1" }}>Key specifications to prepare before sourcing: product type, quality, volume, packaging, and delivery terms.</p>
              <Link href="/inquiry?topic=Documentation%20request" style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>REQUEST DOCUMENT →</Link>
            </div>
          </article>
          <article style={{
            background: "#FFFFFF",
            border: "1px solid #E6DFCF",
            borderRadius: "20px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}>
            <div className="pic" style={{ height: "210px" }}><img src="/images/documentation-handshake.jpg" alt="Handshake" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              flex: "1",
            }}>
              <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>TRADE PROCESS</div>
              <h3 style={{ margin: "10px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.15", color: "#122B23" }}>Inquiry to Delivery Workflow</h3>
              <p style={{ margin: "0 0 22px", fontSize: "15px", flex: "1" }}>A step-by-step overview of how inquiries, quotations, coordination, and delivery are documented.</p>
              <Link href="/inquiry?topic=Documentation%20request" style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>REQUEST DOCUMENT →</Link>
            </div>
          </article>
          <article style={{
            background: "#FFFFFF",
            border: "1px solid #E6DFCF",
            borderRadius: "20px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}>
            <div className="pic" style={{ height: "210px" }}><img src="/images/documentation-shipping.jpg" alt="Container ship at port" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              flex: "1",
            }}>
              <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>LOGISTICS</div>
              <h3 style={{ margin: "10px 0 12px", fontFamily: "'Fraunces', serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.15", color: "#122B23" }}>Shipping & Documentation Basics</h3>
              <p style={{ margin: "0 0 22px", fontSize: "15px", flex: "1" }}>Common documents and terms used in trade coordination, including Incoterms, packing lists, and delivery notes.</p>
              <Link href="/inquiry?topic=Documentation%20request" style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>REQUEST DOCUMENT →</Link>
            </div>
          </article>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
        }}>
          <div style={{
            border: "1.5px dashed #C9B58A",
            borderRadius: "20px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}>
            <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>PENGANGKUTAN</div>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: "24px", color: "#122B23" }}>Pre-Shipment Document Checklist</div>
            <div style={{ fontSize: "15px" }}>The documents we check before every loading: quantity and weight records, packing list, and transport documents that follow the shipment to its destination.</div>
            <Link href="/inquiry?topic=Documentation%20request" style={{ marginTop: "12px", fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>REQUEST DOCUMENT →</Link>
          </div>
          <div style={{
            border: "1.5px dashed #C9B58A",
            borderRadius: "20px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}>
            <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>PRODUK</div>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: "24px", color: "#122B23" }}>Product Specification Sheets</div>
            <div style={{ fontSize: "15px" }}>Specification sheets per commodity — quality, moisture, packaging, and available volume for corn, biomass, feed materials, and plantation products.</div>
            <Link href="/inquiry?topic=Documentation%20request" style={{ marginTop: "12px", fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>REQUEST DOCUMENT →</Link>
          </div>
          <div style={{
            border: "1.5px dashed #C9B58A",
            borderRadius: "20px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}>
            <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em" }}>LAINNYA</div>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: "24px", color: "#122B23" }}>Company &amp; Partnership Documents</div>
            <div style={{ fontSize: "15px" }}>Company profile and partnership documents for buyers and partners, shared on request after we understand your requirement.</div>
            <Link href="/inquiry?topic=Documentation%20request" style={{ marginTop: "12px", fontWeight: "700", fontSize: "13px", letterSpacing: "0.08em", color: "#122B23" }}>REQUEST DOCUMENT →</Link>
          </div>
        </div>
      </section>
      {/* ================= PHOTOS ================= */}
      <section id="photos" style={{ background: "#F2EBDD" }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "104px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "48px",
        }}>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            gap: "32px",
          }}>
            <div style={{ flex: "2 1 540px", minWidth: "0" }}>
              <div style={{ color: "#835C2E", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>02 · PHOTOS</div>
              <h2 style={{ margin: "16px 0 0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 5.6vw, 76px)", lineHeight: "1.06", color: "#122B23" }}>From the field <em style={{ color: "#835C2E" }}>to the port</em></h2>
            </div>
            <p style={{ flex: "1 1 300px", margin: "0" }}>Photo records of products, loading, shipping, and delivery.</p>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}>
            <figure style={{ margin: "0" }}>
              <img src="/media/documentation/foto-produk.jpg" alt="Alat pengukur kadar air dengan tumpukan jagung di belakangnya" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "center 65%", borderRadius: "16px", display: "block", background: "#E4DCCB" }} />
              <figcaption style={{ paddingTop: "12px", fontSize: "14px", fontWeight: "700", color: "#122B23" }}>Pengecekan kadar air jagung di gudang.</figcaption>
            </figure>
            <figure style={{ margin: "0" }}>
              <img src="/media/documentation/foto-pemuatan.jpg" alt="Pekerja memuat karung ke truk di gudang" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "16px", display: "block", background: "#E4DCCB" }} />
              <figcaption style={{ paddingTop: "12px", fontSize: "14px", fontWeight: "700", color: "#122B23" }}>Pemuatan karung ke truk di gudang.</figcaption>
            </figure>
            <figure style={{ margin: "0" }}>
              <img src="/media/documentation/foto-pengangkutan.jpg" alt="Pekerja menyusun karung di bak truk" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "16px", display: "block", background: "#E4DCCB" }} />
              <figcaption style={{ paddingTop: "12px", fontSize: "14px", fontWeight: "700", color: "#122B23" }}>Penyusunan karung di bak truk untuk pengangkutan.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      {/* ================= VIDEOS ================= */}
      <section id="videos" style={{ background: "#122B23" }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "104px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "48px",
        }}>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            gap: "32px",
          }}>
            <div style={{ flex: "2 1 540px", minWidth: "0" }}>
              <div style={{ color: "#E3C99B", fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em" }}>03 · VIDEOS</div>
              <h2 style={{ margin: "16px 0 0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 5.6vw, 76px)", lineHeight: "1.06", color: "#FFFFFF" }}>See it <em style={{ color: "#E3C99B" }}>in motion</em></h2>
            </div>
            <p style={{ flex: "1 1 300px", margin: "0", color: "#C9D4CE" }}>Short videos of loading, shipping, and how the process works.</p>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}>
            <figure style={{ margin: "0" }}>
              <video src="/media/documentation/video-pengangkutan.mp4" poster="/media/documentation/poster-pengangkutan.jpg" controls playsInline preload="none" style={{ width: "100%", aspectRatio: "9 / 16", borderRadius: "16px", background: "#21453A", display: "block", objectFit: "cover" }} />
              <figcaption style={{ paddingTop: "14px", color: "#FFFFFF", fontWeight: "700" }}>Stok jagung dalam karung di gudang</figcaption>
            </figure>
            <figure style={{ margin: "0" }}>
              <video src="/media/documentation/video-01.mp4" poster="/media/documentation/poster-01.jpg" controls playsInline preload="none" style={{ width: "100%", aspectRatio: "9 / 16", borderRadius: "16px", background: "#21453A", display: "block", objectFit: "cover" }} />
              <figcaption style={{ paddingTop: "14px", color: "#FFFFFF", fontWeight: "700" }}>Pelet di dalam karung</figcaption>
            </figure>
            <figure style={{ margin: "0" }}>
              <video src="/media/documentation/video-02.mp4" poster="/media/documentation/poster-02.jpg" controls playsInline preload="none" style={{ width: "100%", aspectRatio: "9 / 16", borderRadius: "16px", background: "#21453A", display: "block", objectFit: "cover" }} />
              <figcaption style={{ paddingTop: "14px", color: "#FFFFFF", fontWeight: "700" }}>Tumpukan bahan curah di gudang</figcaption>
            </figure>
            <figure style={{ margin: "0" }}>
              <video src="/media/documentation/video-03.mp4" poster="/media/documentation/poster-03.jpg" controls playsInline preload="none" style={{ width: "100%", aspectRatio: "9 / 16", borderRadius: "16px", background: "#21453A", display: "block", objectFit: "cover" }} />
              <figcaption style={{ paddingTop: "14px", color: "#FFFFFF", fontWeight: "700" }}>Dokumentasi gudang dan pengangkutan</figcaption>
            </figure>
            <figure style={{ margin: "0" }}>
              <video src="/media/documentation/video-04.mp4" poster="/media/documentation/poster-04.jpg" controls playsInline preload="none" style={{ width: "100%", aspectRatio: "9 / 16", borderRadius: "16px", background: "#21453A", display: "block", objectFit: "cover" }} />
              <figcaption style={{ paddingTop: "14px", color: "#FFFFFF", fontWeight: "700" }}>Pengisian material bubuk ke dalam karung</figcaption>
            </figure>
            <figure style={{ margin: "0" }}>
              <video src="/media/documentation/video-05.mp4" poster="/media/documentation/poster-05.jpg" controls playsInline preload="none" style={{ width: "100%", aspectRatio: "9 / 16", borderRadius: "16px", background: "#21453A", display: "block", objectFit: "cover" }} />
              <figcaption style={{ paddingTop: "14px", color: "#FFFFFF", fontWeight: "700" }}>Pengecekan material bubuk</figcaption>
            </figure>
            <figure style={{ margin: "0" }}>
              <video src="/media/documentation/video-06.mp4" poster="/media/documentation/poster-06.jpg" controls playsInline preload="none" style={{ width: "100%", aspectRatio: "9 / 16", borderRadius: "16px", background: "#21453A", display: "block", objectFit: "cover" }} />
              <figcaption style={{ paddingTop: "14px", color: "#FFFFFF", fontWeight: "700" }}>Pengecekan tekstur material bubuk</figcaption>
            </figure>
            <figure style={{ margin: "0" }}>
              <video src="/media/documentation/video-07.mp4" poster="/media/documentation/poster-07.jpg" controls playsInline preload="none" style={{ width: "100%", aspectRatio: "9 / 16", borderRadius: "16px", background: "#21453A", display: "block", objectFit: "cover" }} />
              <figcaption style={{ paddingTop: "14px", color: "#FFFFFF", fontWeight: "700" }}>Pekerja di bak pikap pengangkutan</figcaption>
            </figure>
            <figure style={{ margin: "0" }}>
              <video src="/media/documentation/video-08.mp4" poster="/media/documentation/poster-08.jpg" controls playsInline preload="none" style={{ width: "100%", aspectRatio: "9 / 16", borderRadius: "16px", background: "#21453A", display: "block", objectFit: "cover" }} />
              <figcaption style={{ paddingTop: "14px", color: "#FFFFFF", fontWeight: "700" }}>Jagung dituang ke lantai gudang</figcaption>
            </figure>
          </div>
        </div>
      </section>
      {/* ================= REQUEST ================= */}
      <section id="request" style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "104px 24px",
        display: "flex",
        flexWrap: "wrap",
        gap: "48px",
        alignItems: "center",
      }}>
        <div style={{
          flex: "1 1 460px",
          minWidth: "0",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "22px",
        }}>
          <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.28em", color: "#835C2E" }}>NEED SOMETHING SPECIFIC?</div>
          <h2 style={{ margin: "0", fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(38px, 5vw, 64px)", lineHeight: "1.08", color: "#122B23" }}>Need a specific <em style={{ color: "#835C2E" }}>document?</em></h2>
          <p style={{ margin: "0" }}>Need a specific document or sourcing reference? Contact our team and we will share the relevant materials for your requirement.</p>
          <Link className="btn" href="/inquiry?topic=Documentation%20request" style={{ background: "#122B23", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "16px 32px", borderRadius: "999px" }}>Contact our team →</Link>
        </div>
        <div className="pic" style={{ flex: "1 1 380px", minWidth: "0", height: "340px", borderRadius: "240px 240px 20px 20px" }}><img src="/images/documentation-hero.jpg" alt="Aerial view of a container port" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /></div>
      </section>
      {/* ================= FOOTER ================= */}
      <footer style={{
        background: "#0E241D",
        color: "#C9D4CE",
        fontSize: "14px",
      }}>
        <div style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "72px 24px 40px",
        }}>
          <div style={{ fontFamily: "'Fraunces', serif", fontWeight: "300", fontSize: "clamp(40px, 8vw, 104px)", lineHeight: "1.1", color: "#E3C99B" }}>Harsa Reka Niaga</div>
          <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #2C473D", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "16px" }}> <span>Sourcing & Procurement · Trade Brokerage · Sales Representation · Trade Coordination</span> <span><Link href="/case-studies">Case Studies</Link> · <Link href="/faq">FAQ</Link> · <Link href="/search">Search</Link> · <Link href="/sitemap">Sitemap</Link></span> <span><Link href="/contact">Contact us</Link> · Indonesia</span> <span>© 2026 Harsa Reka Niaga</span> </div>
        </div>
      </footer>
    </div>
  );
}
