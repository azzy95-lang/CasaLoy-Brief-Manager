import { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard, PlusCircle, Users, BarChart3, Search, X, Check,
  Package, Globe, Calendar, LogOut, Trash2, ShieldCheck,
  User as UserIcon, ChevronDown, ChevronLeft, ChevronRight, FileText, AlertTriangle,
  Upload, Paperclip, Download, Image as ImageIcon, Mail, Lock, Loader2
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from "recharts";
import { supabase } from "./supabaseClient";

/* ------------------------------------------------------------------ */
/* TOKENS                                                              */
/* ------------------------------------------------------------------ */
const C = {
  bg: "#101010",
  bgRaised: "#191918",
  bgCard: "#1D1C1A",
  border: "#332F2A",
  borderSoft: "#242220",
  gray50: "#7E7B76",
  gray25: "#403C37",
  text: "#F1EFEA",
  textDim: "#A8A39B",
  textMute: "#6E6A63",
  copper: "#BE7C4D",
  copperLight: "#E3A876",
  copperDark: "#8A5735",
  copperTint: "rgba(190,124,77,0.14)",
  amber: "#C9A227",
  amberTint: "rgba(201,162,39,0.14)",
  sage: "#7C9B6C",
  sageTint: "rgba(124,155,108,0.14)",
  brick: "#A2543F",
  brickTint: "rgba(162,84,63,0.16)",
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
`;
const DISPLAY_FONT = "'Fraunces', serif";
const BODY_FONT = "'Inter', sans-serif";
const MONO_FONT = "'IBM Plex Mono', monospace";

const LOGO_SRC = "data:image/png;base64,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";

/* ------------------------------------------------------------------ */
/* CATALOGS (del brief real + logística de exportación)                */
/* ------------------------------------------------------------------ */
const DEPARTMENTS = ["Marketing", "Comercial", "Trading", "Maquila", "Dirección", "Calidad"];

const MARCAS = ["Casa Loy", "TADDEL", "Tierra Zafiro", "Nativo", "Casa Loy Tequilera", "Otra"];

const OBJETIVOS = ["Awareness", "Ventas", "Mensajes", "Branding", "Conversión", "Lanzamiento"];
const CTAS = ["Comprar", "Mensaje", "Reservar", "Escanear QR", "Otro"];
const CANALES = ["Instagram", "Facebook", "LinkedIn", "Punto de Venta", "Story", "Evento", "Otro"];

const LINEAS_VISUALES = ["Premium", "Editorial", "Comercial", "Minimalista", "Elegante", "Divertida", "Luxury", "Corporativa"];
const ASPECTOS_REFERENCIA = ["Color", "Composición", "Iluminación", "Tipografía", "Estilo", "Otro"];

const TIPOS_ENTREGABLE = ["Post", "Reel", "Story", "Banner", "Impresión", "Presentación", "Video", "Mockup"];
const FORMATOS_ORIENTACION = ["Vertical", "Horizontal", "4:5", "Story", "Otro"];
const MEDIOS_USO = ["Digital", "Impresión", "Pantalla", "Packaging", "Ads"];
const RESOLUCIONES = ["RGB", "CMYK", "300 DPI", "Otro"];
const ARCHIVOS_FINALES = ["PNG", "JPG", "PDF", "AI", "MP4", "Editable"];

const MATERIAL_FISICO = [
  "Tent card","Volante","Póster","Tríptico","Díptico","Stopper","Case card",
  "Etiqueta","Caja / Empaque","Exhibidor de piso","Otro"
];

const MX_ESTADOS = [
  "Aguascalientes","Baja California","Baja California Sur","Campeche","Chiapas",
  "Chihuahua","Ciudad de México","Coahuila","Colima","Durango","Estado de México",
  "Guanajuato","Guerrero","Hidalgo","Jalisco","Michoacán","Morelos","Nayarit",
  "Nuevo León","Oaxaca","Puebla","Querétaro","Quintana Roo","San Luis Potosí",
  "Sinaloa","Sonora","Tabasco","Tamaulipas","Tlaxcala","Veracruz","Yucatán","Zacatecas"
];
const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire",
  "New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio",
  "Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota",
  "Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia",
  "Wisconsin","Wyoming","Distrito de Columbia"
];

const STATUS = ["Nuevo", "En revisión", "En proceso", "Listo para aprobación", "Completado"];
const STATUS_STYLE = {
  "Nuevo": { fg: C.copperLight, bg: C.copperTint },
  "En revisión": { fg: C.amber, bg: C.amberTint },
  "En proceso": { fg: C.copperLight, bg: C.copperTint },
  "Listo para aprobación": { fg: C.sage, bg: C.sageTint },
  "Completado": { fg: C.sage, bg: C.sageTint },
};

const PRIORIDADES = ["Baja", "Media", "Alta", "Urgente"];
const PRIORITY_STYLE = {
  "Baja": { fg: C.textDim, bg: "rgba(255,255,255,0.06)" },
  "Media": { fg: C.amber, bg: C.amberTint },
  "Alta": { fg: C.copperLight, bg: C.copperTint },
  "Urgente": { fg: C.brick, bg: C.brickTint },
};

const uid = () => Math.random().toString(36).slice(2, 10);
const newId = () => (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${uid()}`);
const todayISO = () => new Date().toISOString().slice(0, 10);
const fmtDate = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("es-MX", { day: "2-digit", month: "short", year: "numeric" });
};
const folio = (createdAt, seq) => {
  const d = new Date(createdAt);
  const y = String(d.getFullYear()).slice(2);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `CB-${y}${m}-${String(seq).padStart(3, "0")}`;
};

/* ------------------------------------------------------------------ */
/* PRIMITIVES                                                           */
/* ------------------------------------------------------------------ */
function Badge({ label, fg, bg }) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap"
      style={{ color: fg, backgroundColor: bg, fontFamily: BODY_FONT }}>
      {label}
    </span>
  );
}

function Field({ label, required, children, hint }) {
  return (
    <label className="block mb-5">
      <span className="block text-xs uppercase tracking-wider mb-2"
        style={{ color: C.textDim, fontFamily: BODY_FONT, letterSpacing: "0.08em" }}>
        {label}{required && <span style={{ color: C.copper }}> *</span>}
      </span>
      {children}
      {hint && <span className="block text-xs mt-1" style={{ color: C.textMute }}>{hint}</span>}
    </label>
  );
}

const inputStyle = { backgroundColor: C.bgRaised, border: `1px solid ${C.border}`, color: C.text, fontFamily: BODY_FONT };

function TextInput(props) {
  return (
    <input {...props}
      className={"w-full rounded-lg px-3 py-2.5 text-sm outline-none " + (props.className || "")}
      style={{ ...inputStyle, ...(props.style || {}) }}
      onFocus={(e) => (e.target.style.borderColor = C.copper)}
      onBlur={(e) => (e.target.style.borderColor = C.border)} />
  );
}

function TextArea(props) {
  return (
    <textarea {...props}
      className={"w-full rounded-lg px-3 py-2.5 text-sm outline-none resize-none " + (props.className || "")}
      style={{ ...inputStyle, ...(props.style || {}) }}
      onFocus={(e) => (e.target.style.borderColor = C.copper)}
      onBlur={(e) => (e.target.style.borderColor = C.border)} />
  );
}

function Select({ value, onChange, options, placeholder }) {
  return (
    <div className="relative">
      <select value={value} onChange={onChange}
        className="w-full rounded-lg px-3 py-2.5 text-sm outline-none appearance-none pr-9"
        style={inputStyle}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={16} className="absolute right-3 top-3 pointer-events-none" style={{ color: C.textMute }} />
    </div>
  );
}

function PillButton({ children, active, onClick, style }) {
  return (
    <button type="button" onClick={onClick}
      className="px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors"
      style={{
        fontFamily: BODY_FONT,
        backgroundColor: active ? C.copperTint : "transparent",
        color: active ? C.copperLight : C.textDim,
        border: `1px solid ${active ? C.copperDark : C.border}`,
        ...style,
      }}>
      {children}
    </button>
  );
}

