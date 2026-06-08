import { useState, useRef, useCallback, useEffect } from "react";

const YELLOW = "#E6FF42";
const YELLOW_HOVER = "#f0ff7a";
const BG = "#F0F0F0";

const CATEGORIES = [
  "Albañil",
  "Arquitecto",
  "Ayudante de Construcción",
  "Carpintero",
  "Cerrajero",
  "Constructor de Piscinas",
  "Dibujante Técnico / Operador CAD",
  "Diseñador de Iluminación",
  "Diseñador de Interiores",
  "Ebanista",
  "Electricista",
  "Encofrador",
  "Especialista en Aislamiento",
  "Especialista en Climatización (HVAC)",
  "Especialista en Decks y Terrazas",
  "Estucador / Empastador",
  "Ferrallista / Armador",
  "Herrero",
  "Impermeabilizador",
  "Ingeniero Civil",
  "Instalador de Drywall (Tablarroquero / Yesero)",
  "Instalador de Gas",
  "Instalador de Pisos (Ceramiquero)",
  "Instalador de Sistemas de Riego",
  "Jardinero",
  "Maestro de Obra",
  "Operador de Maquinaria Pesada",
  "Paisajista (Diseñador de Exteriores)",
  "Parquetero",
  "Personal de Limpieza de Obra",
  "Pintor",
  "Plomero / Fontanero",
  "Restaurador",
  "Soldador",
  "Techador",
  "Técnico de Mantenimiento de Piscinas",
  "Técnico en Domótica (Casas Inteligentes)",
  "Topógrafo",
];

const BANNER_IMAGES = [
  "/__mockup/images/fixealo/banner1.png",
  "/__mockup/images/fixealo/banner2.png",
  "/__mockup/images/fixealo/banner3.png",
  "/__mockup/images/fixealo/banner4.png",
];

interface Ad {
  id: string;
  title: string;
  company: string;
  description: string;
  price: string;
  contact: string;
  categories: string[];
  images: string[];
  createdAt: number;
}

const SEED_ADS: Ad[] = [
  {
    id: "seed-1",
    title: "Remodelaciones y Acabados de Lujo",
    company: "Construye Pro S.A.",
    description: "Especialistas en remodelaciones integrales: cocinas, baños, salas. Acabados de primera calidad con materiales importados. Más de 15 años de experiencia en el sector.",
    price: "$500 - $5,000 USD",
    contact: "+1 (555) 234-5678",
    categories: ["Maestro de Obra", "Albañil", "Diseñador de Interiores"],
    images: ["/__mockup/images/fixealo/banner4.png"],
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: "seed-2",
    title: "Instalaciones Eléctricas Residenciales y Comerciales",
    company: "ElectroFix Solutions",
    description: "Instalación, reparación y mantenimiento de sistemas eléctricos. Certificados y con garantía. Atendemos emergencias 24/7.",
    price: "$80 - $800 USD",
    contact: "+1 (555) 876-5432",
    categories: ["Electricista"],
    images: ["/__mockup/images/fixealo/banner3.png"],
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: "seed-3",
    title: "Carpintería Fina y Muebles a Medida",
    company: "Maderas & Arte",
    description: "Fabricamos muebles únicos a medida: closets, cocinas, puertas, ventanas. Trabajamos con maderas nobles y MDF de alta densidad.",
    price: "$200 - $3,000 USD",
    contact: "+1 (555) 345-6789",
    categories: ["Carpintero", "Ebanista"],
    images: ["/__mockup/images/fixealo/banner2.png"],
    createdAt: Date.now() - 86400000,
  },
  {
    id: "seed-4",
    title: "Diseño Arquitectónico y Planos",
    company: "Studio Arch Venezuela",
    description: "Diseñamos tu proyecto desde cero: planos arquitectónicos, estructurales y eléctricos. Permisos municipales incluidos.",
    price: "$300 - $2,500 USD",
    contact: "+1 (555) 567-8901",
    categories: ["Arquitecto", "Ingeniero Civil", "Dibujante Técnico / Operador CAD"],
    images: ["/__mockup/images/fixealo/banner1.png"],
    createdAt: Date.now() - 3600000,
  },
];

const ADS_PER_PAGE = 15;

export function Fixealo() {
  const [page, setPage] = useState<"home" | "create">("home");
  const [ads, setAds] = useState<Ad[]>(SEED_ADS);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);
  const sidebarTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [form, setForm] = useState({
    title: "",
    company: "",
    description: "",
    price: "",
    contact: "",
    selectedCategories: [] as string[],
    images: [] as string[],
  });
  const [formError, setFormError] = useState("");
  const [published, setPublished] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setBannerIndex((i) => (i + 1) % BANNER_IMAGES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const x = e.clientX;
    if (x <= 32) {
      if (sidebarTimeout.current) clearTimeout(sidebarTimeout.current);
      setSidebarVisible(true);
    } else if (x > 240) {
      if (sidebarTimeout.current) clearTimeout(sidebarTimeout.current);
      sidebarTimeout.current = setTimeout(() => setSidebarVisible(false), 400);
    }
  }, []);

  const filteredAds = categoryFilter
    ? ads.filter((a) => a.categories.includes(categoryFilter))
    : ads;

  const totalPages = Math.ceil(filteredAds.length / ADS_PER_PAGE);
  const pagedAds = filteredAds
    .slice()
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice((currentPage - 1) * ADS_PER_PAGE, currentPage * ADS_PER_PAGE);

  const toggleCategory = (cat: string) => {
    setForm((prev) => {
      const has = prev.selectedCategories.includes(cat);
      if (has) {
        return { ...prev, selectedCategories: prev.selectedCategories.filter((c) => c !== cat) };
      }
      if (prev.selectedCategories.length >= 5) {
        setFormError("Puedes seleccionar un máximo de 5 categorías.");
        return prev;
      }
      setFormError("");
      return { ...prev, selectedCategories: [...prev.selectedCategories, cat] };
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result as string;
        setForm((prev) => ({ ...prev, images: [...prev.images, result] }));
      };
      reader.readAsDataURL(file);
    });
  };

  const handlePublish = () => {
    if (!form.title.trim()) { setFormError("El título es requerido."); return; }
    if (!form.company.trim()) { setFormError("El nombre de compañía es requerido."); return; }
    if (!form.description.trim()) { setFormError("La descripción es requerida."); return; }
    if (!form.contact.trim()) { setFormError("El número de contacto es requerido."); return; }
    if (form.selectedCategories.length === 0) { setFormError("Selecciona al menos una categoría."); return; }

    const newAd: Ad = {
      id: `ad-${Date.now()}`,
      title: form.title,
      company: form.company,
      description: form.description,
      price: form.price,
      contact: form.contact,
      categories: form.selectedCategories,
      images: form.images,
      createdAt: Date.now(),
    };
    setAds((prev) => [newAd, ...prev]);
    setPublished(true);
    setTimeout(() => {
      setForm({ title: "", company: "", description: "", price: "", contact: "", selectedCategories: [], images: [] });
      setPublished(false);
      setFormError("");
      setCurrentPage(1);
      setCategoryFilter(null);
      setPage("home");
    }, 1800);
  };

  return (
    <div
      style={{ fontFamily: "'Nunito', 'Montserrat', sans-serif", background: BG, minHeight: "100vh", position: "relative", overflowX: "hidden" }}
      onMouseMove={handleMouseMove}
    >
      {/* SIDEBAR */}
      <div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          height: "100vh",
          width: sidebarVisible ? "200px" : "0px",
          background: YELLOW,
          zIndex: 100,
          overflow: "hidden",
          transition: "width 0.3s cubic-bezier(0.4,0,0.2,1)",
          boxShadow: sidebarVisible ? "4px 0 24px rgba(0,0,0,0.13)" : "none",
          display: "flex",
          flexDirection: "column",
        }}
        onMouseLeave={() => {
          sidebarTimeout.current = setTimeout(() => setSidebarVisible(false), 400);
        }}
        onMouseEnter={() => {
          if (sidebarTimeout.current) clearTimeout(sidebarTimeout.current);
          setSidebarVisible(true);
        }}
      >
        <div style={{ paddingTop: "80px", overflowY: "auto", height: "100%" }}>
          <div style={{ padding: "8px 0", borderBottom: "2px solid rgba(0,0,0,0.1)", marginBottom: "8px" }}>
            <p style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: "11px", padding: "0 14px", letterSpacing: "0.08em", color: "#333", textTransform: "uppercase" }}>
              Categorías
            </p>
          </div>
          <button
            onClick={() => { setCategoryFilter(null); setCurrentPage(1); setSidebarVisible(false); }}
            style={{
              display: "block", width: "100%", textAlign: "left", padding: "7px 14px",
              background: categoryFilter === null ? "rgba(0,0,0,0.1)" : "transparent",
              border: "none", cursor: "pointer", fontFamily: "'Nunito', sans-serif",
              fontSize: "12px", fontWeight: 700, color: "#111",
              transition: "background 0.15s",
            }}
          >
            Todas
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => { setCategoryFilter(cat); setCurrentPage(1); setSidebarVisible(false); }}
              style={{
                display: "block", width: "100%", textAlign: "left", padding: "6px 14px",
                background: categoryFilter === cat ? "rgba(0,0,0,0.12)" : "transparent",
                border: "none", cursor: "pointer", fontFamily: "'Nunito', sans-serif",
                fontSize: "11.5px", fontWeight: 600, color: "#222",
                transition: "background 0.15s", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* HEADER */}
      <header style={{ background: YELLOW, padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px", position: "sticky", top: 0, zIndex: 50, boxShadow: "0 2px 12px rgba(0,0,0,0.1)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "18px", flex: 1 }}>
          <button
            onClick={() => { setPage("home"); setCategoryFilter(null); setCurrentPage(1); }}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
          >
            <span style={{ fontFamily: "'Pacifico', cursive", fontSize: "36px", color: "#111", letterSpacing: "-1px", lineHeight: 1 }}>
              Fixealo
            </span>
          </button>
          <span style={{ fontFamily: "'Satisfy', cursive", fontSize: "13px", color: "#333", maxWidth: "360px", lineHeight: "1.4", fontStyle: "italic" }}>
            "Cuando construimos, pensemos que construimos para siempre." – John Ruskin
          </span>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button style={{
            padding: "9px 22px", border: "2px solid #111", background: "transparent",
            fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "14px",
            cursor: "pointer", borderRadius: "6px", transition: "background 0.2s",
          }}
            onMouseEnter={e => (e.currentTarget.style.background = YELLOW_HOVER)}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            Sign Up
          </button>
          <button style={{
            padding: "9px 22px", border: "2px solid #111", background: "#111", color: YELLOW,
            fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "14px",
            cursor: "pointer", borderRadius: "6px", transition: "background 0.2s",
          }}
            onMouseEnter={e => (e.currentTarget.style.background = "#333")}
            onMouseLeave={e => (e.currentTarget.style.background = "#111")}
          >
            Login
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 24px" }}>

        {page === "home" ? (
          <>
            {/* Category filter active indicator */}
            {categoryFilter && (
              <div style={{ marginBottom: "16px", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "15px", color: "#444" }}>
                  Filtrando por:
                </span>
                <span style={{
                  background: YELLOW, border: "2px solid #111", borderRadius: "20px",
                  padding: "3px 14px", fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "14px"
                }}>
                  {categoryFilter}
                </span>
                <button
                  onClick={() => { setCategoryFilter(null); setCurrentPage(1); }}
                  style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 700, color: "#c00", fontSize: "13px" }}
                >
                  ✕ Quitar filtro
                </button>
              </div>
            )}

            {/* BANNER + CREAR ANUNCIO ROW */}
            <div style={{ position: "relative", marginBottom: "32px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "20px" }}>
                {/* Crear Anuncio Button */}
                <div style={{ paddingTop: "8px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <button
                    onClick={() => setPage("create")}
                    style={{
                      background: YELLOW, border: "2px solid #111", borderRadius: "8px",
                      padding: "14px 20px", fontFamily: "'Nunito', sans-serif", fontWeight: 800,
                      fontSize: "15px", cursor: "pointer", whiteSpace: "nowrap",
                      boxShadow: "3px 3px 0 #111", transition: "all 0.15s",
                      display: "flex", flexDirection: "column", alignItems: "center", gap: "4px",
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = YELLOW_HOVER; (e.currentTarget as HTMLButtonElement).style.transform = "translate(-1px,-1px)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = YELLOW; (e.currentTarget as HTMLButtonElement).style.transform = "translate(0,0)"; }}
                  >
                    <span style={{ fontSize: "22px" }}>+</span>
                    Crear Anuncio
                  </button>
                  <button
                    style={{
                      background: YELLOW, border: "2px solid #111", borderRadius: "8px",
                      padding: "14px 20px", fontFamily: "'Nunito', sans-serif", fontWeight: 800,
                      fontSize: "15px", cursor: "pointer", whiteSpace: "nowrap",
                      boxShadow: "3px 3px 0 #111", transition: "all 0.15s",
                      display: "flex", flexDirection: "column", alignItems: "center", gap: "4px",
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = YELLOW_HOVER; (e.currentTarget as HTMLButtonElement).style.transform = "translate(-1px,-1px)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = YELLOW; (e.currentTarget as HTMLButtonElement).style.transform = "translate(0,0)"; }}
                  >
                    <span style={{ fontSize: "22px" }}>🏢</span>
                    Mi Negocio
                  </button>
                </div>

                {/* Image Banner Carousel */}
                <div style={{ flex: 1, borderRadius: "12px", overflow: "hidden", border: "2px solid #ddd", position: "relative", height: "220px" }}>
                  {BANNER_IMAGES.map((src, i) => (
                    <img
                      key={src}
                      src={src}
                      alt={`Banner ${i + 1}`}
                      style={{
                        position: "absolute", top: 0, left: 0, width: "100%", height: "100%",
                        objectFit: "cover",
                        opacity: bannerIndex === i ? 1 : 0,
                        transition: "opacity 0.8s ease-in-out",
                      }}
                    />
                  ))}
                  <div style={{ position: "absolute", bottom: "10px", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "6px" }}>
                    {BANNER_IMAGES.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setBannerIndex(i)}
                        style={{
                          width: bannerIndex === i ? "22px" : "8px", height: "8px",
                          borderRadius: "4px", background: bannerIndex === i ? YELLOW : "rgba(255,255,255,0.7)",
                          border: "1px solid rgba(0,0,0,0.3)", cursor: "pointer",
                          transition: "all 0.3s", padding: 0,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ADS LIST */}
            <div style={{ marginBottom: "24px" }}>
              <h2 style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: "20px", color: "#111", marginBottom: "16px", borderBottom: "3px solid " + YELLOW, paddingBottom: "8px" }}>
                {categoryFilter ? `Anuncios — ${categoryFilter}` : "Anuncios Recientes"}
                <span style={{ marginLeft: "10px", fontWeight: 600, fontSize: "14px", color: "#666" }}>
                  ({filteredAds.length} {filteredAds.length === 1 ? "anuncio" : "anuncios"})
                </span>
              </h2>

              {pagedAds.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 0", color: "#888", fontFamily: "'Nunito', sans-serif", fontSize: "16px" }}>
                  No hay anuncios en esta categoría.
                  <br />
                  <button onClick={() => setPage("create")} style={{ marginTop: "12px", background: YELLOW, border: "2px solid #111", padding: "10px 24px", borderRadius: "8px", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "14px" }}>
                    ¡Sé el primero en publicar!
                  </button>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {pagedAds.map((ad, i) => (
                    <AdCard key={ad.id} ad={ad} index={i} />
                  ))}
                </div>
              )}
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "6px", marginTop: "32px", marginBottom: "16px" }}>
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(p => p - 1)}
                  style={{ padding: "7px 14px", border: "2px solid #ccc", borderRadius: "6px", background: currentPage === 1 ? "#f5f5f5" : "#fff", cursor: currentPage === 1 ? "default" : "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "13px", color: currentPage === 1 ? "#bbb" : "#333" }}
                >
                  ‹
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setCurrentPage(p)}
                    style={{
                      padding: "7px 13px", border: "2px solid " + (currentPage === p ? "#111" : "#ddd"),
                      borderRadius: "6px", background: currentPage === p ? YELLOW : "#fff",
                      cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 700,
                      fontSize: "13px", color: "#111", transition: "all 0.15s",
                    }}
                  >
                    {p}
                  </button>
                ))}
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(p => p + 1)}
                  style={{ padding: "7px 14px", border: "2px solid #ccc", borderRadius: "6px", background: currentPage === totalPages ? "#f5f5f5" : "#fff", cursor: currentPage === totalPages ? "default" : "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "13px", color: currentPage === totalPages ? "#bbb" : "#333" }}
                >
                  ›
                </button>
              </div>
            )}
          </>
        ) : (
          /* CREATE AD PAGE */
          <div style={{ maxWidth: "720px", margin: "0 auto", animation: "fadeIn 0.4s ease" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "28px" }}>
              <button
                onClick={() => setPage("home")}
                style={{ background: "none", border: "2px solid #111", borderRadius: "6px", padding: "6px 14px", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "13px", transition: "background 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.background = YELLOW)}
                onMouseLeave={e => (e.currentTarget.style.background = "none")}
              >
                ← Volver
              </button>
              <h1 style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: "26px", color: "#111", margin: 0 }}>
                Crear Anuncio
              </h1>
            </div>

            {published ? (
              <div style={{ textAlign: "center", padding: "60px 0", animation: "fadeIn 0.4s ease" }}>
                <div style={{ fontSize: "56px", marginBottom: "16px" }}>✅</div>
                <h2 style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: "24px", color: "#111" }}>
                  ¡Anuncio publicado con éxito!
                </h2>
                <p style={{ color: "#666", fontFamily: "'Nunito', sans-serif" }}>Redirigiendo a la página principal...</p>
              </div>
            ) : (
              <div style={{ background: "#fff", border: "2px solid #ddd", borderRadius: "12px", padding: "32px" }}>
                {formError && (
                  <div style={{ background: "#ffe5e5", border: "1px solid #f00", borderRadius: "6px", padding: "10px 16px", marginBottom: "20px", fontFamily: "'Nunito', sans-serif", fontWeight: 600, color: "#c00", fontSize: "14px" }}>
                    {formError}
                  </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <FormField label="Título *">
                    <input
                      value={form.title}
                      onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                      placeholder="Ej: Electricista profesional para instalaciones residenciales"
                      style={inputStyle}
                    />
                  </FormField>

                  <FormField label="Nombre de Compañía *">
                    <input
                      value={form.company}
                      onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                      placeholder="Nombre de tu empresa o negocio"
                      style={inputStyle}
                    />
                  </FormField>

                  <FormField label="Descripción *">
                    <textarea
                      value={form.description}
                      onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                      placeholder="Describe tus servicios, experiencia y área de trabajo..."
                      rows={4}
                      style={{ ...inputStyle, resize: "vertical", minHeight: "100px" }}
                    />
                  </FormField>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                    <FormField label="Precios Aproximados">
                      <input
                        value={form.price}
                        onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                        placeholder="Ej: $50 - $200 USD"
                        style={inputStyle}
                      />
                    </FormField>
                    <FormField label="Número de Contacto *">
                      <input
                        value={form.contact}
                        onChange={e => setForm(f => ({ ...f, contact: e.target.value }))}
                        placeholder="+1 (555) 000-0000"
                        style={inputStyle}
                      />
                    </FormField>
                  </div>

                  <FormField label={`Categorías (máx. 5) — Seleccionadas: ${form.selectedCategories.length}/5`}>
                    <div style={{ maxHeight: "200px", overflowY: "auto", border: "2px solid #ddd", borderRadius: "8px", padding: "10px", background: "#fafafa" }}>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                        {CATEGORIES.map((cat) => {
                          const selected = form.selectedCategories.includes(cat);
                          const disabled = !selected && form.selectedCategories.length >= 5;
                          return (
                            <button
                              key={cat}
                              onClick={() => toggleCategory(cat)}
                              disabled={disabled}
                              style={{
                                padding: "5px 12px", border: "2px solid " + (selected ? "#111" : "#ccc"),
                                borderRadius: "20px", background: selected ? YELLOW : "#fff",
                                fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "12px",
                                cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.45 : 1,
                                transition: "all 0.15s", color: "#111",
                              }}
                            >
                              {selected && "✓ "}{cat}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    {form.selectedCategories.length > 0 && (
                      <div style={{ marginTop: "8px", display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {form.selectedCategories.map(c => (
                          <span key={c} style={{ background: YELLOW, border: "2px solid #111", borderRadius: "20px", padding: "3px 12px", fontSize: "12px", fontFamily: "'Nunito', sans-serif", fontWeight: 700 }}>
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </FormField>

                  <FormField label="Fotos del Anuncio">
                    <label style={{
                      display: "flex", alignItems: "center", justifyContent: "center",
                      border: "2px dashed #bbb", borderRadius: "8px", padding: "18px",
                      cursor: "pointer", background: "#fafafa", fontFamily: "'Nunito', sans-serif",
                      fontWeight: 600, fontSize: "14px", color: "#666", gap: "10px", transition: "border-color 0.2s",
                    }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = "#888"}
                      onMouseLeave={e => e.currentTarget.style.borderColor = "#bbb"}
                    >
                      📷 Subir fotos (JPG, PNG)
                      <input type="file" accept="image/*" multiple onChange={handleImageUpload} style={{ display: "none" }} />
                    </label>
                    {form.images.length > 0 && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" }}>
                        {form.images.map((img, i) => (
                          <div key={i} style={{ position: "relative" }}>
                            <img src={img} alt={`upload ${i}`} style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "6px", border: "2px solid #ddd" }} />
                            <button
                              onClick={() => setForm(f => ({ ...f, images: f.images.filter((_, j) => j !== i) }))}
                              style={{ position: "absolute", top: "-6px", right: "-6px", width: "20px", height: "20px", borderRadius: "50%", background: "#c00", color: "#fff", border: "none", cursor: "pointer", fontSize: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </FormField>

                  <button
                    onClick={handlePublish}
                    style={{
                      padding: "15px", background: YELLOW, border: "2px solid #111",
                      borderRadius: "8px", fontFamily: "'Nunito', sans-serif", fontWeight: 900,
                      fontSize: "17px", cursor: "pointer", letterSpacing: "0.02em",
                      boxShadow: "3px 3px 0 #111", transition: "all 0.15s", color: "#111",
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = YELLOW_HOVER; (e.currentTarget as HTMLButtonElement).style.transform = "translate(-1px,-1px)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = YELLOW; (e.currentTarget as HTMLButtonElement).style.transform = "translate(0,0)"; }}
                  >
                    Publicar Anuncio
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

function AdCard({ ad, index }: { ad: Ad; index: number }) {
  const img = ad.images[0];
  return (
    <div
      style={{
        display: "flex", border: "2px solid #111", borderRadius: "10px", overflow: "hidden",
        background: "#fff", boxShadow: "2px 2px 0 #ddd",
        animation: "slideIn 0.4s ease both",
        animationDelay: `${index * 0.05}s`,
        transition: "box-shadow 0.2s, transform 0.2s",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "4px 4px 0 #bbb"; (e.currentTarget as HTMLDivElement).style.transform = "translate(-1px,-1px)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "2px 2px 0 #ddd"; (e.currentTarget as HTMLDivElement).style.transform = "translate(0,0)"; }}
    >
      {/* Image */}
      <div style={{ width: "200px", flexShrink: 0, background: "#eee", position: "relative", minHeight: "160px" }}>
        {img ? (
          <img src={img} alt={ad.title} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0 }} />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "absolute", top: 0, left: 0, color: "#bbb", fontSize: "40px" }}>
            🔧
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ flex: 1, padding: "16px 20px", display: "flex", flexDirection: "column", gap: "6px" }}>
        <h3 style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: "17px", color: "#111", margin: 0, lineHeight: 1.3 }}>
          {ad.title}
        </h3>
        <p style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "13px", color: "#555", margin: 0 }}>
          🏢 {ad.company}
        </p>
        <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: "13.5px", color: "#444", margin: 0, lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as "vertical", overflow: "hidden" }}>
          {ad.description}
        </p>
        <div style={{ display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap", marginTop: "4px" }}>
          {ad.price && (
            <span style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: "14px", color: "#111" }}>
              💰 {ad.price}
            </span>
          )}
          <span style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "13px", color: "#333" }}>
            📞 {ad.contact}
          </span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginTop: "4px" }}>
          {ad.categories.map((cat) => (
            <span
              key={cat}
              style={{
                background: "#E6FF42", border: "1.5px solid #bbb", borderRadius: "12px",
                padding: "2px 10px", fontFamily: "'Nunito', sans-serif",
                fontWeight: 700, fontSize: "11px", color: "#333",
              }}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ display: "block", fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: "13px", color: "#333", marginBottom: "8px", letterSpacing: "0.03em" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "10px 14px", border: "2px solid #ddd", borderRadius: "8px",
  fontFamily: "'Nunito', sans-serif", fontSize: "14px", fontWeight: 600, color: "#111",
  background: "#fafafa", outline: "none", boxSizing: "border-box",
  transition: "border-color 0.2s",
};