function MultiPillSelect({ options, selected, onToggle }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <PillButton key={opt} active={selected.includes(opt)} onClick={() => onToggle(opt)}>
          {selected.includes(opt) && <Check size={12} className="inline mr-1 -mt-0.5" />}
          {opt}
        </PillButton>
      ))}
    </div>
  );
}

function YesNo({ value, onChange }) {
  return (
    <div className="flex gap-2">
      {["Sí", "No"].map((opt) => (
        <PillButton key={opt} active={value === opt} onClick={() => onChange(opt)}>{opt}</PillButton>
      ))}
    </div>
  );
}

function MultiScrollSelect({ options, selected, onToggle }) {
  return (
    <div className="rounded-lg max-h-40 overflow-y-auto p-1" style={{ backgroundColor: C.bgRaised, border: `1px solid ${C.border}` }}>
      {options.map((opt) => {
        const on = selected.includes(opt);
        return (
          <div key={opt} onClick={() => onToggle(opt)}
            className="flex items-center justify-between px-2.5 py-1.5 rounded-md text-sm cursor-pointer"
            style={{ fontFamily: BODY_FONT, color: on ? C.copperLight : C.textDim, backgroundColor: on ? C.copperTint : "transparent" }}>
            <span>{opt}</span>{on && <Check size={14} />}
          </div>
        );
      })}
    </div>
  );
}

const MAX_FILE_MB = 15;
const fmtBytes = (n) => n < 1024 * 1024 ? `${Math.round(n / 1024)} KB` : `${(n / (1024 * 1024)).toFixed(1)} MB`;

async function uploadToBucket(file, path) {
  const { error } = await supabase.storage.from("brief-files").upload(path, file, { upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from("brief-files").getPublicUrl(path);
  return data.publicUrl;
}

function FileDropzone({ files, onChange, accept, pathPrefix }) {
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const inputId = useMemo(() => "dz-" + uid(), []);

  const handleFiles = async (fileList) => {
    setError("");
    const picked = Array.from(fileList);
    const accepted = [];
    setUploading(true);
    for (const file of picked) {
      if (file.size > MAX_FILE_MB * 1024 * 1024) {
        setError(`"${file.name}" pesa más de ${MAX_FILE_MB} MB y no se pudo adjuntar. Comprime el archivo o comparte un link.`);
        continue;
      }
      const path = `${pathPrefix}/${uid()}-${file.name}`.replace(/\s+/g, "_");
      try {
        const url = await uploadToBucket(file, path);
        accepted.push({ id: uid(), name: file.name, type: file.type, size: file.size, url, path });
      } catch (e) {
        setError(`No se pudo subir "${file.name}": ${e.message || "error de conexión"}.`);
      }
    }
    setUploading(false);
    if (accepted.length) onChange([...files, ...accepted]);
  };

  const remove = (id) => onChange(files.filter((f) => f.id !== id));

  return (
    <div>
      <label htmlFor={inputId}
        className="flex items-center justify-center gap-2 rounded-lg py-4 text-sm cursor-pointer"
        style={{ border: `1px dashed ${C.gray25}`, color: C.textDim, backgroundColor: C.bgRaised }}>
        <Upload size={15} /> {uploading ? "Subiendo…" : `Subir archivo(s) — máx. ${MAX_FILE_MB} MB c/u`}
      </label>
      <input id={inputId} type="file" multiple accept={accept} className="hidden" disabled={uploading}
        onChange={(e) => { handleFiles(e.target.files); e.target.value = ""; }} />
      {error && <p className="text-xs mt-1.5" style={{ color: C.brick }}>{error}</p>}
      {files.length > 0 && (
        <div className="mt-2 space-y-1.5">
          {files.map((f) => (
            <div key={f.id} className="flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs"
              style={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}`, color: C.textDim }}>
              <span className="truncate">{f.name} · {fmtBytes(f.size)}</span>
              <button type="button" onClick={() => remove(f.id)}><X size={13} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* TICKET CARD — signature element                                     */
/* ------------------------------------------------------------------ */
function TicketCard({ brief, onClick }) {
  const st = STATUS_STYLE[brief.status];
  const route = brief.pais === "Otro" ? (brief.paisOtro || "—")
    : `${brief.pais === "México" ? "MX" : "US"} · ${brief.estados?.[0] || "—"}${brief.estados?.length > 1 ? ` +${brief.estados.length - 1}` : ""}`;

  return (
    <div onClick={onClick}
      className="relative flex cursor-pointer rounded-xl overflow-hidden transition-transform hover:-translate-y-0.5"
      style={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}` }}>
      <div className="relative flex flex-col justify-between items-center py-4 px-3 w-24 shrink-0"
        style={{ borderRight: `1px dashed ${C.gray25}` }}>
        <span className="tracking-widest"
          style={{ color: C.textMute, fontFamily: MONO_FONT, writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: 10 }}>
          {brief.folioLabel}
        </span>
        <Globe size={16} style={{ color: C.copper }} />
        <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full" style={{ backgroundColor: C.bg }} />
        <span className="absolute -bottom-2 -right-2 w-4 h-4 rounded-full" style={{ backgroundColor: C.bg }} />
      </div>

      <div className="flex-1 min-w-0 p-4 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: C.text, fontFamily: BODY_FONT }}>{brief.titulo}</p>
            <p className="text-xs mt-0.5 truncate" style={{ color: C.textMute, fontFamily: BODY_FONT }}>
              {(brief.marcas || []).join(", ")} · {brief.tipoEntregable || "—"}
            </p>
          </div>
          <Badge label={brief.status} fg={st.fg} bg={st.bg} />
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
          <span className="inline-flex items-center gap-1 text-xs" style={{ color: C.textDim, fontFamily: MONO_FONT }}>
            <Globe size={12} /> {route}
          </span>
          <span className="inline-flex items-center gap-1 text-xs" style={{ color: C.textDim, fontFamily: MONO_FONT }}>
            <Calendar size={12} /> {fmtDate(brief.fechaPrimeraPropuesta)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs" style={{ color: C.textDim, fontFamily: BODY_FONT }}>
            <UserIcon size={12} /> {brief.solicitanteNombre} · {brief.departamento}
          </span>
          {brief.archivos && Object.values(brief.archivos).some((a) => a?.length > 0) && (
            <span className="inline-flex items-center gap-1 text-xs" style={{ color: C.copperLight }}>
              <Paperclip size={12} /> {Object.values(brief.archivos).reduce((a, b) => a + (b?.length || 0), 0)}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center pr-4">
        <Badge label={brief.prioridad} fg={PRIORITY_STYLE[brief.prioridad].fg} bg={PRIORITY_STYLE[brief.prioridad].bg} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* LOGIN / REGISTRO                                                     */
/* ------------------------------------------------------------------ */
function LoginScreen() {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [dept, setDept] = useState(DEPARTMENTS[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setNotice(""); setLoading(true);
    try {
      if (mode === "login") {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) throw err;
      } else {
        if (!name.trim()) throw new Error("Escribe tu nombre completo.");
        const { data, error: err } = await supabase.auth.signUp({ email, password });
        if (err) throw err;
        if (data.user) {
          const { error: profErr } = await supabase.from("profiles").insert({
            id: data.user.id, name: name.trim(), dept, role: "user",
          });
          if (profErr) throw profErr;
        }
        if (!data.session) {
          setNotice("Cuenta creada. Revisa tu correo para confirmar el acceso y luego inicia sesión.");
          setMode("login");
        }
      }
    } catch (err) {
      setError(err.message || "Algo salió mal, intenta de nuevo.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ backgroundColor: C.bg }}>
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 mb-1">
          <img src={LOGO_SRC} alt="Casa Loy" className="h-11 w-auto" />
          <h1 style={{ fontFamily: DISPLAY_FONT, color: C.text, fontSize: 24, fontWeight: 600 }}>Casa Loy · Brief Manager</h1>
        </div>
        <p className="text-sm mb-6" style={{ color: C.textDim, fontFamily: BODY_FONT }}>
          {mode === "login" ? "Inicia sesión para continuar." : "Crea tu cuenta para solicitar diseños."}
        </p>

        <form onSubmit={submit}>
          {mode === "signup" && (
            <>
              <Field label="Nombre completo" required>
                <TextInput value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej. Ana Torres" />
              </Field>
              <Field label="Área / Departamento" required>
                <Select value={dept} onChange={(e) => setDept(e.target.value)} options={DEPARTMENTS} />
              </Field>
            </>
          )}
          <Field label="Correo" required>
            <div className="relative">
              <Mail size={15} className="absolute left-3 top-3" style={{ color: C.textMute }} />
              <TextInput type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="pl-9" placeholder="tu@correo.com" />
            </div>
          </Field>
          <Field label="Contraseña" required>
            <div className="relative">
              <Lock size={15} className="absolute left-3 top-3" style={{ color: C.textMute }} />
              <TextInput type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="pl-9" placeholder="Mínimo 6 caracteres" />
            </div>
          </Field>

          {error && (
            <div className="flex items-center gap-2 text-sm mb-4 px-3 py-2 rounded-lg" style={{ color: C.brick, backgroundColor: C.brickTint }}>
              <AlertTriangle size={14} /> {error}
            </div>
          )}
          {notice && (
            <div className="flex items-center gap-2 text-sm mb-4 px-3 py-2 rounded-lg" style={{ color: C.sage, backgroundColor: C.sageTint }}>
              <Check size={14} /> {notice}
            </div>
          )}

          <button type="submit" disabled={loading}
            className="w-full py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
            style={{ backgroundColor: C.copper, color: "#161311" }}>
            {loading && <Loader2 size={15} className="animate-spin" />}
            {mode === "login" ? "Entrar" : "Crear cuenta"}
          </button>
        </form>

        <button onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); setNotice(""); }}
          className="w-full text-center text-xs mt-4" style={{ color: C.textDim }}>
          {mode === "login" ? "¿No tienes cuenta? Créala aquí" : "¿Ya tienes cuenta? Inicia sesión"}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* NEW BRIEF — WIZARD (9 pasos, calcado del Brief Creativo real)       */
/* ------------------------------------------------------------------ */
const STEPS = [
  "Información general",
  "Objetivo del proyecto",
  "Contenido necesario",
  "Materiales adjuntos",
  "Línea creativa",
  "Especificaciones técnicas",
  "Destino y logística",
  "Fechas y aprobación",
  "Consideraciones",
];

const emptyForm = () => ({
  titulo: "", marcas: [], marcaOtra: "",
  objetivoDesc: "", objetivoPrincipal: OBJETIVOS[0], mensajePrincipal: "", cta: CTAS[0], ctaOtro: "", publicoObjetivo: "", dondeVera: [], dondeVeraOtro: "",
  textosObligatorios: "", infoCritica: "", restricciones: "", contactosRedes: "", qrLinks: "",
  logosEditables: "No", fotografias: "No", manualMarca: "No", bocetosReferencias: "No", pdfsProveedor: "No", videosAssets: "No", muestraLona: "",
  videosLink: "",
  archivos: { logos: [], fotografias: [], bocetos: [], pdfs: [] },
  lineaVisual: [], lineaPrevia: "No", referenciasInspiracion: "", queGustaReferencias: [], queGustaReferenciasOtro: "",
  tipoEntregable: TIPOS_ENTREGABLE[0], formatoOrientacion: FORMATOS_ORIENTACION[0], formatoOtro: "", medidas: "", medioUso: MEDIOS_USO[0], resolucion: RESOLUCIONES[0], resolucionOtro: "", archivosFinales: [],
  pais: "México", estados: [], paisOtro: "", tipoMaterialFisico: MATERIAL_FISICO[0], materialFisicoOtro: "", cantidad: "", prioridad: "Media",
  fechaPrimeraPropuesta: "", fechaRevision: "", fechaLiberacion: "", responsableAprobacion: "",
  competencia: "", notasAdicionales: "",
});

function BriefForm({ user, onClose, onSave }) {
  const briefId = useMemo(() => newId(), []);
  const [step, setStep] = useState(0);
  const [f, setF] = useState(emptyForm());
  const [error, setError] = useState("");
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const toggle = (k, opt) => setF((p) => ({ ...p, [k]: p[k].includes(opt) ? p[k].filter((x) => x !== opt) : [...p[k], opt] }));
  const estadoOptions = f.pais === "México" ? MX_ESTADOS : f.pais === "Estados Unidos" ? US_STATES : [];
  const requiereMaterialFisico = f.medioUso === "Impresión" || f.medioUso === "Packaging";

  const validateStep = () => {
    if (step === 0 && (!f.titulo.trim() || f.marcas.length === 0)) return "Ponle nombre al proyecto y selecciona al menos una marca.";
    if (step === 6 && f.pais !== "Otro" && f.estados.length === 0) return "Selecciona al menos un estado / punto de distribución.";
    if (step === 7 && !f.fechaPrimeraPropuesta) return "Indica la fecha de entrega de la primera propuesta.";
    return "";
  };

  const next = () => {
    const err = validateStep();
    if (err) return setError(err);
    setError("");
    if (step < STEPS.length - 1) setStep(step + 1);
  };
  const back = () => { setError(""); setStep(Math.max(0, step - 1)); };

  const [submitting, setSubmitting] = useState(false);
  const submit = async () => {
    const err = validateStep();
    if (err) return setError(err);
    setSubmitting(true);
    try {
      await onSave({
        id: briefId,
        ...f,
        marcas: f.marcas.includes("Otra") ? [...f.marcas.filter((m) => m !== "Otra"), f.marcaOtra || "Otra"] : f.marcas,
        cta: f.cta === "Otro" ? (f.ctaOtro || "Otro") : f.cta,
        dondeVera: f.dondeVera.includes("Otro") ? [...f.dondeVera.filter((v) => v !== "Otro"), f.dondeVeraOtro || "Otro"] : f.dondeVera,
        queGustaReferencias: f.queGustaReferencias.includes("Otro") ? [...f.queGustaReferencias.filter((v) => v !== "Otro"), f.queGustaReferenciasOtro || "Otro"] : f.queGustaReferencias,
        formatoOrientacion: f.formatoOrientacion === "Otro" ? (f.formatoOtro || "Otro") : f.formatoOrientacion,
        resolucion: f.resolucion === "Otro" ? (f.resolucionOtro || "Otro") : f.resolucion,
        tipoMaterialFisico: f.tipoMaterialFisico === "Otro" ? (f.materialFisicoOtro || "Otro") : f.tipoMaterialFisico,
        solicitanteId: user.id, solicitanteNombre: user.name, departamento: user.dept,
        fechaSolicitud: todayISO(),
      });
    } catch (e) {
      setError(e.message || "No se pudo enviar la solicitud, intenta de nuevo.");
      setSubmitting(false);
    }
  };

  const totalAttachedMB = (Object.values(f.archivos).flat().reduce((s, a) => s + a.size, 0) / (1024 * 1024)).toFixed(1);

  return (
    <div className="fixed inset-0 z-40 flex justify-end" style={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
      <div className="w-full max-w-xl h-full overflow-y-auto flex flex-col" style={{ backgroundColor: C.bg, borderLeft: `1px solid ${C.border}` }}>
        <div className="sticky top-0 z-10 px-6 pt-5 pb-4" style={{ backgroundColor: C.bg, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center justify-between mb-3">
            <h2 style={{ fontFamily: DISPLAY_FONT, color: C.text, fontSize: 21, fontWeight: 600 }}>Nueva comisión de diseño</h2>
            <button onClick={onClose}><X size={20} style={{ color: C.textDim }} /></button>
          </div>
          <div className="flex items-center gap-1.5 mb-2">
            {STEPS.map((_, i) => (
              <div key={i} className="h-1 flex-1 rounded-full" style={{ backgroundColor: i <= step ? C.copper : C.borderSoft }} />
            ))}
          </div>
          <p className="text-xs" style={{ color: C.textMute, fontFamily: MONO_FONT }}>
            {String(step + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")} · {STEPS[step]}
          </p>
        </div>

        <div className="px-6 py-6 flex-1">
          {step === 0 && (
            <>
              <Field label="Nombre del proyecto" required>
                <TextInput value={f.titulo} onChange={(e) => set("titulo", e.target.value)} placeholder="Ej. Case card Tierra Zafiro Cristalino — lanzamiento" />
              </Field>
              <Field label="Marca(s) involucradas" required>
                <MultiPillSelect options={MARCAS} selected={f.marcas} onToggle={(o) => toggle("marcas", o)} />
              </Field>
              {f.marcas.includes("Otra") && (
                <Field label="Especifica la marca">
                  <TextInput value={f.marcaOtra} onChange={(e) => set("marcaOtra", e.target.value)} />
                </Field>
              )}
              <Field label="Responsable de la solicitud">
                <TextInput value={user.name} disabled />
              </Field>
              <Field label="Área / Departamento">
                <TextInput value={user.dept} disabled />
              </Field>
            </>
          )}

          {step === 1 && (
            <>
              <Field label="¿Qué se busca lograr con esta pieza?">
                <TextArea rows={3} value={f.objetivoDesc} onChange={(e) => set("objetivoDesc", e.target.value)} />
              </Field>
              <Field label="Objetivo principal">
                <Select value={f.objetivoPrincipal} onChange={(e) => set("objetivoPrincipal", e.target.value)} options={OBJETIVOS} />
              </Field>
              <Field label="Mensaje principal">
                <TextArea rows={2} value={f.mensajePrincipal} onChange={(e) => set("mensajePrincipal", e.target.value)} />
              </Field>
              <Field label="CTA (Call To Action)">
                <Select value={f.cta} onChange={(e) => set("cta", e.target.value)} options={CTAS} />
                {f.cta === "Otro" && (
                  <div className="mt-2"><TextInput value={f.ctaOtro} onChange={(e) => set("ctaOtro", e.target.value)} placeholder="Especifica el CTA" /></div>
                )}
              </Field>
              <Field label="Público objetivo">
                <TextInput value={f.publicoObjetivo} onChange={(e) => set("publicoObjetivo", e.target.value)} />
              </Field>
              <Field label="¿Dónde verá esto el usuario?">
                <MultiPillSelect options={CANALES} selected={f.dondeVera} onToggle={(o) => toggle("dondeVera", o)} />
                {f.dondeVera.includes("Otro") && (
                  <div className="mt-2"><TextInput value={f.dondeVeraOtro} onChange={(e) => set("dondeVeraOtro", e.target.value)} placeholder="Especifica dónde" /></div>
                )}
              </Field>
            </>
          )}

          {step === 2 && (
            <>
              <Field label="Textos obligatorios">
                <TextArea rows={3} value={f.textosObligatorios} onChange={(e) => set("textosObligatorios", e.target.value)} />
              </Field>
              <Field label="Información crítica que NO puede faltar">
                <TextArea rows={3} value={f.infoCritica} onChange={(e) => set("infoCritica", e.target.value)} />
              </Field>
              <Field label="Restricciones legales o comerciales">
                <TextArea rows={2} value={f.restricciones} onChange={(e) => set("restricciones", e.target.value)} />
              </Field>
              <Field label="Redes sociales / teléfonos / direcciones">
                <TextArea rows={2} value={f.contactosRedes} onChange={(e) => set("contactosRedes", e.target.value)} />
              </Field>
              <Field label="QR o links necesarios">
                <TextArea rows={2} value={f.qrLinks} onChange={(e) => set("qrLinks", e.target.value)} />
              </Field>
            </>
          )}

          {step === 3 && (
            <>
              <Field label="Logos editables">
                <YesNo value={f.logosEditables} onChange={(v) => set("logosEditables", v)} />
                {f.logosEditables === "Sí" && (
                  <div className="mt-2">
                    <FileDropzone files={f.archivos.logos} accept="image/*,.ai,.eps,.pdf" pathPrefix={`${briefId}/logos`}
                      onChange={(list) => set("archivos", { ...f.archivos, logos: list })} />
                  </div>
                )}
              </Field>

              <Field label="Fotografías">
                <YesNo value={f.fotografias} onChange={(v) => set("fotografias", v)} />
                {f.fotografias === "Sí" && (
                  <div className="mt-2">
                    <FileDropzone files={f.archivos.fotografias} accept="image/*" pathPrefix={`${briefId}/fotografias`}
                      onChange={(list) => set("archivos", { ...f.archivos, fotografias: list })} />
                  </div>
                )}
              </Field>

              <Field label="Manual de marca">
                <YesNo value={f.manualMarca} onChange={(v) => set("manualMarca", v)} />
              </Field>

              <Field label="Bocetos / referencias">
                <YesNo value={f.bocetosReferencias} onChange={(v) => set("bocetosReferencias", v)} />
                {f.bocetosReferencias === "Sí" && (
                  <div className="mt-2">
                    <FileDropzone files={f.archivos.bocetos} accept="image/*,.pdf" pathPrefix={`${briefId}/bocetos`}
                      onChange={(list) => set("archivos", { ...f.archivos, bocetos: list })} />
                  </div>
                )}
              </Field>

              <Field label="PDFs / materiales proveedor">
                <YesNo value={f.pdfsProveedor} onChange={(v) => set("pdfsProveedor", v)} />
                {f.pdfsProveedor === "Sí" && (
                  <div className="mt-2">
                    <FileDropzone files={f.archivos.pdfs} accept="application/pdf" pathPrefix={`${briefId}/pdfs`}
                      onChange={(list) => set("archivos", { ...f.archivos, pdfs: list })} />
                  </div>
                )}
              </Field>

              <Field label="Videos / assets adicionales" hint="Los videos se comparten como link (Drive/WeTransfer), no se suben directo aquí">
                <YesNo value={f.videosAssets} onChange={(v) => set("videosAssets", v)} />
                {f.videosAssets === "Sí" && (
                  <div className="mt-2">
                    <TextInput placeholder="Link al video o carpeta" value={f.videosLink} onChange={(e) => set("videosLink", e.target.value)} />
                  </div>
                )}
              </Field>

              <Field label="Muestra de lona" hint="Notas sobre muestra física si aplica">
                <TextInput value={f.muestraLona} onChange={(e) => set("muestraLona", e.target.value)} />
              </Field>

              <p className="text-xs flex items-center gap-1.5" style={{ color: C.textMute }}>
                <Paperclip size={12} /> Total adjuntado: {totalAttachedMB} MB
              </p>
            </>
          )}

          {step === 4 && (
            <>
              <Field label="Línea visual deseada">
                <MultiPillSelect options={LINEAS_VISUALES} selected={f.lineaVisual} onToggle={(o) => toggle("lineaVisual", o)} />
              </Field>
              <Field label="¿Existe línea previa que debamos respetar?">
                <YesNo value={f.lineaPrevia} onChange={(v) => set("lineaPrevia", v)} />
              </Field>
              <Field label="Referencias / inspiración" hint="Links a Pinterest, Drive, Behance, etc.">
                <TextArea rows={3} value={f.referenciasInspiracion} onChange={(e) => set("referenciasInspiracion", e.target.value)} />
              </Field>
              <Field label="¿Qué específicamente gusta de las referencias?">
                <MultiPillSelect options={ASPECTOS_REFERENCIA} selected={f.queGustaReferencias} onToggle={(o) => toggle("queGustaReferencias", o)} />
                {f.queGustaReferencias.includes("Otro") && (
                  <div className="mt-2"><TextInput value={f.queGustaReferenciasOtro} onChange={(e) => set("queGustaReferenciasOtro", e.target.value)} placeholder="Especifica qué te gusta" /></div>
                )}
              </Field>
            </>
          )}

          {step === 5 && (
            <>
              <Field label="Tipo de entregable">
                <Select value={f.tipoEntregable} onChange={(e) => set("tipoEntregable", e.target.value)} options={TIPOS_ENTREGABLE} />
              </Field>
              <Field label="Formato">
                <Select value={f.formatoOrientacion} onChange={(e) => set("formatoOrientacion", e.target.value)} options={FORMATOS_ORIENTACION} />
                {f.formatoOrientacion === "Otro" && (
                  <div className="mt-2"><TextInput value={f.formatoOtro} onChange={(e) => set("formatoOtro", e.target.value)} placeholder="Especifica el formato" /></div>
                )}
              </Field>
              <Field label="Medidas" hint="Ej. 10 x 15 cm, 1080x1350 px">
                <TextInput value={f.medidas} onChange={(e) => set("medidas", e.target.value)} />
              </Field>
              <Field label="Medio de uso">
                <Select value={f.medioUso} onChange={(e) => set("medioUso", e.target.value)} options={MEDIOS_USO} />
              </Field>
              <Field label="Resolución requerida">
                <Select value={f.resolucion} onChange={(e) => set("resolucion", e.target.value)} options={RESOLUCIONES} />
                {f.resolucion === "Otro" && (
                  <div className="mt-2"><TextInput value={f.resolucionOtro} onChange={(e) => set("resolucionOtro", e.target.value)} placeholder="Especifica la resolución" /></div>
                )}
              </Field>
              <Field label="Archivos finales requeridos">
                <MultiPillSelect options={ARCHIVOS_FINALES} selected={f.archivosFinales} onToggle={(o) => toggle("archivosFinales", o)} />
              </Field>
            </>
          )}

          {step === 6 && (
            <>
              <Field label="País destino" required>
                <div className="flex gap-2">
                  {["México", "Estados Unidos", "Otro"].map((opt) => (
                    <PillButton key={opt} active={f.pais === opt} onClick={() => { set("pais", opt); set("estados", []); }}>{opt}</PillButton>
                  ))}
                </div>
              </Field>
              {f.pais === "Otro" ? (
                <Field label="Especifica el país / mercado">
                  <TextInput value={f.paisOtro} onChange={(e) => set("paisOtro", e.target.value)} />
                </Field>
              ) : (
                <Field label={f.pais === "México" ? "Estados / puntos de distribución" : "Estados (EE. UU.)"} required hint="Selecciona uno o varios">
                  <MultiScrollSelect options={estadoOptions} selected={f.estados} onToggle={(o) => toggle("estados", o)} />
                </Field>
              )}
              {requiereMaterialFisico && (
                <Field label="Tipo de material físico">
                  <Select value={f.tipoMaterialFisico} onChange={(e) => set("tipoMaterialFisico", e.target.value)} options={MATERIAL_FISICO} />
                  {f.tipoMaterialFisico === "Otro" && (
                    <div className="mt-2"><TextInput value={f.materialFisicoOtro} onChange={(e) => set("materialFisicoOtro", e.target.value)} placeholder="Especifica el material" /></div>
                  )}
                </Field>
              )}
              <Field label="Cantidad / tiraje">
                <TextInput type="number" value={f.cantidad} onChange={(e) => set("cantidad", e.target.value)} placeholder="Ej. 500" />
              </Field>
              <Field label="Prioridad interna">
                <MultiPillSelect options={PRIORIDADES} selected={[f.prioridad]} onToggle={(o) => set("prioridad", o)} />
              </Field>
            </>
          )}

          {step === 7 && (
            <>
              <Field label="Fecha de entrega primera propuesta" required>
                <TextInput type="date" min={todayISO()} value={f.fechaPrimeraPropuesta} onChange={(e) => set("fechaPrimeraPropuesta", e.target.value)} />
              </Field>
              <Field label="Fecha de revisión">
                <TextInput type="date" value={f.fechaRevision} onChange={(e) => set("fechaRevision", e.target.value)} />
              </Field>
              <Field label="Fecha final de liberación">
                <TextInput type="date" value={f.fechaLiberacion} onChange={(e) => set("fechaLiberacion", e.target.value)} />
              </Field>
              <Field label="Responsable de aprobación">
                <TextInput value={f.responsableAprobacion} onChange={(e) => set("responsableAprobacion", e.target.value)} />
              </Field>
            </>
          )}

          {step === 8 && (
            <>
              <Field label="Competencia o benchmark relevante">
                <TextArea rows={3} value={f.competencia} onChange={(e) => set("competencia", e.target.value)} />
              </Field>
              <Field label="Notas adicionales">
                <TextArea rows={4} value={f.notasAdicionales} onChange={(e) => set("notasAdicionales", e.target.value)} />
              </Field>
            </>
          )}

          {error && (
            <div className="flex items-center gap-2 text-sm mt-2 mb-4 px-3 py-2 rounded-lg" style={{ color: C.brick, backgroundColor: C.brickTint }}>
              <AlertTriangle size={14} /> {error}
            </div>
          )}
        </div>

        <div className="sticky bottom-0 flex items-center justify-between px-6 py-4" style={{ backgroundColor: C.bg, borderTop: `1px solid ${C.border}` }}>
          <button onClick={back} disabled={step === 0}
            className="flex items-center gap-1 text-sm px-3 py-2 rounded-lg disabled:opacity-30"
            style={{ color: C.textDim }}>
            <ChevronLeft size={16} /> Atrás
          </button>
          {step < STEPS.length - 1 ? (
            <button onClick={next} className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold"
              style={{ backgroundColor: C.copper, color: "#161311" }}>
              Siguiente <ChevronRight size={16} />
            </button>
          ) : (
            <button onClick={submit} disabled={submitting} className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-60"
              style={{ backgroundColor: C.copper, color: "#161311" }}>
              {submitting && <Loader2 size={15} className="animate-spin" />}
              Enviar solicitud
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* BRIEF DETAIL MODAL                                                   */
/* ------------------------------------------------------------------ */
function DetailRow({ label, value, full }) {
  return (
    <div className={full ? "col-span-2" : ""}>
      <p className="text-xs uppercase tracking-wider mb-0.5" style={{ color: C.textMute }}>{label}</p>
      <p className="text-sm" style={{ color: C.text }}>{value || "—"}</p>
    </div>
  );
}

function AttachmentGroup({ label, files }) {
  if (!files || files.length === 0) return null;
  return (
    <div className="mb-3">
      <p className="text-xs mb-1.5" style={{ color: C.textMute }}>{label}</p>
      <div className="flex flex-wrap gap-2">
        {files.map((f) => (
          <a key={f.id} href={f.url} target="_blank" rel="noreferrer"
            className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs"
            style={{ backgroundColor: C.bgRaised, border: `1px solid ${C.border}`, color: C.copperLight }}>
            {f.type?.startsWith("image/") ? <img src={f.url} alt={f.name} className="w-8 h-8 object-cover rounded" /> : <FileText size={14} />}
            <span className="truncate" style={{ maxWidth: 140 }}>{f.name}</span>
            <Download size={12} />
          </a>
        ))}
      </div>
    </div>
  );
}

function BriefDetail({ brief, isAdmin, onClose, onUpdateStatus, onDelete }) {
  const archivos = brief.archivos || null;
  const hasArchivos = archivos && Object.values(archivos).some((a) => a?.length > 0);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center px-4" style={{ backgroundColor: "rgba(0,0,0,0.65)" }} onClick={onClose}>
      <div className="w-full max-w-xl rounded-2xl flex flex-col overflow-hidden" style={{ backgroundColor: C.bg, border: `1px solid ${C.border}`, maxHeight: "85vh" }} onClick={(e) => e.stopPropagation()}>
        <div className="shrink-0 flex items-center justify-between px-6 py-5" style={{ borderBottom: `1px solid ${C.border}` }}>
          <div>
            <p className="text-xs" style={{ color: C.textMute, fontFamily: MONO_FONT }}>{brief.folioLabel}</p>
            <h2 style={{ fontFamily: DISPLAY_FONT, color: C.text, fontSize: 20, fontWeight: 600 }}>{brief.titulo}</h2>
          </div>
          <button onClick={onClose}><X size={20} style={{ color: C.textDim }} /></button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto">
          <div className="px-6 py-5" style={{ borderBottom: `1px solid ${C.border}`, backgroundColor: C.bgCard }}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs uppercase tracking-wider" style={{ color: C.textMute, letterSpacing: "0.08em" }}>Estatus de la solicitud</p>
              <Badge label={brief.prioridad} fg={PRIORITY_STYLE[brief.prioridad].fg} bg={PRIORITY_STYLE[brief.prioridad].bg} />
            </div>
            {isAdmin ? (
              <div className="flex flex-wrap gap-2">
                {STATUS.map((s) => (
                  <PillButton key={s} active={brief.status === s} onClick={() => onUpdateStatus(brief.id, s)}>{s}</PillButton>
                ))}
              </div>
            ) : (
              <Badge label={brief.status} fg={STATUS_STYLE[brief.status].fg} bg={STATUS_STYLE[brief.status].bg} />
            )}
          </div>

          <div className="px-6 py-5 space-y-5" style={{ fontFamily: BODY_FONT }}>
          <Section title="Información general">
            <DetailRow label="Marca(s)" value={(brief.marcas || []).join(", ")} full />
            <DetailRow label="Solicitante" value={`${brief.solicitanteNombre} · ${brief.departamento}`} full />
            <DetailRow label="Fecha de solicitud" value={fmtDate(brief.fechaSolicitud)} />
          </Section>

          <Section title="Objetivo">
            <DetailRow label="Objetivo principal" value={brief.objetivoPrincipal} />
            <DetailRow label="CTA" value={brief.cta} />
            <DetailRow label="Público objetivo" value={brief.publicoObjetivo} full />
            <DetailRow label="Dónde se verá" value={(brief.dondeVera || []).join(", ")} full />
            {brief.objetivoDesc && <DetailRow label="Descripción del objetivo" value={brief.objetivoDesc} full />}
            {brief.mensajePrincipal && <DetailRow label="Mensaje principal" value={brief.mensajePrincipal} full />}
          </Section>

          <Section title="Especificaciones técnicas">
            <DetailRow label="Tipo de entregable" value={brief.tipoEntregable} />
            <DetailRow label="Formato" value={brief.formatoOrientacion} />
            <DetailRow label="Medidas" value={brief.medidas} />
            <DetailRow label="Medio de uso" value={brief.medioUso} />
            <DetailRow label="Resolución" value={brief.resolucion} />
            <DetailRow label="Archivos finales" value={(brief.archivosFinales || []).join(", ")} full />
          </Section>

          <Section title="Destino y logística">
            <DetailRow label="País destino" value={brief.pais === "Otro" ? brief.paisOtro : brief.pais} />
            <DetailRow label="Cantidad" value={brief.cantidad} />
            <DetailRow label="Estados / distribución" value={(brief.estados || []).join(", ")} full />
            {brief.tipoMaterialFisico && <DetailRow label="Material físico" value={brief.tipoMaterialFisico} />}
          </Section>

          <Section title="Fechas">
            <DetailRow label="Primera propuesta" value={fmtDate(brief.fechaPrimeraPropuesta)} />
            <DetailRow label="Revisión" value={fmtDate(brief.fechaRevision)} />
            <DetailRow label="Liberación final" value={fmtDate(brief.fechaLiberacion)} />
            <DetailRow label="Aprueba" value={brief.responsableAprobacion} />
          </Section>

          <Section title="Materiales adjuntos">
            <div className="col-span-2 flex flex-wrap gap-2 mb-3">
              {[
                ["Logos editables", brief.logosEditables],
                ["Fotografías", brief.fotografias],
                ["Manual de marca", brief.manualMarca],
                ["Bocetos / referencias", brief.bocetosReferencias],
                ["PDFs proveedor", brief.pdfsProveedor],
                ["Videos / assets", brief.videosAssets],
              ].map(([label, val]) => (
                <Badge key={label} label={`${label}: ${val || "No"}`} fg={val === "Sí" ? C.sage : C.textMute} bg={val === "Sí" ? C.sageTint : "rgba(255,255,255,0.05)"} />
              ))}
            </div>
            <div className="col-span-2">
              {archivos && (
                <>
                  <AttachmentGroup label="Logos" files={archivos.logos} />
                  <AttachmentGroup label="Fotografías" files={archivos.fotografias} />
                  <AttachmentGroup label="Bocetos / referencias" files={archivos.bocetos} />
                  <AttachmentGroup label="PDFs" files={archivos.pdfs} />
                </>
              )}
              {brief.videosLink && (
                <p className="text-xs mt-1" style={{ color: C.copperLight }}>
                  <Paperclip size={11} className="inline mr-1 -mt-0.5" />
                  Video / assets: <a href={brief.videosLink} target="_blank" rel="noreferrer" className="underline">{brief.videosLink}</a>
                </p>
              )}
              {brief.muestraLona && <p className="text-xs mt-1" style={{ color: C.textDim }}>Muestra de lona: {brief.muestraLona}</p>}
            </div>
          </Section>

          {(brief.textosObligatorios || brief.infoCritica || brief.restricciones || brief.contactosRedes || brief.qrLinks) && (
            <Section title="Contenido necesario">
              {brief.textosObligatorios && <DetailRow label="Textos obligatorios" value={brief.textosObligatorios} full />}
              {brief.infoCritica && <DetailRow label="Información crítica" value={brief.infoCritica} full />}
              {brief.restricciones && <DetailRow label="Restricciones" value={brief.restricciones} full />}
              {brief.contactosRedes && <DetailRow label="Redes / teléfonos / direcciones" value={brief.contactosRedes} full />}
              {brief.qrLinks && <DetailRow label="QR / links" value={brief.qrLinks} full />}
            </Section>
          )}

          {(brief.lineaVisual?.length > 0 || brief.lineaPrevia === "Sí" || brief.referenciasInspiracion || brief.queGustaReferencias?.length > 0) && (
            <Section title="Línea creativa">
              {brief.lineaVisual?.length > 0 && <DetailRow label="Línea visual" value={brief.lineaVisual.join(", ")} full />}
              <DetailRow label="¿Respeta línea previa?" value={brief.lineaPrevia} />
              {brief.queGustaReferencias?.length > 0 && <DetailRow label="Qué gusta de las referencias" value={brief.queGustaReferencias.join(", ")} full />}
              {brief.referenciasInspiracion && <DetailRow label="Referencias / inspiración" value={brief.referenciasInspiracion} full />}
            </Section>
          )}

          {(brief.competencia || brief.notasAdicionales) && (
            <Section title="Consideraciones estratégicas">
              {brief.competencia && <DetailRow label="Competencia / benchmark" value={brief.competencia} full />}
              {brief.notasAdicionales && <DetailRow label="Notas adicionales" value={brief.notasAdicionales} full />}
            </Section>
          )}

          {isAdmin && (
            <div className="pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
              <button onClick={() => onDelete(brief.id)} className="flex items-center gap-1.5 text-xs" style={{ color: C.brick }}>
                <Trash2 size={13} /> Eliminar solicitud
              </button>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wider mb-2 font-semibold" style={{ color: C.copperLight, letterSpacing: "0.08em" }}>{title}</p>
      <div className="grid grid-cols-2 gap-3">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ANALYTICS                                                            */
/* ------------------------------------------------------------------ */
const PIE_COLORS = [C.copper, C.copperLight, C.amber, C.sage, C.brick, C.gray50];

function countBy(list, keyOrFn) {
  const map = {};
  list.forEach((item) => {
    const k = typeof keyOrFn === "function" ? keyOrFn(item) : item[keyOrFn];
    if (!k) return;
    if (Array.isArray(k)) { k.forEach((v) => { map[v] = (map[v] || 0) + 1; }); return; }
    map[k] = (map[k] || 0) + 1;
  });
  return Object.entries(map).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
}

function ChartCard({ title, children }) {
  return (
    <div className="rounded-xl p-4" style={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}` }}>
      <p className="text-sm font-medium mb-3" style={{ color: C.text, fontFamily: BODY_FONT }}>{title}</p>
      {children}
    </div>
  );
}

function AnalyticsView({ briefs }) {
  const byEntregable = useMemo(() => countBy(briefs, "tipoEntregable"), [briefs]);
  const byDept = useMemo(() => countBy(briefs, "departamento"), [briefs]);
  const byPais = useMemo(() => countBy(briefs, (b) => (b.pais === "Otro" ? b.paisOtro : b.pais)), [briefs]);
  const byMarca = useMemo(() => countBy(briefs, "marcas"), [briefs]);
  const byMonth = useMemo(() => {
    const map = {};
    briefs.forEach((b) => {
      const d = new Date(b.createdAt);
      const key = d.toLocaleDateString("es-MX", { month: "short", year: "2-digit" });
      map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map).map(([mes, total]) => ({ mes, total }));
  }, [briefs]);

  return (
    <div className="grid md:grid-cols-2 gap-5">
      <ChartCard title="Solicitudes por tipo de entregable">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={byEntregable} layout="vertical" margin={{ left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.borderSoft} horizontal={false} />
            <XAxis type="number" tick={{ fill: C.textMute, fontSize: 11 }} axisLine={{ stroke: C.border }} />
            <YAxis dataKey="name" type="category" width={100} tick={{ fill: C.textDim, fontSize: 11 }} axisLine={{ stroke: C.border }} />
            <Tooltip contentStyle={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12 }} />
            <Bar dataKey="value" fill={C.copper} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Solicitudes por destino">
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie data={byPais} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} label={{ fill: C.textDim, fontSize: 11 }}>
              {byPais.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Solicitudes por área">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={byDept}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.borderSoft} vertical={false} />
            <XAxis dataKey="name" tick={{ fill: C.textMute, fontSize: 11 }} axisLine={{ stroke: C.border }} />
            <YAxis tick={{ fill: C.textMute, fontSize: 11 }} axisLine={{ stroke: C.border }} />
            <Tooltip contentStyle={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12 }} />
            <Bar dataKey="value" fill={C.copperLight} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Solicitudes por marca">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={byMarca}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.borderSoft} vertical={false} />
            <XAxis dataKey="name" tick={{ fill: C.textMute, fontSize: 10 }} axisLine={{ stroke: C.border }} interval={0} angle={-20} textAnchor="end" height={60} />
            <YAxis tick={{ fill: C.textMute, fontSize: 11 }} axisLine={{ stroke: C.border }} />
            <Tooltip contentStyle={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12 }} />
            <Bar dataKey="value" fill={C.amber} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Solicitudes por mes">
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={byMonth}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.borderSoft} vertical={false} />
            <XAxis dataKey="mes" tick={{ fill: C.textMute, fontSize: 11 }} axisLine={{ stroke: C.border }} />
            <YAxis tick={{ fill: C.textMute, fontSize: 11 }} axisLine={{ stroke: C.border }} />
            <Tooltip contentStyle={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12 }} />
            <Line type="monotone" dataKey="total" stroke={C.copper} strokeWidth={2} dot={{ fill: C.copper, r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* USERS VIEW                                                           */
/* ------------------------------------------------------------------ */
function UsersView({ users, onUpdate }) {
  return (
    <div className="max-w-2xl">
      <div className="rounded-xl p-4 mb-6 text-sm" style={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}`, color: C.textDim }}>
        Las cuentas se crean solas cuando alguien se registra en la pantalla de inicio.
        Aquí puedes asignar su área, hacerlas administradoras o desactivarlas.
      </div>

      <div className="space-y-5">
        {DEPARTMENTS.map((d) => (
          <div key={d}>
            <p className="text-xs uppercase tracking-wider mb-2" style={{ color: C.textMute, letterSpacing: "0.08em" }}>{d}</p>
            <div className="space-y-2">
              {users.filter((u) => u.dept === d).map((u) => (
                <div key={u.id} className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg" style={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}`, opacity: u.active === false ? 0.5 : 1 }}>
                  <span className="flex items-center gap-2 text-sm" style={{ color: C.text, fontFamily: BODY_FONT }}>
                    {u.role === "admin" && <ShieldCheck size={14} style={{ color: C.copper }} />}
                    {u.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-36"><Select value={u.dept} onChange={(e) => onUpdate(u.id, { dept: e.target.value })} options={DEPARTMENTS} /></div>
                    <PillButton active={u.role === "admin"} onClick={() => onUpdate(u.id, { role: u.role === "admin" ? "user" : "admin" })}>Admin</PillButton>
                    <PillButton active={u.active !== false} onClick={() => onUpdate(u.id, { active: u.active === false })}>{u.active === false ? "Inactivo" : "Activo"}</PillButton>
                  </div>
                </div>
              ))}
              {users.filter((u) => u.dept === d).length === 0 && <p className="text-xs" style={{ color: C.textMute }}>Sin usuarios</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Helpers de mapeo fila-de-supabase <-> objeto de brief usado por la UI */
/* ------------------------------------------------------------------ */
function rowToBrief(row) {
  return {
    ...row.data,
    id: row.id,
    createdAt: row.created_at,
    folioLabel: row.folio_label,
    status: row.status,
    prioridad: row.prioridad,
    titulo: row.titulo,
    departamento: row.departamento,
    solicitanteId: row.solicitante_id,
    solicitanteNombre: row.solicitante_nombre,
  };
}

/* ------------------------------------------------------------------ */
/* MAIN APP                                                             */
/* ------------------------------------------------------------------ */
export default function CreativeBriefManager() {
  const [authLoading, setAuthLoading] = useState(true);
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [profiles, setProfiles] = useState([]);
  const [briefs, setBriefs] = useState([]);
  const [view, setView] = useState("dashboard");
  const [showForm, setShowForm] = useState(false);
  const [activeBrief, setActiveBrief] = useState(null);
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPais, setFilterPais] = useState("");

  // sesión de Supabase Auth
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      if (!s) { setProfile(null); setBriefs([]); setProfiles([]); }
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  // perfil de la persona autenticada
  useEffect(() => {
    if (!session) return;
    (async () => {
      const { data, error } = await supabase.from("profiles").select("*").eq("id", session.user.id).single();
      if (!error) setProfile(data);
    })();
  }, [session]);

  // listado de perfiles (para el panel de usuarios y para filtros)
  useEffect(() => {
    if (!profile) return;
    (async () => {
      const { data } = await supabase.from("profiles").select("*").order("name");
      setProfiles(data || []);
    })();
  }, [profile?.id]);

  // solicitudes + suscripción en tiempo real
  useEffect(() => {
    if (!profile) return;
    let channel;
    (async () => {
      const { data, error } = await supabase.from("briefs").select("*").order("created_at", { ascending: false });
      if (!error) setBriefs((data || []).map(rowToBrief));

      channel = supabase
        .channel("briefs-changes")
        .on("postgres_changes", { event: "*", schema: "public", table: "briefs" }, (payload) => {
          setBriefs((prev) => {
            if (payload.eventType === "DELETE") return prev.filter((b) => b.id !== payload.old.id);
            const next = rowToBrief(payload.new);
            const exists = prev.some((b) => b.id === next.id);
            const updated = exists ? prev.map((b) => (b.id === next.id ? next : b)) : [next, ...prev];
            return updated.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          });
        })
        .subscribe();
    })();
    return () => { if (channel) supabase.removeChannel(channel); };
  }, [profile?.id]);

  const logout = () => supabase.auth.signOut();

  const isAdmin = profile?.role === "admin";

  const addBrief = async (payload) => {
    const { id, archivos, ...rest } = payload;
    const createdAt = new Date().toISOString();
    const seq = briefs.length + 1;
    const folioLabel = folio(createdAt, seq);
    const pais = rest.pais === "Otro" ? rest.paisOtro : rest.pais;

    const { error } = await supabase.from("briefs").insert({
      id, folio_label: folioLabel, created_at: createdAt, status: "Nuevo",
      prioridad: rest.prioridad, titulo: rest.titulo, departamento: rest.departamento,
      solicitante_id: rest.solicitanteId, solicitante_nombre: rest.solicitanteNombre, pais,
      data: { ...rest, archivos },
    });
    if (error) throw error;

    setBriefs((prev) => [{ id, createdAt, status: "Nuevo", folioLabel, archivos, ...rest }, ...prev]);
    setShowForm(false);
  };

  const updateStatus = async (id, status) => {
    setBriefs((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    setActiveBrief((prev) => (prev && prev.id === id ? { ...prev, status } : prev));
    const { error } = await supabase.from("briefs").update({ status }).eq("id", id);
    if (error) console.error("No se pudo actualizar el estatus", error);
  };

  const deleteBrief = async (id) => {
    setBriefs((prev) => prev.filter((b) => b.id !== id));
    setActiveBrief(null);
    const brief = briefs.find((b) => b.id === id);
    const { error } = await supabase.from("briefs").delete().eq("id", id);
    if (error) console.error("No se pudo eliminar la solicitud", error);
    if (brief?.archivos) {
      const paths = Object.values(brief.archivos).flat().map((f) => f.path).filter(Boolean);
      if (paths.length) await supabase.storage.from("brief-files").remove(paths);
    }
  };

  const updateProfile = async (id, patch) => {
    setProfiles((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    const { error } = await supabase.from("profiles").update(patch).eq("id", id);
    if (error) console.error("No se pudo actualizar el usuario", error);
  };

  const visibleBriefs = useMemo(() => {
    let list = isAdmin ? briefs : briefs.filter((b) => b.solicitanteId === profile?.id);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((b) => b.titulo.toLowerCase().includes(q) || (b.marcas || []).join(" ").toLowerCase().includes(q) || b.folioLabel.toLowerCase().includes(q));
    }
    if (filterDept) list = list.filter((b) => b.departamento === filterDept);
    if (filterStatus) list = list.filter((b) => b.status === filterStatus);
    if (filterPais) list = list.filter((b) => (b.pais === "Otro" ? b.paisOtro : b.pais) === filterPais);
    return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [briefs, isAdmin, profile?.id, search, filterDept, filterStatus, filterPais]);

  const stats = useMemo(() => {
    const base = isAdmin ? briefs : briefs.filter((b) => b.solicitanteId === profile?.id);
    const thisMonth = new Date().getMonth();
    return {
      total: base.length,
      nuevo: base.filter((b) => b.status === "Nuevo").length,
      proceso: base.filter((b) => b.status === "En proceso" || b.status === "En revisión").length,
      completadoMes: base.filter((b) => b.status === "Completado" && new Date(b.createdAt).getMonth() === thisMonth).length,
    };
  }, [briefs, isAdmin, profile?.id]);

  if (authLoading) return <div style={{ backgroundColor: C.bg, minHeight: "100vh" }} />;

  if (!session) {
    return <><style>{FONTS}</style><LoginScreen /></>;
  }

  if (!profile) {
    return (
      <>
        <style>{FONTS}</style>
        <div className="min-h-screen flex items-center justify-center px-6" style={{ backgroundColor: C.bg }}>
          <div className="text-center">
            <Loader2 size={22} className="animate-spin mx-auto mb-3" style={{ color: C.copper }} />
            <p className="text-sm" style={{ color: C.textDim, fontFamily: BODY_FONT }}>Cargando tu perfil…</p>
            <button onClick={logout} className="text-xs mt-4" style={{ color: C.textMute }}>Cancelar e iniciar sesión de nuevo</button>
          </div>
        </div>
      </>
    );
  }

  if (profile.active === false) {
    return (
      <>
        <style>{FONTS}</style>
        <div className="min-h-screen flex items-center justify-center px-6 text-center" style={{ backgroundColor: C.bg }}>
          <div>
            <p className="text-sm mb-4" style={{ color: C.textDim, fontFamily: BODY_FONT }}>Tu cuenta está desactivada. Contacta a Marketing para reactivarla.</p>
            <button onClick={logout} className="text-sm" style={{ color: C.copperLight }}>Cerrar sesión</button>
          </div>
        </div>
      </>
    );
  }

  const currentUser = profile;

  const NAV = [
    { key: "dashboard", label: "Solicitudes", icon: LayoutDashboard },
    ...(isAdmin ? [{ key: "analytics", label: "Analítica", icon: BarChart3 }] : []),
    ...(isAdmin ? [{ key: "users", label: "Usuarios", icon: Users }] : []),
  ];

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: C.bg, fontFamily: BODY_FONT }}>
      <style>{FONTS}</style>

      <aside className="w-60 shrink-0 flex flex-col justify-between py-6 px-4" style={{ borderRight: `1px solid ${C.border}` }}>
        <div>
          <div className="flex items-center gap-2.5 px-2 mb-8">
            <img src={LOGO_SRC} alt="Casa Loy" className="h-9 w-auto" />
            <span style={{ fontFamily: DISPLAY_FONT, color: C.text, fontSize: 15, fontWeight: 600, lineHeight: 1.15 }}>Brief<br />Manager</span>
          </div>
          <nav className="space-y-1">
            {NAV.map(({ key, label, icon: Icon }) => (
              <button key={key} onClick={() => setView(key)}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm"
                style={{ backgroundColor: view === key ? C.copperTint : "transparent", color: view === key ? C.copperLight : C.textDim }}>
                <Icon size={16} /> {label}
              </button>
            ))}
          </nav>
        </div>

        <div>
          <button onClick={() => setShowForm(true)}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold mb-4"
            style={{ backgroundColor: C.copper, color: "#161311" }}>
            <PlusCircle size={16} /> Nuevo brief
          </button>
          <div className="flex items-center justify-between px-2 py-2 rounded-lg" style={{ backgroundColor: C.bgCard }}>
            <span className="flex items-center gap-2 text-xs truncate" style={{ color: C.textDim }}>
              {currentUser.role === "admin" && <ShieldCheck size={13} style={{ color: C.copper }} />}
              {currentUser.name}
            </span>
            <button onClick={logout}><LogOut size={14} style={{ color: C.textMute }} /></button>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0 px-8 py-7 overflow-y-auto">
        <header className="mb-6">
          <h1 style={{ fontFamily: DISPLAY_FONT, color: C.text, fontSize: 26, fontWeight: 600 }}>
            {view === "dashboard" && (isAdmin ? "Panel de solicitudes" : "Mis solicitudes")}
            {view === "analytics" && "Analítica"}
            {view === "users" && "Gestión de usuarios"}
          </h1>
          <p className="text-sm mt-1" style={{ color: C.textDim }}>
            {view === "dashboard" && "Briefs creativos recibidos de todas las áreas."}
            {view === "analytics" && "Comportamiento de las solicitudes a lo largo del tiempo."}
            {view === "users" && "Administra quién puede solicitar diseños y quién administra el panel."}
          </p>
        </header>

        {view === "dashboard" && (
          <>
            <div className="flex flex-wrap gap-3 mb-6">
              <StatCard label="Total" value={stats.total} />
              <StatCard label="Nuevas" value={stats.nuevo} accent={C.copperLight} />
              <StatCard label="En proceso" value={stats.proceso} accent={C.amber} />
              <StatCard label="Completadas este mes" value={stats.completadoMes} accent={C.sage} />
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-3" style={{ color: C.textMute }} />
                <TextInput placeholder="Buscar por título, marca o folio…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8 w-64" />
              </div>
              {isAdmin && <div className="w-44"><Select value={filterDept} onChange={(e) => setFilterDept(e.target.value)} options={DEPARTMENTS} placeholder="Todas las áreas" /></div>}
              <div className="w-48"><Select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} options={STATUS} placeholder="Todos los estatus" /></div>
              <div className="w-44"><Select value={filterPais} onChange={(e) => setFilterPais(e.target.value)} options={["México", "Estados Unidos"]} placeholder="Todos los destinos" /></div>
            </div>

            <div className="space-y-3">
              {visibleBriefs.map((b) => <TicketCard key={b.id} brief={b} onClick={() => setActiveBrief(b)} />)}
              {visibleBriefs.length === 0 && (
                <div className="text-center py-16 rounded-xl" style={{ border: `1px dashed ${C.border}` }}>
                  <FileText size={28} className="mx-auto mb-3" style={{ color: C.textMute }} />
                  <p className="text-sm" style={{ color: C.textDim }}>Todavía no hay solicitudes que mostrar.</p>
                  <button onClick={() => setShowForm(true)} className="text-sm mt-2" style={{ color: C.copperLight }}>Crear la primera →</button>
                </div>
              )}
            </div>
          </>
        )}

        {view === "analytics" && <AnalyticsView briefs={briefs} />}
        {view === "users" && <UsersView users={profiles} onUpdate={updateProfile} />}
      </main>

      {showForm && <BriefForm user={currentUser} onClose={() => setShowForm(false)} onSave={addBrief} />}
      {activeBrief && (
        <BriefDetail brief={activeBrief} isAdmin={isAdmin} onClose={() => setActiveBrief(null)} onUpdateStatus={updateStatus} onDelete={deleteBrief} />
      )}
    </div>
  );
}

function StatCard({ label, value, accent }) {
  return (
    <div className="flex-1 rounded-xl px-4 py-3.5" style={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}`, minWidth: 140 }}>
      <p className="text-xs uppercase tracking-wider mb-1" style={{ color: C.textMute, letterSpacing: "0.06em" }}>{label}</p>
      <p style={{ fontFamily: DISPLAY_FONT, fontSize: 26, fontWeight: 600, color: accent || "#F1EFEA" }}>{value}</p>
    </div>
  );
}
