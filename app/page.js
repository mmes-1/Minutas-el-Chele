"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  ShoppingCart,
  Package,
  History,
  Wallet,
  Lock,
  Unlock,
  Download,
  Upload,
  Plus,
  Minus,
  Trash2,
  DollarSign,
  CreditCard,
  ArrowRightLeft,
  Search,
  CheckCircle2,
  ClipboardCheck,
  Pencil,
  X,
  Layers,
  Check,
  Clock,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  ChevronDown,
  ChevronUp,
  Delete,
  Users,
  Calendar,
  Calculator,
  AlertTriangle,
} from "lucide-react";

const XLSX_CDN_URL =
  "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://akdeabykrsijxnmcrxmt.supabase.co";
const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFrZGVhYnlrcnNpanhubWNyeG10Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMzk3NTgsImV4cCI6MjExMTgxNTc1OH0.xHDRMjmRHuGqaMHN9kf3vN2yA4eCqangJ9TUI_AC9Zw";
const SHARED_STATE_ID = "main_pos";

const supabase =
  SUPABASE_URL && SUPABASE_ANON_KEY
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

function loadXlsxLibrary() {
  return new Promise((resolve, reject) => {
    if (typeof window !== "undefined" && window.XLSX) {
      resolve(window.XLSX);
      return;
    }
    const existingScript = document.querySelector(
      `script[src="${XLSX_CDN_URL}"]`
    );
    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(window.XLSX));
      existingScript.addEventListener("error", () =>
        reject(new Error("No se pudo cargar XLSX"))
      );
      return;
    }
    const script = document.createElement("script");
    script.src = XLSX_CDN_URL;
    script.async = true;
    script.onload = () => {
      if (window.XLSX) {
        resolve(window.XLSX);
      } else {
        reject(new Error("XLSX no disponible después de cargar el script"));
      }
    };
    script.onerror = () =>
      reject(new Error("Error cargando librería Excel desde CDN"));
    document.head.appendChild(script);
  });
}

const OWNER_PASSWORD = "Negocio2026";

const INITIAL_SUPPLIES = [
  {
    id: "sup-vasos-minutas",
    name: "Vasos plásticos de Minutas",
    type: "Minutas",
    stock: 94,
    unitsBought: 2,
    qtyPerUnit: 50,
    unitPrice: 2.25,
    totalPrice: 4.5,
  },
  {
    id: "sup-vasos-licuados",
    name: "Vasos plásticos de Licuados",
    type: "Licuados",
    stock: 46,
    unitsBought: 1,
    qtyPerUnit: 50,
    unitPrice: 2.75,
    totalPrice: 2.75,
  },
  {
    id: "sup-cucharas",
    name: "Cucharas / Pajillas",
    type: "General",
    stock: 130,
    unitsBought: 2,
    qtyPerUnit: 75,
    unitPrice: 1.5,
    totalPrice: 3.0,
  },
  {
    id: "sup-servilletas",
    name: "Servilletas",
    type: "General",
    stock: 200,
    unitsBought: 1,
    qtyPerUnit: 250,
    unitPrice: 1.75,
    totalPrice: 1.75,
  },
  {
    id: "sup-jarabes",
    name: "Jarabes y Toppings",
    type: "Minutas",
    stock: 25,
    unitsBought: 5,
    qtyPerUnit: 6,
    unitPrice: 3.2,
    totalPrice: 16.0,
  },
  {
    id: "sup-leche-cond",
    name: "Leche Condensada",
    type: "General",
    stock: 14,
    unitsBought: 6,
    qtyPerUnit: 3,
    unitPrice: 1.65,
    totalPrice: 9.9,
  },
];

const INITIAL_PRODUCTS = [
  {
    id: "prod-1",
    name: "Minuta Tradicional (Fresa / Piña / Tamarindo)",
    category: "Minutas",
    price: 1.5,
    stock: 94,
    recipe: [
      { supplyId: "sup-vasos-minutas", qty: 1 },
      { supplyId: "sup-cucharas", qty: 1 },
    ],
  },
  {
    id: "prod-2",
    name: "Minuta Especial con Leche Condensada y Galleta",
    category: "Minutas",
    price: 2.25,
    stock: 94,
    recipe: [
      { supplyId: "sup-vasos-minutas", qty: 1 },
      { supplyId: "sup-cucharas", qty: 1 },
      { supplyId: "sup-leche-cond", qty: 1 },
    ],
  },
  {
    id: "prod-3",
    name: "Minuta Loca con Tajín, Chamoy y Limón",
    category: "Minutas",
    price: 2.5,
    stock: 94,
    recipe: [
      { supplyId: "sup-vasos-minutas", qty: 1 },
      { supplyId: "sup-cucharas", qty: 1 },
    ],
  },
  {
    id: "prod-4",
    name: "Licuado de Fresa con Leche",
    category: "Licuados",
    price: 2.0,
    stock: 46,
    recipe: [
      { supplyId: "sup-vasos-licuados", qty: 1 },
      { supplyId: "sup-cucharas", qty: 1 },
    ],
  },
  {
    id: "prod-5",
    name: "Licuado de Banano y Avena",
    category: "Licuados",
    price: 2.0,
    stock: 46,
    recipe: [
      { supplyId: "sup-vasos-licuados", qty: 1 },
      { supplyId: "sup-cucharas", qty: 1 },
    ],
  },
  {
    id: "prod-6",
    name: "Extra Topping / Galleta / Leche",
    category: "Extras",
    price: 0.5,
    stock: 60,
    recipe: [],
  },
];

const INITIAL_FINANCIAL = {
  goalAmount: 1500,
  reinvestments: [],
  employees: [],
  otherDebts: [],
};

function normalizeText(str = "") {
  return String(str)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function parseSaleDateTime(rawStr = "") {
  const raw = String(rawStr || "").trim();
  if (!raw) return null;

  const iso = new Date(raw);
  if (
    !Number.isNaN(iso.getTime()) &&
    (raw.includes("-") || raw.includes("T"))
  ) {
    return iso;
  }

  const limpio = raw
    .replace(/\u202f|\u00a0/g, " ")
    .replace(/a\.\s*m\./i, "AM")
    .replace(/p\.\s*m\./i, "PM")
    .replace(/\s+/g, " ")
    .trim();

  const match = limpio.match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{2,4}),?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i
  );
  if (match) {
    const dia = parseInt(match[1], 10);
    const mes = parseInt(match[2], 10) - 1;
    const anioRaw = parseInt(match[3], 10);
    const anio = anioRaw < 100 ? 2000 + anioRaw : anioRaw;
    let horas = parseInt(match[4], 10);
    const minutos = parseInt(match[5], 10);
    const segundos = parseInt(match[6] || "0", 10);
    const periodo = (match[7] || "").toUpperCase();

    if (periodo === "PM" && horas < 12) horas += 12;
    if (periodo === "AM" && horas === 12) horas = 0;

    return new Date(anio, mes, dia, horas, minutos, segundos);
  }

  return !Number.isNaN(iso.getTime()) ? iso : null;
}

// Clave de corte diario (YYYY-MM-DD): desde las 9:00 a. m. del día D hasta las 8:59 a. m. del día D+1
function obtenerClaveCorte(fecha) {
  if (!(fecha instanceof Date) || Number.isNaN(fecha.getTime())) return "";
  const corte = new Date(fecha);
  if (corte.getHours() < 9) {
    corte.setDate(corte.getDate() - 1);
  }
  const y = corte.getFullYear();
  const m = String(corte.getMonth() + 1).padStart(2, "0");
  const d = String(corte.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatearRangoCorte(claveYYYYMMDD) {
  if (!claveYYYYMMDD) return "";
  const [y, m, d] = claveYYYYMMDD.split("-").map(Number);
  const inicio = new Date(y, m - 1, d, 9, 0);
  const fin = new Date(y, m - 1, d + 1, 8, 59);

  const fmtFecha = (dt) =>
    `${dt.getDate()}/${dt.getMonth() + 1}/${String(dt.getFullYear()).slice(
      -2
    )}`;

  return `Corte ${fmtFecha(inicio)} · 9:00 a. m. del ${inicio.getDate()}/${
    inicio.getMonth() + 1
  } a 8:59 a. m. del ${fin.getDate()}/${fin.getMonth() + 1}`;
}

function parseSaleMinutesSinceMidnight(dateStr = "") {
  const dt = parseSaleDateTime(dateStr);
  if (dt) {
    return dt.getHours() * 60 + dt.getMinutes();
  }
  const raw = String(dateStr || "").toLowerCase();
  const match = raw.match(
    /(\d{1,2}):(\d{2})(?::\d{2})?\s*(a\.?\s*m\.?|p\.?\s*m\.?)?/i
  );
  if (!match) return null;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = (match[3] || "").replace(/\s+/g, "");

  if (period.startsWith("p") && hours < 12) {
    hours += 12;
  } else if (period.startsWith("a") && hours === 12) {
    hours = 0;
  }

  return hours * 60 + minutes;
}

function parseCutoffMinutes(timeStr = "") {
  const clean = String(timeStr || "").trim();
  if (!clean) return null;
  const parts = clean.split(":");
  if (parts.length < 2) return null;
  const h = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

function findMatchingSupplyId(supplyList, prod, fallbackRole) {
  if (!Array.isArray(supplyList) || supplyList.length === 0) return null;

  if (fallbackRole === "vaso-minuta") {
    const byId = supplyList.find((s) => s.id === "sup-vasos-minutas");
    if (byId) return byId.id;
    const byName = supplyList.find((s) => {
      const n = normalizeText(s.name);
      return n.includes("vaso") && n.includes("minuta");
    });
    if (byName) return byName.id;
  }

  if (fallbackRole === "vaso-licuado") {
    const byId = supplyList.find((s) => s.id === "sup-vasos-licuados");
    if (byId) return byId.id;
    const byName = supplyList.find((s) => {
      const n = normalizeText(s.name);
      return n.includes("vaso") && n.includes("licuado");
    });
    if (byName) return byName.id;
  }

  if (fallbackRole === "bandeja") {
    const byName = supplyList.find((s) =>
      normalizeText(s.name).includes("bandeja")
    );
    if (byName) return byName.id;
  }

  const prodNorm = normalizeText(prod?.name || "");
  if (prodNorm) {
    const exactOrContains = supplyList.find((s) => {
      const supNorm = normalizeText(s.name);
      return (
        supNorm === prodNorm ||
        supNorm.includes(prodNorm) ||
        prodNorm.includes(supNorm)
      );
    });
    if (exactOrContains) return exactOrContains.id;
  }

  return null;
}

function computeSupplyPurchaseMetrics(sup) {
  const unitsBought = Math.max(0, parseFloat(sup.unitsBought) || 0);
  const qtyPerUnit = Math.max(1, parseFloat(sup.qtyPerUnit) || 1);
  const unitPrice = Math.max(0, parseFloat(sup.unitPrice) || 0);
  const totalPieces =
    unitsBought > 0
      ? unitsBought * qtyPerUnit
      : Math.max(0, parseFloat(sup.stock) || 0);
  const totalPrice =
    sup.totalPrice !== undefined &&
    sup.totalPrice !== null &&
    sup.totalPrice !== ""
      ? Math.max(0, parseFloat(sup.totalPrice) || 0)
      : unitsBought * unitPrice;
  const costPerPiece = totalPieces > 0 ? totalPrice / totalPieces : 0;

  return {
    unitsBought,
    qtyPerUnit,
    totalPieces,
    unitPrice,
    totalPrice,
    costPerPiece,
  };
}

function getClosureRealSold(closure) {
  const cajaVal = parseFloat(closure?.countedCash);
  const openVal = Math.max(0, parseFloat(closure?.openingCash) || 0);
  const nonCashVal = Math.max(0, parseFloat(closure?.nonCashSold) || 0);
  const soldVal = Math.max(0, parseFloat(closure?.totalSold) || 0);
  if (!Number.isNaN(cajaVal)) {
    const netCashCollected = Math.max(0, cajaVal - openVal);
    return Number((netCashCollected + nonCashVal).toFixed(2));
  }
  return Number(soldVal.toFixed(2));
}

function syncProductsWithSharedSupplies(productList, supplyList) {
  return productList.map((prod) => {
    const recipe = Array.isArray(prod.recipe) ? prod.recipe : [];
    if (recipe.length > 0) {
      let minPossible = Infinity;
      let matchedAny = false;
      recipe.forEach((r) => {
        const sup = supplyList.find((s) => s.id === r.supplyId);
        const needed = Math.max(1, parseInt(r.qty, 10) || 1);
        if (sup) {
          matchedAny = true;
          const possible = Math.floor((parseFloat(sup.stock) || 0) / needed);
          if (possible < minPossible) minPossible = possible;
        }
      });
      if (matchedAny && minPossible !== Infinity) {
        return { ...prod, stock: Math.max(0, minPossible) };
      }
    }

    const pName = normalizeText(prod.name || "");
    const pCat = normalizeText(prod.category || "");

    if (pName.includes("ceviminuta") || pName.includes("bandeja")) {
      const trayId = findMatchingSupplyId(supplyList, prod, "bandeja");
      const traySup = supplyList.find((s) => s.id === trayId);
      if (traySup) {
        return {
          ...prod,
          stock: Math.max(0, Math.floor(parseFloat(traySup.stock) || 0)),
        };
      }
    }

    if (pCat.includes("minuta") || pName.includes("minuta")) {
      const cupId = findMatchingSupplyId(supplyList, prod, "vaso-minuta");
      const cupSup = supplyList.find((s) => s.id === cupId);
      if (cupSup) {
        return {
          ...prod,
          stock: Math.max(0, Math.floor(parseFloat(cupSup.stock) || 0)),
        };
      }
    }

    if (pCat.includes("licuado") || pName.includes("licuado")) {
      const cupId = findMatchingSupplyId(supplyList, prod, "vaso-licuado");
      const cupSup = supplyList.find((s) => s.id === cupId);
      if (cupSup) {
        return {
          ...prod,
          stock: Math.max(0, Math.floor(parseFloat(cupSup.stock) || 0)),
        };
      }
    }

    const directMatch = findMatchingSupplyId(supplyList, prod, null);
    if (directMatch && (pCat.includes("bebida") || pCat.includes("extra"))) {
      const sup = supplyList.find((s) => s.id === directMatch);
      if (sup) {
        return {
          ...prod,
          stock: Math.max(0, Math.floor(parseFloat(sup.stock) || 0)),
        };
      }
    }

    return prod;
  });
}

function formatSaleTxId(sale, fallbackNum = 1) {
  if (sale.saleTxId) return sale.saleTxId;
  return `VTA-${String(fallbackNum).padStart(4, "0")}`;
}

function isTodayDateStr(dateStr = "") {
  const todayIso = new Date().toISOString().slice(0, 10);
  const now = new Date();
  const localeShort = now.toLocaleDateString("es-SV", { dateStyle: "short" });
  const raw = String(dateStr || "");
  return (
    raw.includes(todayIso) ||
    raw.startsWith(localeShort) ||
    raw.includes(localeShort)
  );
}

export default function App() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("ventas");
  const [isOwnerUnlocked, setIsOwnerUnlocked] = useState(false);

  // Estado de sincronización con Supabase
  const [cloudReady, setCloudReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState(
    supabase ? "Conectando..." : "Solo local"
  );
  const isApplyingRemoteRef = useRef(false);
  const lastRemoteSnapshotRef = useRef("");

  // Estados desplegables
  const [invSuppliesOpen, setInvSuppliesOpen] = useState(true);
  const [historialOpen, setHistorialOpen] = useState(true);
  const [selectedCorteKey, setSelectedCorteKey] = useState("");
  const [finClosuresOpen, setFinClosuresOpen] = useState(true);
  const [finSuppliesCostsOpen, setFinSuppliesCostsOpen] = useState(false);
  const [finPurchaseHistoryOpen, setFinPurchaseHistoryOpen] = useState(false);

  // Catálogo, Insumos, Ventas, Cierres de Caja y Finanzas
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [supplies, setSupplies] = useState(INITIAL_SUPPLIES);
  const [sales, setSales] = useState([]);
  const [supplyPurchases, setSupplyPurchases] = useState([]);
  const [inventoryLogs, setInventoryLogs] = useState([]);
  const [pendingInvUpdates, setPendingInvUpdates] = useState([]);
  const [cashClosures, setCashClosures] = useState([]);
  const [needsInventoryCheck, setNeedsInventoryCheck] = useState(false);
  const [lastClosureInfo, setLastClosureInfo] = useState(null);
  const [financial, setFinancial] = useState(INITIAL_FINANCIAL);

  // Cierre de Caja Modal (Crear)
  const [cashClosureModalOpen, setCashClosureModalOpen] = useState(false);
  const [closureDate, setClosureDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [closureStartTime, setClosureStartTime] = useState("");
  const [openingCashInput, setOpeningCashInput] = useState("0");
  const [countedCashInput, setCountedCashInput] = useState("");
  const [closureNoteInput, setClosureNoteInput] = useState("");

  // Cierre de Caja Modal (Editar cierre existente)
  const [editingClosure, setEditingClosure] = useState(null);
  const [editClosureDate, setEditClosureDate] = useState("");
  const [editClosureTotalSold, setEditClosureTotalSold] = useState("0");
  const [editClosureCashSold, setEditClosureCashSold] = useState("0");
  const [editClosureNonCashSold, setEditClosureNonCashSold] = useState("0");
  const [editClosureOpeningCash, setEditClosureOpeningCash] = useState("0");
  const [editClosureCountedCash, setEditClosureCountedCash] = useState("0");
  const [editClosureNote, setEditClosureNote] = useState("");

  // POS / Carrito
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [cart, setCart] = useState([]);
  const [selectedCartItemId, setSelectedCartItemId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("Efectivo");
  const [cashReceived, setCashReceived] = useState("");
  const [transactionCode, setTransactionCode] = useState("");
  const [keypadMode, setKeypadMode] = useState("cash");
  const [keypadBuffer, setKeypadBuffer] = useState("");

  // Seguridad / Contraseña del dueño
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [pendingOwnerAction, setPendingOwnerAction] = useState(null);

  // Modal Registrar Insumo / Compra
  const [supplyModalOpen, setSupplyModalOpen] = useState(false);
  const [supplyTargetId, setSupplyTargetId] = useState("NEW");
  const [newSupplyName, setNewSupplyName] = useState("");
  const [newSupplyType, setNewSupplyType] = useState("Minutas");
  const [newSupplyUnitsBought, setNewSupplyUnitsBought] = useState("1");
  const [newSupplyQtyPerUnit, setNewSupplyQtyPerUnit] = useState("50");
  const [newSupplyUnitPrice, setNewSupplyUnitPrice] = useState("2.50");
  const [newSupplyDate, setNewSupplyDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );

  // Estados para editar un registro del Historial de Compras de Insumos
  const [editingPurchase, setEditingPurchase] = useState(null);
  const [editPurUnitsBought, setEditPurUnitsBought] = useState("1");
  const [editPurQtyPerUnit, setEditPurQtyPerUnit] = useState("50");
  const [editPurUnitPrice, setEditPurUnitPrice] = useState("0");
  const [editPurDate, setEditPurDate] = useState("");

  // Modal Editar Insumo en Inventario
  const [editingSupply, setEditingSupply] = useState(null);
  const [editSupplyName, setEditSupplyName] = useState("");
  const [editSupplyType, setEditSupplyType] = useState("Minutas");
  const [editSupplyStock, setEditSupplyStock] = useState("0");

  // Modal Producto Nuevo o Edición en Inventario
  const [newProdName, setNewProdName] = useState("");
  const [newProdCategory, setNewProdCategory] = useState("Minutas");
  const [newProdPrice, setNewProdPrice] = useState("");
  const [newProdStock, setNewProdStock] = useState("20");
  const [newProdRecipe, setNewProdRecipe] = useState([]);
  const [newSelectedSupplyId, setNewSelectedSupplyId] = useState(
    INITIAL_SUPPLIES[0]?.id || ""
  );
  const [newSelectedSupplyQty, setNewSelectedSupplyQty] = useState("1");

  const [editingProduct, setEditingProduct] = useState(null);
  const [editProdName, setEditProdName] = useState("");
  const [editProdCategory, setEditProdCategory] = useState("Minutas");
  const [editProdPrice, setEditProdPrice] = useState("");
  const [editProdStock, setEditProdStock] = useState("0");
  const [editProdRecipe, setEditProdRecipe] = useState([]);
  const [editSelectedSupplyId, setEditSelectedSupplyId] = useState("");
  const [editSelectedSupplyQty, setEditSelectedSupplyQty] = useState("1");

  // Actualización rápida de inventario por vendedor
  const [updateInvModalOpen, setUpdateInvModalOpen] = useState(false);
  const [invVendorName, setInvVendorName] = useState("");
  const [invDraftInputs, setInvDraftInputs] = useState({});
  const [invUpdateNote, setInvUpdateNote] = useState("");
  const [reviewingInvUpdate, setReviewingInvUpdate] = useState(null);

  // Edición de venta en historial (dueño)
  const [editingSale, setEditingSale] = useState(null);
  const [editSaleItems, setEditSaleItems] = useState([]);
  const [editSaleMethod, setEditSaleMethod] = useState("Efectivo");
  const [editSaleCash, setEditSaleCash] = useState("");
  const [editSaleTxCode, setEditSaleTxCode] = useState("");

  // Observaciones de vendedor en historial de ventas + validación del dueño
  const [obsSaleTarget, setObsSaleTarget] = useState(null);
  const [obsTextInput, setObsTextInput] = useState("");
  const [reviewObsSaleTarget, setReviewObsSaleTarget] = useState(null);
  const [reviewObsTextInput, setReviewObsTextInput] = useState("");

  // Financiero: Formularios de Reinversión, Empleados y Otros Pagos/Deudas
  const [reinvConcept, setReinvConcept] = useState("");
  const [reinvDate, setReinvDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [reinvAmount, setReinvAmount] = useState("");
  const [editingReinvId, setEditingReinvId] = useState(null);
  const [editReinvConcept, setEditReinvConcept] = useState("");
  const [editReinvDate, setEditReinvDate] = useState("");
  const [editReinvAmount, setEditReinvAmount] = useState("");

  const [empName, setEmpName] = useState("");
  const [empSalary, setEmpSalary] = useState("");
  const [empNextDate, setEmpNextDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );

  const [debtType, setDebtType] = useState("Servicios");
  const [debtConcept, setDebtConcept] = useState("");
  const [debtDate, setDebtDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [debtAmount, setDebtAmount] = useState("");

  const [importFeedback, setImportFeedback] = useState("");
  const fileInputRef = useRef(null);

  // Notificación y confirmación en pantalla
  const [statusMessage, setStatusMessage] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState(null);

  const showNotice = (text, tone = "info") => {
    setStatusMessage({ text, tone });
    setTimeout(() => {
      setStatusMessage((prev) => (prev && prev.text === text ? null : prev));
    }, 4500);
  };

  const buildSnapshot = (overrides = {}) => ({
    products: overrides.products ?? products,
    supplies: overrides.supplies ?? supplies,
    sales: overrides.sales ?? sales,
    supplyPurchases: overrides.supplyPurchases ?? supplyPurchases,
    inventoryLogs: overrides.inventoryLogs ?? inventoryLogs,
    pendingInvUpdates: overrides.pendingInvUpdates ?? pendingInvUpdates,
    cashClosures: overrides.cashClosures ?? cashClosures,
    needsInventoryCheck: overrides.needsInventoryCheck ?? needsInventoryCheck,
    lastClosureInfo: overrides.lastClosureInfo ?? lastClosureInfo,
    financial: overrides.financial ?? financial,
  });

  const applySharedSnapshot = (payload) => {
    if (!payload || typeof payload !== "object") return;
    isApplyingRemoteRef.current = true;
    try {
      const nextSupplies = Array.isArray(payload.supplies)
        ? payload.supplies
        : INITIAL_SUPPLIES;
      const nextProducts = Array.isArray(payload.products)
        ? syncProductsWithSharedSupplies(payload.products, nextSupplies)
        : syncProductsWithSharedSupplies(INITIAL_PRODUCTS, nextSupplies);
      const nextSales = Array.isArray(payload.sales) ? payload.sales : [];
      const nextPurchases = Array.isArray(payload.supplyPurchases)
        ? payload.supplyPurchases
        : [];
      const nextLogs = Array.isArray(payload.inventoryLogs)
        ? payload.inventoryLogs
        : [];
      const nextPendingInv = Array.isArray(payload.pendingInvUpdates)
        ? payload.pendingInvUpdates
        : [];
      const nextCashClosures = Array.isArray(payload.cashClosures)
        ? payload.cashClosures
        : [];
      const nextNeedsInvCheck = Boolean(payload.needsInventoryCheck);
      const nextLastClosure = payload.lastClosureInfo || null;
      const nextFinancial =
        payload.financial && typeof payload.financial === "object"
          ? {
              ...INITIAL_FINANCIAL,
              ...payload.financial,
              reinvestments: Array.isArray(payload.financial.reinvestments)
                ? payload.financial.reinvestments
                : [],
              employees: Array.isArray(payload.financial.employees)
                ? payload.financial.employees
                : [],
              otherDebts: Array.isArray(payload.financial.otherDebts)
                ? payload.financial.otherDebts
                : [],
            }
          : INITIAL_FINANCIAL;

      const normalized = {
        products: nextProducts,
        supplies: nextSupplies,
        sales: nextSales,
        supplyPurchases: nextPurchases,
        inventoryLogs: nextLogs,
        pendingInvUpdates: nextPendingInv,
        cashClosures: nextCashClosures,
        needsInventoryCheck: nextNeedsInvCheck,
        lastClosureInfo: nextLastClosure,
        financial: nextFinancial,
      };

      lastRemoteSnapshotRef.current = JSON.stringify(normalized);

      setSupplies(nextSupplies);
      setProducts(nextProducts);
      setSales(nextSales);
      setSupplyPurchases(nextPurchases);
      setInventoryLogs(nextLogs);
      setPendingInvUpdates(nextPendingInv);
      setCashClosures(nextCashClosures);
      setNeedsInventoryCheck(nextNeedsInvCheck);
      setLastClosureInfo(nextLastClosure);
      setFinancial(nextFinancial);

      try {
        localStorage.setItem("chele_v8_products", JSON.stringify(nextProducts));
        localStorage.setItem("chele_v8_supplies", JSON.stringify(nextSupplies));
        localStorage.setItem("chele_v8_sales", JSON.stringify(nextSales));
        localStorage.setItem(
          "chele_v8_purchases",
          JSON.stringify(nextPurchases)
        );
        localStorage.setItem("chele_v8_inv_logs", JSON.stringify(nextLogs));
        localStorage.setItem(
          "chele_v8_pending_inv",
          JSON.stringify(nextPendingInv)
        );
        localStorage.setItem(
          "chele_v8_cash_closures",
          JSON.stringify(nextCashClosures)
        );
        localStorage.setItem(
          "chele_v8_needs_inv_check",
          JSON.stringify(nextNeedsInvCheck)
        );
        localStorage.setItem(
          "chele_v8_last_closure",
          JSON.stringify(nextLastClosure)
        );
        localStorage.setItem(
          "chele_v8_financial",
          JSON.stringify(nextFinancial)
        );
      } catch (e) {
        console.error("Error guardando caché local:", e);
      }
    } finally {
      setTimeout(() => {
        isApplyingRemoteRef.current = false;
      }, 150);
    }
  };

  useEffect(() => {
    setIsMounted(true);
    loadXlsxLibrary().catch(() => {});

    let localSnapshot = {
      products: INITIAL_PRODUCTS,
      supplies: INITIAL_SUPPLIES,
      sales: [],
      supplyPurchases: [],
      inventoryLogs: [],
      pendingInvUpdates: [],
      cashClosures: [],
      needsInventoryCheck: false,
      lastClosureInfo: null,
      financial: INITIAL_FINANCIAL,
    };

    try {
      const savedProducts = localStorage.getItem("chele_v8_products");
      const savedSupplies = localStorage.getItem("chele_v8_supplies");
      const savedSales = localStorage.getItem("chele_v8_sales");
      const savedPurchases = localStorage.getItem("chele_v8_purchases");
      const savedLogs = localStorage.getItem("chele_v8_inv_logs");
      const savedPendingInv = localStorage.getItem("chele_v8_pending_inv");
      const savedClosures = localStorage.getItem("chele_v8_cash_closures");
      const savedNeedsInv = localStorage.getItem("chele_v8_needs_inv_check");
      const savedLastClosure = localStorage.getItem("chele_v8_last_closure");
      const savedFinancial = localStorage.getItem("chele_v8_financial");

      const parsedSupplies = savedSupplies
        ? JSON.parse(savedSupplies)
        : INITIAL_SUPPLIES;
      const parsedProducts = savedProducts
        ? syncProductsWithSharedSupplies(
            JSON.parse(savedProducts),
            parsedSupplies
          )
        : syncProductsWithSharedSupplies(INITIAL_PRODUCTS, parsedSupplies);
      const parsedSales = savedSales ? JSON.parse(savedSales) : [];
      const parsedPurchases = savedPurchases ? JSON.parse(savedPurchases) : [];
      const parsedLogs = savedLogs ? JSON.parse(savedLogs) : [];
      const parsedPendingInv = savedPendingInv
        ? JSON.parse(savedPendingInv)
        : [];
      const parsedClosures = savedClosures ? JSON.parse(savedClosures) : [];
      const parsedNeedsInv = savedNeedsInv ? JSON.parse(savedNeedsInv) : false;
      const parsedLastClosure = savedLastClosure
        ? JSON.parse(savedLastClosure)
        : null;
      const parsedFinancial = savedFinancial
        ? { ...INITIAL_FINANCIAL, ...JSON.parse(savedFinancial) }
        : INITIAL_FINANCIAL;

      localSnapshot = {
        products: parsedProducts,
        supplies: parsedSupplies,
        sales: parsedSales,
        supplyPurchases: parsedPurchases,
        inventoryLogs: parsedLogs,
        pendingInvUpdates: parsedPendingInv,
        cashClosures: parsedClosures,
        needsInventoryCheck: Boolean(parsedNeedsInv),
        lastClosureInfo: parsedLastClosure,
        financial: parsedFinancial,
      };

      setSupplies(parsedSupplies);
      setProducts(parsedProducts);
      setSales(parsedSales);
      setSupplyPurchases(parsedPurchases);
      setInventoryLogs(parsedLogs);
      setPendingInvUpdates(parsedPendingInv);
      setCashClosures(parsedClosures);
      setNeedsInventoryCheck(Boolean(parsedNeedsInv));
      setLastClosureInfo(parsedLastClosure);
      setFinancial(parsedFinancial);
    } catch (e) {
      console.error("Error cargando datos locales:", e);
    }

    if (!supabase) {
      setCloudReady(true);
      setSyncStatus("Sin nube");
      return;
    }

    let isCancelled = false;

    const initCloudSync = async () => {
      try {
        const { data, error } = await supabase
          .from("pos_state")
          .select("data")
          .eq("id", SHARED_STATE_ID)
          .maybeSingle();

        if (isCancelled) return;

        if (error) {
          console.error("Error leyendo Supabase:", error);
          setSyncStatus("Respaldo local");
          setCloudReady(true);
          return;
        }

        if (data && data.data) {
          applySharedSnapshot(data.data);
          setSyncStatus("Sincronizado");
        } else {
          const { error: upsertErr } = await supabase.from("pos_state").upsert(
            {
              id: SHARED_STATE_ID,
              data: localSnapshot,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "id" }
          );
          if (upsertErr) {
            console.error("Error inicializando nube:", upsertErr);
            setSyncStatus("Respaldo local");
          } else {
            lastRemoteSnapshotRef.current = JSON.stringify(localSnapshot);
            setSyncStatus("Sincronizado");
          }
        }
      } catch (err) {
        console.error("Fallo de red en Supabase:", err);
        if (!isCancelled) setSyncStatus("Respaldo local");
      } finally {
        if (!isCancelled) setCloudReady(true);
      }
    };

    initCloudSync();

    const channel = supabase
      .channel("pos_state_realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "pos_state",
          filter: `id=eq.${SHARED_STATE_ID}`,
        },
        (payload) => {
          const remoteData = payload.new?.data;
          if (!remoteData) return;
          const serialized = JSON.stringify(remoteData);
          if (serialized !== lastRemoteSnapshotRef.current) {
            applySharedSnapshot(remoteData);
            setSyncStatus("Actualizado");
          }
        }
      )
      .subscribe();

    return () => {
      isCancelled = true;
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const snapshot = buildSnapshot();

    try {
      localStorage.setItem("chele_v8_products", JSON.stringify(products));
      localStorage.setItem("chele_v8_supplies", JSON.stringify(supplies));
      localStorage.setItem("chele_v8_sales", JSON.stringify(sales));
      localStorage.setItem(
        "chele_v8_purchases",
        JSON.stringify(supplyPurchases)
      );
      localStorage.setItem("chele_v8_inv_logs", JSON.stringify(inventoryLogs));
      localStorage.setItem(
        "chele_v8_pending_inv",
        JSON.stringify(pendingInvUpdates)
      );
      localStorage.setItem(
        "chele_v8_cash_closures",
        JSON.stringify(cashClosures)
      );
      localStorage.setItem(
        "chele_v8_needs_inv_check",
        JSON.stringify(needsInventoryCheck)
      );
      localStorage.setItem(
        "chele_v8_last_closure",
        JSON.stringify(lastClosureInfo)
      );
      localStorage.setItem("chele_v8_financial", JSON.stringify(financial));
    } catch (e) {
      console.error("Error guardando datos locales:", e);
    }

    if (!supabase || !cloudReady || isApplyingRemoteRef.current) return;

    const serialized = JSON.stringify(snapshot);
    if (serialized === lastRemoteSnapshotRef.current) return;

    setSyncStatus("Guardando...");
    const timer = setTimeout(async () => {
      try {
        const { error } = await supabase.from("pos_state").upsert(
          {
            id: SHARED_STATE_ID,
            data: snapshot,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "id" }
        );
        if (error) {
          console.error("Error guardando en Supabase:", error);
          setSyncStatus("Respaldo local");
        } else {
          lastRemoteSnapshotRef.current = serialized;
          setSyncStatus("Sincronizado");
        }
      } catch (err) {
        console.error("Error de conexión al guardar en nube:", err);
        setSyncStatus("Respaldo local");
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [
    isMounted,
    cloudReady,
    products,
    supplies,
    sales,
    supplyPurchases,
    inventoryLogs,
    pendingInvUpdates,
    cashClosures,
    needsInventoryCheck,
    lastClosureInfo,
    financial,
  ]);

  // --- AGRUPACIÓN DE VENTAS POR CORTE DIARIO (9:00 a. m. a 8:59 a. m. siguiente) ---
  const { cortesDisponibles, corteActualKey, ventasPorCorte } = useMemo(() => {
    const mapa = new Map();

    sales.forEach((sale, idx) => {
      const dt = parseSaleDateTime(sale.date);
      const clave = dt ? obtenerClaveCorte(dt) : "";
      if (!clave) return;
      const lista = mapa.get(clave) || [];
      lista.push({ sale, originalIdx: idx });
      mapa.set(clave, lista);
    });

    const hoyCorte = obtenerClaveCorte(new Date());
    if (hoyCorte && !mapa.has(hoyCorte)) {
      mapa.set(hoyCorte, []);
    }

    const ordenadas = Array.from(mapa.keys()).sort((a, b) =>
      b.localeCompare(a)
    );

    return {
      cortesDisponibles: ordenadas,
      corteActualKey: hoyCorte || ordenadas[0] || "",
      ventasPorCorte: mapa,
    };
  }, [sales]);

  const activeCorteKey =
    selectedCorteKey && ventasPorCorte.has(selectedCorteKey)
      ? selectedCorteKey
      : corteActualKey;

  const ventasDelCorteActivo = ventasPorCorte.get(activeCorteKey) || [];
  const acumuladoCorteActivo = ventasDelCorteActivo.reduce(
    (sum, entry) => sum + (parseFloat(entry.sale.total) || 0),
    0
  );

  // --- SEGURIDAD Y ACCESO DE DUEÑO ---
  const requestOwnerAction = (actionFn) => {
    if (isOwnerUnlocked) {
      actionFn();
    } else {
      setPendingOwnerAction(() => actionFn);
      setPasswordInput("");
      setPasswordError("");
      setPasswordModalOpen(true);
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwordInput === OWNER_PASSWORD) {
      setIsOwnerUnlocked(true);
      setPasswordModalOpen(false);
      setPasswordInput("");
      setPasswordError("");
      if (pendingOwnerAction) {
        const fn = pendingOwnerAction;
        setPendingOwnerAction(null);
        fn();
      }
    } else {
      setPasswordError("Contraseña incorrecta. Intenta de nuevo.");
    }
  };

  const handleTabClick = (tab) => {
    if (tab === "financiero") {
      requestOwnerAction(() => setActiveTab("financiero"));
    } else {
      setActiveTab(tab);
    }
  };

  // --- CÁLCULOS DE IMPACTO EN INSUMOS AL VENDER ---
  const computeItemsSupplyImpact = (items, productList, multiplier = 1) => {
    const recipeDeltas = {};

    items.forEach((item) => {
      const prod = productList.find(
        (p) =>
          p.id === item.id ||
          normalizeText(p.name) === normalizeText(item.name)
      );
      const qty = parseInt(item.qty, 10) || 0;
      if (qty <= 0) return;

      const explicitRecipe = Array.isArray(prod?.recipe) ? prod.recipe : [];
      if (explicitRecipe.length > 0) {
        explicitRecipe.forEach((r) => {
          const perUnit = Math.max(1, parseInt(r.qty, 10) || 1);
          const resolvedId =
            supplies.find((s) => s.id === r.supplyId)?.id ||
            findMatchingSupplyId(supplies, { name: r.supplyId }, null) ||
            r.supplyId;
          recipeDeltas[resolvedId] =
            (recipeDeltas[resolvedId] || 0) + qty * perUnit * multiplier;
        });
        return;
      }

      const pName = normalizeText(prod?.name || item.name || "");
      const pCat = normalizeText(prod?.category || "");

      if (pName.includes("ceviminuta") || pName.includes("bandeja")) {
        const trayId = findMatchingSupplyId(supplies, prod || item, "bandeja");
        if (trayId) {
          recipeDeltas[trayId] = (recipeDeltas[trayId] || 0) + qty * multiplier;
        }
        const spoonSup = supplies.find((s) =>
          normalizeText(s.name).includes("cuchara")
        );
        if (spoonSup) {
          recipeDeltas[spoonSup.id] =
            (recipeDeltas[spoonSup.id] || 0) + qty * multiplier;
        }
        return;
      }

      if (pCat.includes("minuta") || pName.includes("minuta")) {
        const cupId = findMatchingSupplyId(
          supplies,
          prod || item,
          "vaso-minuta"
        );
        if (cupId) {
          recipeDeltas[cupId] = (recipeDeltas[cupId] || 0) + qty * multiplier;
        }
        return;
      }

      if (pCat.includes("licuado") || pName.includes("licuado")) {
        const cupId = findMatchingSupplyId(
          supplies,
          prod || item,
          "vaso-licuado"
        );
        if (cupId) {
          recipeDeltas[cupId] = (recipeDeltas[cupId] || 0) + qty * multiplier;
        }
        return;
      }

      const directMatchId = findMatchingSupplyId(supplies, prod || item, null);
      if (directMatchId) {
        recipeDeltas[directMatchId] =
          (recipeDeltas[directMatchId] || 0) + qty * multiplier;
      }
    });

    return {
      recipeDeltas,
      fallbackMinutas: 0,
      fallbackLicuados: 0,
    };
  };

  const applyCombinedSupplyChanges = (
    supplyList,
    recipeDeltas,
    fallbackMinutas = 0,
    fallbackLicuados = 0
  ) => {
    return supplyList.map((sup) => {
      let nextStock = parseFloat(sup.stock) || 0;
      if (recipeDeltas[sup.id]) {
        nextStock -= recipeDeltas[sup.id];
      }
      if (sup.id === "sup-vasos-minutas" && fallbackMinutas !== 0) {
        nextStock -= fallbackMinutas;
      }
      if (sup.id === "sup-vasos-licuados" && fallbackLicuados !== 0) {
        nextStock -= fallbackLicuados;
      }
      return { ...sup, stock: Math.max(0, nextStock) };
    });
  };

  // --- CIERRE DE CAJA DIARIO (CREAR Y EDITAR) ---
  const openCashClosureModal = () => {
    const todayIso = new Date().toISOString().slice(0, 10);
    setClosureDate(todayIso);
    setClosureStartTime("09:00");
    const prevClosure = cashClosures[0];
    setOpeningCashInput(
      prevClosure ? String(Number(prevClosure.countedCash || 0).toFixed(2)) : "0"
    );
    setCountedCashInput("");
    setClosureNoteInput("");
    setCashClosureModalOpen(true);
  };

  const cutoffMinutes = parseCutoffMinutes(closureStartTime);

  const salesForClosureDate = sales.filter((s) => {
    const raw = String(s.date || "");
    let matchesDate = false;

    if (!closureDate) {
      matchesDate = true;
    } else if (raw.includes(closureDate)) {
      matchesDate = true;
    } else {
      const parts = closureDate.split("-");
      if (parts.length === 3) {
        const yShort = parts[0].slice(2);
        const mNoZero = String(Number(parts[1]));
        const dNoZero = String(Number(parts[2]));
        matchesDate =
          raw.includes(`${dNoZero}/${mNoZero}/${yShort}`) ||
          raw.includes(`${parts[2]}/${parts[1]}/${parts[0]}`);
      } else {
        matchesDate = isTodayDateStr(raw);
      }
    }

    if (!matchesDate) return false;

    if (cutoffMinutes !== null) {
      const saleMins = parseSaleMinutesSinceMidnight(raw);
      if (saleMins !== null && saleMins < cutoffMinutes) {
        return false;
      }
    }

    return true;
  });

  const closureSalesSource =
    salesForClosureDate.length > 0 || closureStartTime
      ? salesForClosureDate
      : sales;

  const closureTotalSold = closureSalesSource.reduce(
    (sum, s) => sum + (parseFloat(s.total) || 0),
    0
  );
  const closureCashSold = closureSalesSource
    .filter((s) => s.paymentMethod === "Efectivo")
    .reduce((sum, s) => sum + (parseFloat(s.total) || 0), 0);
  const closureNonCashSold = closureSalesSource
    .filter((s) => s.paymentMethod !== "Efectivo")
    .reduce((sum, s) => sum + (parseFloat(s.total) || 0), 0);

  const openingCashNum = Math.max(0, parseFloat(openingCashInput) || 0);
  const expectedCashInBox = openingCashNum + closureCashSold;
  const countedCashNum = Math.max(0, parseFloat(countedCashInput) || 0);
  const cashDifference = countedCashNum - expectedCashInBox;

  const handleSaveCashClosure = (e) => {
    e.preventDefault();
    if (countedCashInput === "" || Number.isNaN(parseFloat(countedCashInput))) {
      showNotice("Ingresa cuánto dinero real quedó en caja.", "error");
      return;
    }

    const baseNote = closureNoteInput.trim();
    const fullNote = closureStartTime
      ? baseNote
        ? `${baseNote} (Desde las ${closureStartTime})`
        : `Contado desde las ${closureStartTime}`
      : baseNote;

    const closureRecord = {
      id: `close-${Date.now()}`,
      date: closureDate || new Date().toISOString().slice(0, 10),
      cutoffTime: closureStartTime || "",
      recordedAt: new Date().toLocaleTimeString("es-SV", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      salesCount: closureSalesSource.length,
      totalSold: closureTotalSold,
      cashSold: closureCashSold,
      nonCashSold: closureNonCashSold,
      openingCash: openingCashNum,
      expectedCash: expectedCashInBox,
      countedCash: countedCashNum,
      difference: cashDifference,
      note: fullNote,
    };

    setCashClosures((prev) => [closureRecord, ...prev]);
    setNeedsInventoryCheck(true);
    setLastClosureInfo({
      date: closureRecord.date,
      recordedAt: closureRecord.recordedAt,
      totalSold: getClosureRealSold(closureRecord),
      countedCash: closureRecord.countedCash,
      difference: closureRecord.difference,
    });
    setCashClosureModalOpen(false);
    setActiveTab("inventario");
    showNotice(
      "Cierre de caja guardado. Recuerda realizar el inventario en la pestaña Inventario.",
      "success"
    );
  };

  const openEditClosureModal = (closureObj) => {
    setEditingClosure(closureObj);
    setEditClosureDate(closureObj.date || new Date().toISOString().slice(0, 10));
    setEditClosureTotalSold(String(Number(closureObj.totalSold || 0).toFixed(2)));
    setEditClosureCashSold(String(Number(closureObj.cashSold || 0).toFixed(2)));
    setEditClosureNonCashSold(
      String(Number(closureObj.nonCashSold || 0).toFixed(2))
    );
    setEditClosureOpeningCash(
      String(Number(closureObj.openingCash || 0).toFixed(2))
    );
    setEditClosureCountedCash(
      String(Number(closureObj.countedCash || 0).toFixed(2))
    );
    setEditClosureNote(closureObj.note || "");
  };

  const handleSaveEditedClosure = (e) => {
    e.preventDefault();
    if (!editingClosure) return;

    const totalSoldVal = Math.max(0, parseFloat(editClosureTotalSold) || 0);
    const cashSoldVal = Math.max(0, parseFloat(editClosureCashSold) || 0);
    const nonCashSoldVal = Math.max(0, parseFloat(editClosureNonCashSold) || 0);
    const openingVal = Math.max(0, parseFloat(editClosureOpeningCash) || 0);
    const countedVal = Math.max(0, parseFloat(editClosureCountedCash) || 0);

    const expectedVal = openingVal + cashSoldVal;
    const diffVal = countedVal - expectedVal;

    const updatedClosure = {
      ...editingClosure,
      date: editClosureDate || editingClosure.date,
      totalSold: totalSoldVal,
      cashSold: cashSoldVal,
      nonCashSold: nonCashSoldVal,
      openingCash: openingVal,
      expectedCash: expectedVal,
      countedCash: countedVal,
      difference: diffVal,
      note: editClosureNote.trim(),
    };

    const nextClosures = cashClosures.map((c) =>
      c.id === editingClosure.id ? updatedClosure : c
    );

    setCashClosures(nextClosures);
    if (lastClosureInfo && lastClosureInfo.date === editingClosure.date) {
      setLastClosureInfo({
        ...lastClosureInfo,
        date: updatedClosure.date,
        totalSold: getClosureRealSold(updatedClosure),
        countedCash: updatedClosure.countedCash,
        difference: updatedClosure.difference,
      });
    }
    setEditingClosure(null);
    showNotice("Cierre de caja actualizado y resumen recalculado.", "success");
  };

  // --- GESTIÓN DE PRODUCTOS E INSUMOS ---
  const handleAddRecipeRowNew = () => {
    if (!newSelectedSupplyId) return;
    const qty = Math.max(1, parseInt(newSelectedSupplyQty, 10) || 1);
    setNewProdRecipe((prev) => {
      const exists = prev.find((r) => r.supplyId === newSelectedSupplyId);
      if (exists) {
        return prev.map((r) =>
          r.supplyId === newSelectedSupplyId ? { ...r, qty: r.qty + qty } : r
        );
      }
      return [...prev, { supplyId: newSelectedSupplyId, qty }];
    });
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    const cleanName = newProdName.trim();
    const cleanCategory = newProdCategory.trim() || "General";
    const parsedPrice = parseFloat(newProdPrice);
    const parsedStock = Math.max(0, parseInt(newProdStock, 10) || 0);

    if (!cleanName || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      showNotice("Ingresa un nombre válido y un precio mayor a $0.00.", "error");
      return;
    }

    const newItem = {
      id: `prod-${Date.now()}`,
      name: cleanName,
      category: cleanCategory,
      price: parsedPrice,
      stock: parsedStock,
      recipe: newProdRecipe,
    };

    const nextProducts = syncProductsWithSharedSupplies(
      [...products, newItem],
      supplies
    );
    setProducts(nextProducts);
    setNewProdName("");
    setNewProdCategory("Minutas");
    setNewProdPrice("");
    setNewProdStock("20");
    setNewProdRecipe([]);
    showNotice(`Producto "${cleanName}" agregado al menú.`, "success");
  };

  const openEditProductModal = (prod) => {
    setEditingProduct(prod);
    setEditProdName(prod.name);
    setEditProdCategory(prod.category);
    setEditProdPrice(String(prod.price));
    setEditProdStock(String(prod.stock));
    setEditProdRecipe(Array.isArray(prod.recipe) ? [...prod.recipe] : []);
    setEditSelectedSupplyId(supplies[0]?.id || "");
    setEditSelectedSupplyQty("1");
  };

  const handleAddRecipeRowEdit = () => {
    if (!editSelectedSupplyId) return;
    const qty = Math.max(1, parseInt(editSelectedSupplyQty, 10) || 1);
    setEditProdRecipe((prev) => {
      const exists = prev.find((r) => r.supplyId === editSelectedSupplyId);
      if (exists) {
        return prev.map((r) =>
          r.supplyId === editSelectedSupplyId ? { ...r, qty: r.qty + qty } : r
        );
      }
      return [...prev, { supplyId: editSelectedSupplyId, qty }];
    });
  };

  const handleSaveEditedProduct = (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    const cleanName = editProdName.trim();
    const cleanCategory = editProdCategory.trim() || "General";
    const parsedPrice = parseFloat(editProdPrice);
    const parsedStock = Math.max(0, parseInt(editProdStock, 10) || 0);

    if (!cleanName || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      showNotice("Ingresa un nombre y precio válidos.", "error");
      return;
    }

    const updated = products.map((p) =>
      p.id === editingProduct.id
        ? {
            ...p,
            name: cleanName,
            category: cleanCategory,
            price: parsedPrice,
            stock: parsedStock,
            recipe: editProdRecipe,
          }
        : p
    );

    setProducts(syncProductsWithSharedSupplies(updated, supplies));
    setEditingProduct(null);
    showNotice(`Producto "${cleanName}" actualizado.`, "success");
  };

  const executeDeleteProduct = (prodObj) => {
    setConfirmDialog({
      title: "Eliminar Producto",
      message: `¿Eliminar el producto "${prodObj.name}" del menú?`,
      onConfirm: () => {
        setProducts((prev) => prev.filter((p) => p.id !== prodObj.id));
        setConfirmDialog(null);
        showNotice(`Producto "${prodObj.name}" eliminado.`, "success");
      },
    });
  };

  const executeDeleteSupply = (supObj) => {
    setConfirmDialog({
      title: "Eliminar Insumo",
      message: `¿Eliminar el insumo "${supObj.name}" del inventario? También se quitará de las recetas de productos.`,
      onConfirm: () => {
        const nextSupplies = supplies.filter((s) => s.id !== supObj.id);
        const nextProducts = products.map((p) => ({
          ...p,
          recipe: Array.isArray(p.recipe)
            ? p.recipe.filter((r) => r.supplyId !== supObj.id)
            : [],
        }));

        setSupplies(nextSupplies);
        setProducts(syncProductsWithSharedSupplies(nextProducts, nextSupplies));

        if (newSelectedSupplyId === supObj.id) {
          setNewSelectedSupplyId(nextSupplies[0]?.id || "");
        }
        if (editSelectedSupplyId === supObj.id) {
          setEditSelectedSupplyId(nextSupplies[0]?.id || "");
        }
        setConfirmDialog(null);
        showNotice(`Insumo "${supObj.name}" eliminado.`, "success");
      },
    });
  };

  // --- EDITAR MATERIAL O INSUMO EN INVENTARIO ---
  const openEditSupplyModal = (supObj) => {
    setEditingSupply(supObj);
    setEditSupplyName(supObj.name);
    setEditSupplyType(supObj.type || "General");
    setEditSupplyStock(String(supObj.stock ?? 0));
  };

  const handleSaveEditedSupply = (e) => {
    e.preventDefault();
    if (!editingSupply) return;

    const cleanName = editSupplyName.trim();
    const parsedStock = Math.max(0, parseFloat(editSupplyStock) || 0);

    if (!cleanName) {
      showNotice("Ingresa un nombre válido para el insumo.", "error");
      return;
    }

    const updatedSupplies = supplies.map((s) =>
      s.id === editingSupply.id
        ? {
            ...s,
            name: cleanName,
            type: editSupplyType,
            stock: parsedStock,
          }
        : s
    );

    const updatedProducts = syncProductsWithSharedSupplies(
      products,
      updatedSupplies
    );

    const updatedPurchases = supplyPurchases.map((rec) =>
      rec.supplyId === editingSupply.id
        ? { ...rec, supplyName: cleanName, supplyType: editSupplyType }
        : rec
    );

    setSupplies(updatedSupplies);
    setProducts(updatedProducts);
    setSupplyPurchases(updatedPurchases);
    setEditingSupply(null);
    showNotice(
      `Insumo "${cleanName}" actualizado a ${parsedStock} uds y sincronizado en todo el menú.`,
      "success"
    );
  };

  // --- REGISTRAR COMPRA / INSUMO ---
  const openRegisterSupplyModal = () => {
    requestOwnerAction(() => {
      setSupplyTargetId("NEW");
      setNewSupplyName("");
      setNewSupplyType("Minutas");
      setNewSupplyUnitsBought("1");
      setNewSupplyQtyPerUnit("50");
      setNewSupplyUnitPrice("2.50");
      setNewSupplyDate(new Date().toISOString().slice(0, 10));
      setSupplyModalOpen(true);
    });
  };

  const handleSelectSupplyTarget = (targetId) => {
    setSupplyTargetId(targetId);
    if (targetId === "NEW") {
      setNewSupplyName("");
      setNewSupplyType("Minutas");
      setNewSupplyUnitsBought("1");
      setNewSupplyQtyPerUnit("50");
      setNewSupplyUnitPrice("2.50");
    } else {
      const existing = supplies.find((s) => s.id === targetId);
      if (existing) {
        setNewSupplyName(existing.name);
        setNewSupplyType(existing.type || "Minutas");
        setNewSupplyUnitsBought("1");
        setNewSupplyQtyPerUnit(String(existing.qtyPerUnit || 1));
        setNewSupplyUnitPrice(String(existing.unitPrice || 0));
      }
    }
  };

  const handleSaveSupplyPurchase = (e) => {
    e.preventDefault();
    const unitsBought = Math.max(0, parseFloat(newSupplyUnitsBought) || 0);
    const qtyPerUnit = Math.max(1, parseFloat(newSupplyQtyPerUnit) || 1);
    const unitPrice = Math.max(0, parseFloat(newSupplyUnitPrice) || 0);

    if (unitsBought <= 0) {
      showNotice(
        "La cantidad de unidades compradas debe ser mayor a 0.",
        "error"
      );
      return;
    }

    const totalPiecesAdded = unitsBought * qtyPerUnit;
    const totalPrice = unitsBought * unitPrice;
    const costPerPiece = totalPiecesAdded > 0 ? totalPrice / totalPiecesAdded : 0;

    let targetSupplyId = supplyTargetId;
    let targetSupplyName = newSupplyName.trim();
    let targetSupplyType = newSupplyType;

    if (supplyTargetId === "NEW") {
      if (!targetSupplyName) {
        showNotice("Ingresa el nombre del nuevo material o insumo.", "error");
        return;
      }
      targetSupplyId = `sup-${Date.now()}`;
    } else {
      const existing = supplies.find((s) => s.id === targetSupplyId);
      if (existing) {
        targetSupplyName = existing.name;
        targetSupplyType = existing.type;
      }
    }

    const prevPurchases = supplyPurchases.filter(
      (p) =>
        p.supplyId === targetSupplyId ||
        p.supplyName.toLowerCase() === targetSupplyName.toLowerCase()
    );
    const lastPurchase = prevPurchases[0] || null;
    let priceTrend = "Primera compra";
    let priceDiff = 0;
    let pricePctChange = 0;

    if (lastPurchase && lastPurchase.costPerPiece > 0) {
      priceDiff = costPerPiece - lastPurchase.costPerPiece;
      pricePctChange = (priceDiff / lastPurchase.costPerPiece) * 100;
      if (Math.abs(priceDiff) < 0.0001) {
        priceTrend = "Sin cambio";
      } else if (priceDiff > 0) {
        priceTrend = "Subió";
      } else {
        priceTrend = "Bajó";
      }
    }

    let updatedSupplies;
    if (supplyTargetId === "NEW") {
      const createdSupply = {
        id: targetSupplyId,
        name: targetSupplyName,
        type: targetSupplyType,
        stock: totalPiecesAdded,
        unitsBought,
        qtyPerUnit,
        unitPrice,
        totalPrice,
      };
      updatedSupplies = [...supplies, createdSupply];
    } else {
      updatedSupplies = supplies.map((s) => {
        if (s.id !== targetSupplyId) return s;
        return {
          ...s,
          stock: (parseFloat(s.stock) || 0) + totalPiecesAdded,
          unitsBought: (parseFloat(s.unitsBought) || 0) + unitsBought,
          qtyPerUnit,
          unitPrice,
          totalPrice: (parseFloat(s.totalPrice) || 0) + totalPrice,
        };
      });
    }

    const purchaseRecord = {
      id: `pur-${Date.now()}`,
      date: newSupplyDate,
      recordedAt: new Date().toLocaleTimeString("es-SV", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      supplyId: targetSupplyId,
      supplyName: targetSupplyName,
      supplyType: targetSupplyType,
      unitsBought,
      qtyPerUnit,
      totalPieces: totalPiecesAdded,
      unitPrice,
      totalPrice,
      costPerPiece,
      priceTrend,
      priceDiff,
      pricePctChange,
    };

    setSupplies(updatedSupplies);
    setProducts(syncProductsWithSharedSupplies(products, updatedSupplies));
    setSupplyPurchases([purchaseRecord, ...supplyPurchases]);
    setSupplyModalOpen(false);
    showNotice(
      `Compra de "${targetSupplyName}" registrada (+${totalPiecesAdded} uds disponibles).`,
      "success"
    );
  };

  // --- EDITAR Y ELIMINAR REGISTROS DEL HISTORIAL DE COMPRAS DE INSUMOS ---
  const recalculatePurchaseTrends = (purchaseList) => {
    const chronological = [...purchaseList].reverse();
    const lastCostBySupply = {};
    const recalculatedChronological = chronological.map((rec) => {
      const key = rec.supplyId || rec.supplyName.toLowerCase();
      const prevCost = lastCostBySupply[key];
      let priceTrend = "Primera compra";
      let priceDiff = 0;
      let pricePctChange = 0;

      if (prevCost !== undefined && prevCost > 0) {
        priceDiff = rec.costPerPiece - prevCost;
        pricePctChange = (priceDiff / prevCost) * 100;
        if (Math.abs(priceDiff) < 0.0001) {
          priceTrend = "Sin cambio";
        } else if (priceDiff > 0) {
          priceTrend = "Subió";
        } else {
          priceTrend = "Bajó";
        }
      }
      lastCostBySupply[key] = rec.costPerPiece;

      return {
        ...rec,
        priceTrend,
        priceDiff,
        pricePctChange,
      };
    });

    return recalculatedChronological.reverse();
  };

  const openEditPurchaseModal = (rec) => {
    setEditingPurchase(rec);
    setEditPurUnitsBought(String(rec.unitsBought || 1));
    setEditPurQtyPerUnit(String(rec.qtyPerUnit || 1));
    setEditPurUnitPrice(String(rec.unitPrice || 0));
    setEditPurDate(rec.date || new Date().toISOString().slice(0, 10));
  };

  const handleSaveEditedPurchase = (e) => {
    e.preventDefault();
    if (!editingPurchase) return;

    const newUnitsBought = Math.max(0, parseFloat(editPurUnitsBought) || 0);
    const newQtyPerUnit = Math.max(1, parseFloat(editPurQtyPerUnit) || 1);
    const newUnitPrice = Math.max(0, parseFloat(editPurUnitPrice) || 0);

    if (newUnitsBought <= 0) {
      showNotice(
        "La cantidad de paquetes/unidades debe ser mayor a 0.",
        "error"
      );
      return;
    }

    const oldTotalPieces = parseFloat(editingPurchase.totalPieces) || 0;
    const oldUnitsBought = parseFloat(editingPurchase.unitsBought) || 0;
    const oldTotalPrice = parseFloat(editingPurchase.totalPrice) || 0;

    const newTotalPieces = newUnitsBought * newQtyPerUnit;
    const newTotalPrice = newUnitsBought * newUnitPrice;
    const newCostPerPiece =
      newTotalPieces > 0 ? newTotalPrice / newTotalPieces : 0;

    const deltaPieces = newTotalPieces - oldTotalPieces;
    const deltaUnits = newUnitsBought - oldUnitsBought;
    const deltaPrice = newTotalPrice - oldTotalPrice;

    const updatedSupplies = supplies.map((s) => {
      if (s.id !== editingPurchase.supplyId) return s;
      return {
        ...s,
        stock: Math.max(0, (parseFloat(s.stock) || 0) + deltaPieces),
        unitsBought: Math.max(0, (parseFloat(s.unitsBought) || 0) + deltaUnits),
        qtyPerUnit: newQtyPerUnit,
        unitPrice: newUnitPrice,
        totalPrice: Math.max(0, (parseFloat(s.totalPrice) || 0) + deltaPrice),
      };
    });

    const rawUpdatedPurchases = supplyPurchases.map((rec) =>
      rec.id === editingPurchase.id
        ? {
            ...rec,
            date: editPurDate,
            unitsBought: newUnitsBought,
            qtyPerUnit: newQtyPerUnit,
            totalPieces: newTotalPieces,
            unitPrice: newUnitPrice,
            totalPrice: newTotalPrice,
            costPerPiece: newCostPerPiece,
          }
        : rec
    );

    const recalculatedPurchases = recalculatePurchaseTrends(rawUpdatedPurchases);

    setSupplies(updatedSupplies);
    setProducts(syncProductsWithSharedSupplies(products, updatedSupplies));
    setSupplyPurchases(recalculatedPurchases);
    setEditingPurchase(null);
    showNotice(
      `Compra de "${editingPurchase.supplyName}" corregida y stock ajustado.`,
      "success"
    );
  };

  const handleDeletePurchaseRecord = (rec) => {
    setConfirmDialog({
      title: "Eliminar Registro de Compra",
      message: `¿Eliminar la compra de "${rec.supplyName}" (+${rec.totalPieces} piezas por $${Number(
        rec.totalPrice
      ).toFixed(2)}) del ${rec.date}? También se descontarán esas ${
        rec.totalPieces
      } piezas del inventario actual.`,
      onConfirm: () => {
        const piecesToRevert = parseFloat(rec.totalPieces) || 0;
        const unitsToRevert = parseFloat(rec.unitsBought) || 0;
        const priceToRevert = parseFloat(rec.totalPrice) || 0;

        const updatedSupplies = supplies.map((s) => {
          if (s.id !== rec.supplyId) return s;
          return {
            ...s,
            stock: Math.max(0, (parseFloat(s.stock) || 0) - piecesToRevert),
            unitsBought: Math.max(
              0,
              (parseFloat(s.unitsBought) || 0) - unitsToRevert
            ),
            totalPrice: Math.max(
              0,
              (parseFloat(s.totalPrice) || 0) - priceToRevert
            ),
          };
        });

        const remainingPurchases = supplyPurchases.filter((p) => p.id !== rec.id);
        const recalculatedPurchases =
          recalculatePurchaseTrends(remainingPurchases);

        setSupplies(updatedSupplies);
        setProducts(syncProductsWithSharedSupplies(products, updatedSupplies));
        setSupplyPurchases(recalculatedPurchases);
        if (editingPurchase?.id === rec.id) {
          setEditingPurchase(null);
        }
        setConfirmDialog(null);
        showNotice(
          `Compra de "${rec.supplyName}" eliminada y stock ajustado (-${piecesToRevert} uds).`,
          "success"
        );
      },
    });
  };

  // --- ACTUALIZACIÓN DE INVENTARIO POR VENDEDOR + APROBACIÓN DEL DUEÑO ---
  const openVendorInventoryModal = () => {
    const initialDraft = {};
    supplies.forEach((s) => {
      initialDraft[s.id] = String(s.stock);
    });
    setInvDraftInputs(initialDraft);
    setInvUpdateNote("");
    setUpdateInvModalOpen(true);
  };

  const handleSubmitVendorInventoryUpdate = (e) => {
    e.preventDefault();
    const vendorClean = invVendorName.trim();
    if (!vendorClean) {
      showNotice(
        "Ingresa el nombre del vendedor que actualiza el inventario.",
        "error"
      );
      return;
    }

    const proposedItems = [];
    supplies.forEach((sup) => {
      const rawVal = invDraftInputs[sup.id];
      if (rawVal === undefined || rawVal === "") return;
      const parsedVal = Math.max(0, parseFloat(rawVal) || 0);
      if (parsedVal !== sup.stock) {
        proposedItems.push({
          supplyId: sup.id,
          name: sup.name,
          type: sup.type,
          previousStock: sup.stock,
          newStock: parsedVal,
          delta: parsedVal - sup.stock,
        });
      }
    });

    if (proposedItems.length === 0) {
      showNotice(
        "Ingresa al menos una cantidad diferente al stock actual para enviar a aprobación.",
        "error"
      );
      return;
    }

    const pendingRecord = {
      id: `pend-inv-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      recordedAt: new Date().toLocaleTimeString("es-SV", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      vendorName: vendorClean,
      note: invUpdateNote.trim(),
      items: proposedItems,
    };

    setPendingInvUpdates([pendingRecord, ...pendingInvUpdates]);
    setUpdateInvModalOpen(false);
    setInvDraftInputs({});
    setInvUpdateNote("");
    showNotice(
      `Registro enviado por ${vendorClean}. Quedará pendiente de aprobación del propietario antes de contarse en el inventario actual.`,
      "success"
    );
  };

  const handleApprovePendingInvUpdate = (pendingObj) => {
    const updatedSupplies = supplies.map((sup) => {
      const match = pendingObj.items.find((it) => it.supplyId === sup.id);
      if (!match) return sup;
      return { ...sup, stock: match.newStock };
    });

    const approvedLog = {
      id: `log-${Date.now()}`,
      date: pendingObj.date,
      recordedAt: new Date().toLocaleTimeString("es-SV", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      vendorName: pendingObj.vendorName,
      approvedBy: "Propietario",
      note: pendingObj.note,
      items: pendingObj.items,
    };

    setSupplies(updatedSupplies);
    setProducts(syncProductsWithSharedSupplies(products, updatedSupplies));
    setInventoryLogs([approvedLog, ...inventoryLogs]);
    setPendingInvUpdates((prev) =>
      prev.filter((p) => p.id !== pendingObj.id)
    );
    setNeedsInventoryCheck(false);
    setReviewingInvUpdate(null);
    showNotice(
      `Actualización de ${pendingObj.vendorName} aprobada y aplicada al inventario.`,
      "success"
    );
  };

  const handleRejectPendingInvUpdate = (pendingObj) => {
    setConfirmDialog({
      title: "Rechazar Actualización",
      message: `¿Rechazar y descartar la actualización de inventario enviada por ${pendingObj.vendorName}? No se aplicará al inventario actual.`,
      onConfirm: () => {
        setPendingInvUpdates((prev) =>
          prev.filter((p) => p.id !== pendingObj.id)
        );
        if (reviewingInvUpdate?.id === pendingObj.id) {
          setReviewingInvUpdate(null);
        }
        setConfirmDialog(null);
        showNotice("Actualización de inventario rechazada.", "info");
      },
    });
  };

  // --- POS / CARRITO Y TECLADO RÁPIDO ---
  const addToCart = (product) => {
    if (product.stock <= 0) {
      showNotice(`Sin existencias disponibles para "${product.name}".`, "error");
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) {
          showNotice(
            `Stock máximo alcanzado (${product.stock} uds) para "${product.name}".`,
            "error"
          );
          return prev;
        }
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          qty: 1,
        },
      ];
    });
    setSelectedCartItemId(product.id);
  };

  const updateCartQty = (productId, delta) => {
    const prod = products.find((p) => p.id === productId);
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== productId) return item;
          const nextQty = item.qty + delta;
          if (nextQty <= 0) return null;
          if (prod && nextQty > prod.stock) {
            showNotice(`Stock máximo: ${prod.stock} uds.`, "error");
            return item;
          }
          return { ...item, qty: nextQty };
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => {
      const next = prev.filter((i) => i.id !== productId);
      if (selectedCartItemId === productId) {
        setSelectedCartItemId(next[0]?.id || null);
      }
      return next;
    });
  };

  const clearCart = () => {
    setCart([]);
    setSelectedCartItemId(null);
    setCashReceived("");
    setTransactionCode("");
    setKeypadBuffer("");
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cashNum = parseFloat(cashReceived) || 0;
  const changeAmount =
    paymentMethod === "Efectivo" ? Math.max(0, cashNum - cartTotal) : 0;

  const handleKeypadPress = (key) => {
    if (key === "." && (keypadBuffer.includes(".") || keypadMode === "qty")) {
      return;
    }
    if (keypadBuffer.length >= 7) return;
    const nextBuf = keypadBuffer + key;
    setKeypadBuffer(nextBuf);

    if (keypadMode === "cash") {
      setPaymentMethod("Efectivo");
      setCashReceived(nextBuf);
    } else if (keypadMode === "qty") {
      const targetId = selectedCartItemId || cart[cart.length - 1]?.id;
      const targetProd = products.find((p) => p.id === targetId);
      const parsedQty = parseInt(nextBuf, 10);
      if (targetId && targetProd && !Number.isNaN(parsedQty)) {
        if (parsedQty <= 0) {
          removeFromCart(targetId);
        } else if (parsedQty > targetProd.stock) {
          showNotice(`Stock máximo: ${targetProd.stock} uds.`, "error");
          setCart((prev) =>
            prev.map((i) =>
              i.id === targetId ? { ...i, qty: targetProd.stock } : i
            )
          );
          setKeypadBuffer(String(targetProd.stock));
        } else {
          setCart((prev) =>
            prev.map((i) => (i.id === targetId ? { ...i, qty: parsedQty } : i))
          );
        }
      }
    }
  };

  const handleKeypadBackspace = () => {
    const nextBuf = keypadBuffer.slice(0, -1);
    setKeypadBuffer(nextBuf);
    if (keypadMode === "cash") {
      setCashReceived(nextBuf);
    }
  };

  const handleKeypadClear = () => {
    setKeypadBuffer("");
    if (keypadMode === "cash") {
      setCashReceived("");
    }
  };

  const handleCompleteSale = () => {
    if (cart.length === 0) return;
    if (
      paymentMethod === "Efectivo" &&
      (Number.isNaN(cashNum) || cashNum < cartTotal)
    ) {
      showNotice(
        "El monto en efectivo debe ser igual o mayor al total.",
        "error"
      );
      return;
    }

    const { recipeDeltas, fallbackMinutas, fallbackLicuados } =
      computeItemsSupplyImpact(cart, products, 1);

    const updatedSupplies = applyCombinedSupplyChanges(
      supplies,
      recipeDeltas,
      fallbackMinutas,
      fallbackLicuados
    );
    setSupplies(updatedSupplies);

    const updatedProducts = syncProductsWithSharedSupplies(
      products.map((prod) => {
        const hasRecipe = Array.isArray(prod.recipe) && prod.recipe.length > 0;
        const soldItem = cart.find((i) => i.id === prod.id);
        const qtySold = parseInt(soldItem?.qty, 10) || 0;
        if (qtySold > 0 && !hasRecipe) {
          const directMatched = findMatchingSupplyId(
            updatedSupplies,
            prod,
            null
          );
          const pCat = normalizeText(prod.category || "");
          const pName = normalizeText(prod.name || "");
          const hasAutoSupply =
            Boolean(directMatched) ||
            pCat.includes("minuta") ||
            pName.includes("minuta") ||
            pCat.includes("licuado") ||
            pName.includes("licuado") ||
            pName.includes("ceviminuta");
          if (!hasAutoSupply) {
            return { ...prod, stock: Math.max(0, prod.stock - qtySold) };
          }
        }
        return prod;
      }),
      updatedSupplies
    );
    setProducts(updatedProducts);

    const nextTxNumber = sales.length + 1;
    const newSale = {
      id: `sale-${Date.now()}`,
      saleTxId: `VTA-${String(nextTxNumber).padStart(4, "0")}`,
      date: new Date().toLocaleString("es-SV", {
        dateStyle: "short",
        timeStyle: "short",
      }),
      items: cart.map((i) => ({ ...i })),
      total: cartTotal,
      paymentMethod,
      cashReceived: paymentMethod === "Efectivo" ? cashNum : cartTotal,
      change: paymentMethod === "Efectivo" ? changeAmount : 0,
      transactionCode:
        paymentMethod !== "Efectivo" ? transactionCode.trim() : "",
      observation: "",
      observationStatus: "",
    };

    setSales([newSale, ...sales]);
    clearCart();
    showNotice(
      `Venta ${newSale.saleTxId} completada por $${newSale.total.toFixed(
        2
      )} e insumos descontados.`,
      "success"
    );
  };

  // --- HISTORIAL DE VENTAS: EDITAR, ELIMINAR Y OBSERVACIONES ---
  const openEditSaleModal = (saleObj) => {
    setEditingSale(saleObj);
    setEditSaleItems(saleObj.items.map((it) => ({ ...it })));
    setEditSaleMethod(saleObj.paymentMethod || "Efectivo");
    setEditSaleCash(String(saleObj.cashReceived ?? saleObj.total));
    setEditSaleTxCode(saleObj.transactionCode || "");
  };

  const handleSaveEditedSale = (e) => {
    e.preventDefault();
    if (!editingSale) return;

    const cleanedItems = editSaleItems.filter(
      (it) => (parseInt(it.qty, 10) || 0) > 0
    );

    if (cleanedItems.length === 0) {
      showNotice(
        "La venta debe tener al menos 1 producto con cantidad mayor a 0.",
        "error"
      );
      return;
    }

    const editedSaleTotal = cleanedItems.reduce(
      (sum, it) =>
        sum + (parseFloat(it.price) || 0) * (parseInt(it.qty, 10) || 0),
      0
    );
    const editedCashNum = parseFloat(editSaleCash) || 0;

    if (
      editSaleMethod === "Efectivo" &&
      (Number.isNaN(editedCashNum) || editedCashNum < editedSaleTotal)
    ) {
      showNotice(
        "El efectivo recibido debe ser igual o mayor al nuevo total.",
        "error"
      );
      return;
    }

    const oldImpact = computeItemsSupplyImpact(editingSale.items, products, 1);
    const newImpact = computeItemsSupplyImpact(cleanedItems, products, 1);

    const netRecipeDeltas = {};
    const allSupplyIds = new Set([
      ...Object.keys(oldImpact.recipeDeltas),
      ...Object.keys(newImpact.recipeDeltas),
    ]);
    allSupplyIds.forEach((id) => {
      netRecipeDeltas[id] =
        (newImpact.recipeDeltas[id] || 0) - (oldImpact.recipeDeltas[id] || 0);
    });

    const netFallbackMinutas =
      newImpact.fallbackMinutas - oldImpact.fallbackMinutas;
    const netFallbackLicuados =
      newImpact.fallbackLicuados - oldImpact.fallbackLicuados;

    const updatedSupplies = applyCombinedSupplyChanges(
      supplies,
      netRecipeDeltas,
      netFallbackMinutas,
      netFallbackLicuados
    );
    setSupplies(updatedSupplies);

    const updatedProducts = syncProductsWithSharedSupplies(
      products.map((prod) => {
        const hasRecipe = Array.isArray(prod.recipe) && prod.recipe.length > 0;
        if (!hasRecipe) {
          const oldQty =
            editingSale.items.find((i) => i.id === prod.id)?.qty || 0;
          const newQty = cleanedItems.find((i) => i.id === prod.id)?.qty || 0;
          const diff = newQty - oldQty;
          if (diff !== 0) {
            return { ...prod, stock: Math.max(0, prod.stock - diff) };
          }
        }
        return prod;
      }),
      updatedSupplies
    );
    setProducts(updatedProducts);

    setSales((prev) =>
      prev.map((s) =>
        s.id === editingSale.id
          ? {
              ...s,
              items: cleanedItems,
              total: editedSaleTotal,
              paymentMethod: editSaleMethod,
              cashReceived:
                editSaleMethod === "Efectivo" ? editedCashNum : editedSaleTotal,
              change:
                editSaleMethod === "Efectivo"
                  ? Math.max(0, editedCashNum - editedSaleTotal)
                  : 0,
              transactionCode:
                editSaleMethod !== "Efectivo" ? editSaleTxCode.trim() : "",
            }
          : s
      )
    );

    setEditingSale(null);
    showNotice("Venta modificada y stock ajustado.", "success");
  };

  const deleteSaleAndRestoreStock = (saleObj) => {
    setConfirmDialog({
      title: "Eliminar Venta",
      message: `¿Eliminar la venta ${saleObj.saleTxId || ""} del ${
        saleObj.date
      } por $${Number(saleObj.total).toFixed(2)} y devolver su stock?`,
      onConfirm: () => {
        const { recipeDeltas, fallbackMinutas, fallbackLicuados } =
          computeItemsSupplyImpact(saleObj.items, products, -1);

        const updatedSupplies = applyCombinedSupplyChanges(
          supplies,
          recipeDeltas,
          fallbackMinutas,
          fallbackLicuados
        );
        setSupplies(updatedSupplies);

        const updatedProducts = syncProductsWithSharedSupplies(
          products.map((prod) => {
            const hasRecipe = Array.isArray(prod.recipe) && prod.recipe.length > 0;
            const soldItem = saleObj.items.find((i) => i.id === prod.id);
            const qtyToRestore = parseInt(soldItem?.qty, 10) || 0;
            if (qtyToRestore > 0 && !hasRecipe) {
              return { ...prod, stock: prod.stock + qtyToRestore };
            }
            return prod;
          }),
          updatedSupplies
        );
        setProducts(updatedProducts);

        setSales((prev) => prev.filter((s) => s.id !== saleObj.id));
        setConfirmDialog(null);
        showNotice("Venta eliminada y stock restaurado.", "success");
      },
    });
  };

  const openSellerObsModal = (saleObj) => {
    setObsSaleTarget(saleObj);
    setObsTextInput(saleObj.observation || "");
  };

  const handleSaveSellerObservation = (e) => {
    e.preventDefault();
    if (!obsSaleTarget) return;
    const trimmed = obsTextInput.trim();
    if (!trimmed) {
      showNotice("Escribe una observación antes de guardar.", "error");
      return;
    }

    setSales((prev) =>
      prev.map((s) =>
        s.id === obsSaleTarget.id
          ? {
              ...s,
              observation: trimmed,
              observationStatus: "pending",
            }
          : s
      )
    );
    setObsSaleTarget(null);
    setObsTextInput("");
    showNotice(
      "Observación enviada. Quedará pendiente de revisión del propietario.",
      "success"
    );
  };

  const openReviewObsModal = (saleObj) => {
    setReviewObsSaleTarget(saleObj);
    setReviewObsTextInput(saleObj.observation || "");
  };

  const handleApproveSellerObservation = (e) => {
    e.preventDefault();
    if (!reviewObsSaleTarget) return;
    setSales((prev) =>
      prev.map((s) =>
        s.id === reviewObsSaleTarget.id
          ? {
              ...s,
              observation: reviewObsTextInput.trim(),
              observationStatus: "approved",
            }
          : s
      )
    );
    setReviewObsSaleTarget(null);
    showNotice("Observación aprobada por el propietario.", "success");
  };

  // --- FINANCIERO: REINVERSIÓN, SALARIOS Y OTROS PAGOS ---
  const handleAddReinvestment = (e) => {
    e.preventDefault();
    const concept = reinvConcept.trim();
    const amount = parseFloat(reinvAmount);
    if (!concept || Number.isNaN(amount) || amount <= 0) return;

    setFinancial((prev) => ({
      ...prev,
      reinvestments: [
        {
          id: `reinv-${Date.now()}`,
          concept,
          date: reinvDate,
          amount,
        },
        ...prev.reinvestments,
      ],
    }));
    setReinvConcept("");
    setReinvAmount("");
    showNotice("Reinversión / gasto registrado.", "success");
  };

  const handleStartEditReinvestment = (reinvObj) => {
    setEditingReinvId(reinvObj.id);
    setEditReinvConcept(reinvObj.concept);
    setEditReinvDate(reinvObj.date);
    setEditReinvAmount(String(reinvObj.amount));
  };

  const handleSaveEditedReinvestment = (e) => {
    e.preventDefault();
    if (!editingReinvId) return;
    const concept = editReinvConcept.trim();
    const amount = parseFloat(editReinvAmount);
    if (!concept || Number.isNaN(amount) || amount <= 0) {
      showNotice(
        "Ingresa un concepto válido y un monto mayor a $0.00.",
        "error"
      );
      return;
    }

    setFinancial((prev) => ({
      ...prev,
      reinvestments: prev.reinvestments.map((r) =>
        r.id === editingReinvId
          ? { ...r, concept, date: editReinvDate, amount }
          : r
      ),
    }));
    setEditingReinvId(null);
    showNotice("Reinversión / gasto actualizado.", "success");
  };

  const handleDeleteReinvestment = (reinvObj) => {
    setConfirmDialog({
      title: "Eliminar Reinversión / Gasto",
      message: `¿Eliminar "${reinvObj.concept}" por $${Number(
        reinvObj.amount
      ).toFixed(2)}?`,
      onConfirm: () => {
        setFinancial((prev) => ({
          ...prev,
          reinvestments: prev.reinvestments.filter((r) => r.id !== reinvObj.id),
        }));
        if (editingReinvId === reinvObj.id) {
          setEditingReinvId(null);
        }
        setConfirmDialog(null);
        showNotice("Reinversión / gasto eliminado.", "success");
      },
    });
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    const name = empName.trim();
    const salary = parseFloat(empSalary);
    if (!name || Number.isNaN(salary) || salary <= 0) return;

    setFinancial((prev) => ({
      ...prev,
      employees: [
        ...prev.employees,
        {
          id: `emp-${Date.now()}`,
          name,
          salary,
          nextPaymentDate: empNextDate,
          paid: false,
        },
      ],
    }));
    setEmpName("");
    setEmpSalary("");
    showNotice(`Colaborador "${name}" agregado.`, "success");
  };

  const toggleEmployeePaid = (empId) => {
    setFinancial((prev) => ({
      ...prev,
      employees: prev.employees.map((emp) =>
        emp.id === empId ? { ...emp, paid: !emp.paid } : emp
      ),
    }));
  };

  const handleDeleteEmployee = (empObj) => {
    setConfirmDialog({
      title: "Eliminar Empleado",
      message: `¿Eliminar a "${empObj.name}" de la lista de salarios?`,
      onConfirm: () => {
        setFinancial((prev) => ({
          ...prev,
          employees: prev.employees.filter((e) => e.id !== empObj.id),
        }));
        setConfirmDialog(null);
        showNotice(`Empleado "${empObj.name}" eliminado.`, "success");
      },
    });
  };

  const handleAddDebt = (e) => {
    e.preventDefault();
    const concept = debtConcept.trim();
    const amount = parseFloat(debtAmount);
    if (!concept || Number.isNaN(amount) || amount <= 0) return;

    setFinancial((prev) => ({
      ...prev,
      otherDebts: [
        {
          id: `debt-${Date.now()}`,
          type: debtType.trim() || "Otro",
          concept,
          date: debtDate,
          amount,
          paid: false,
        },
        ...prev.otherDebts,
      ],
    }));
    setDebtConcept("");
    setDebtAmount("");
    showNotice("Pago programado registrado.", "success");
  };

  const toggleDebtPaid = (debtId) => {
    setFinancial((prev) => ({
      ...prev,
      otherDebts: prev.otherDebts.map((d) =>
        d.id === debtId ? { ...d, paid: !d.paid } : d
      ),
    }));
  };

  const handleDeleteDebt = (debtObj) => {
    setConfirmDialog({
      title: "Eliminar Pago / Deuda",
      message: `¿Eliminar "${debtObj.concept}" (${
        debtObj.type || "Otro"
      }) de Otros Pagos Programados y Deudas?`,
      onConfirm: () => {
        setFinancial((prev) => ({
          ...prev,
          otherDebts: prev.otherDebts.filter((d) => d.id !== debtObj.id),
        }));
        setConfirmDialog(null);
        showNotice("Registro eliminado.", "success");
      },
    });
  };

  // --- IMPORTAR Y EXPORTAR EXCEL ---
  const handleImportExcel = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const XLSX = await loadXlsxLibrary();
        const data = new Uint8Array(evt.target.result);
        const workbook = XLSX.read(data, { type: "array" });

        let nextSupplies = supplies;
        let nextProducts = products;
        const summaryParts = [];

        if (workbook.Sheets["Inventario"]) {
          const invRows = XLSX.utils.sheet_to_json(
            workbook.Sheets["Inventario"]
          );
          if (invRows.length > 0) {
            nextSupplies = invRows.map((row, idx) => ({
              id: `sup-imp-${Date.now()}-${idx}`,
              name: String(
                row["Detalle"] || row["Insumo"] || `Insumo ${idx + 1}`
              ),
              type: String(row["Tipo"] || "General"),
              unitsBought: parseFloat(row["Unidades compradas"]) || 1,
              qtyPerUnit: parseFloat(row["Trae por unidad"]) || 1,
              unitPrice: parseFloat(row["Precio por unidad ($)"]) || 0,
              totalPrice: parseFloat(row["Precio total ($)"]) || 0,
              stock:
                parseFloat(row["Total disponible"] ?? row["Stock"]) || 0,
            }));
            setSupplies(nextSupplies);
            summaryParts.push(`${nextSupplies.length} insumos`);
          }
        }

        if (workbook.Sheets["Menu"]) {
          const menuRows = XLSX.utils.sheet_to_json(workbook.Sheets["Menu"]);
          if (menuRows.length > 0) {
            nextProducts = menuRows.map((row, idx) => {
              const linkedStr = String(row["Insumos_Vinculados"] || "").trim();
              const parsedRecipe = [];
              if (linkedStr) {
                linkedStr.split(",").forEach((chunk) => {
                  const match = chunk
                    .trim()
                    .match(/^(\d+)\s*[x×]\s*(.+)$/i);
                  if (match) {
                    const qty = Math.max(1, parseInt(match[1], 10) || 1);
                    const targetName = normalizeText(match[2]);
                    const foundSup = nextSupplies.find(
                      (s) =>
                        normalizeText(s.name) === targetName ||
                        normalizeText(s.name).includes(targetName) ||
                        targetName.includes(normalizeText(s.name))
                    );
                    if (foundSup) {
                      parsedRecipe.push({ supplyId: foundSup.id, qty });
                    }
                  }
                });
              }

              return {
                id: `prod-imp-${Date.now()}-${idx}`,
                name: String(row["Producto"] || `Producto ${idx + 1}`),
                category: String(row["Categoria"] || "Minutas"),
                price: parseFloat(row["Precio"]) || 1.5,
                stock: parseInt(row["Stock"], 10) || 0,
                recipe: parsedRecipe,
              };
            });
            setProducts(
              syncProductsWithSharedSupplies(nextProducts, nextSupplies)
            );
            summaryParts.push(`${nextProducts.length} productos`);
          }
        }

        if (workbook.Sheets["Pagos_Programados"]) {
          const debtRows = XLSX.utils.sheet_to_json(
            workbook.Sheets["Pagos_Programados"]
          );
          if (debtRows.length > 0) {
            const importedDebts = debtRows.map((row, idx) => ({
              id: `debt-imp-${Date.now()}-${idx}`,
              type: String(row["Tipo"] || "Otro"),
              concept: String(row["Concepto"] || "Pago"),
              date: String(
                row["Fecha"] || new Date().toISOString().slice(0, 10)
              ),
              amount: parseFloat(row["Monto"]) || 0,
              paid: String(row["Estado"] || "").toLowerCase() === "pagada",
            }));
            setFinancial((prev) => ({ ...prev, otherDebts: importedDebts }));
            summaryParts.push(`${importedDebts.length} pagos`);
          }
        }

        setImportFeedback(
          summaryParts.length > 0
            ? `Actualizado desde Excel: ${summaryParts.join(" · ")}`
            : "Archivo leído, pero no se encontraron hojas Menu, Inventario o Pagos_Programados."
        );
        setTimeout(() => setImportFeedback(""), 5000);
      } catch (err) {
        console.error(err);
        showNotice(
          "No se pudo importar el archivo Excel. Verifica tu conexión o que sea un .xlsx o .xls válido.",
          "error"
        );
      } finally {
        e.target.value = "";
      }
    };

    reader.readAsArrayBuffer(file);
  };

  const exportToExcel = async () => {
    try {
      const XLSX = await loadXlsxLibrary();
      const wb = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(
        wb,
        XLSX.utils.json_to_sheet(
          products.map((p) => ({
            Producto: p.name,
            Categoria: p.category,
            Precio: p.price,
            Stock: p.stock,
            Insumos_Vinculados: (p.recipe || [])
              .map((r) => {
                const sName =
                  supplies.find((s) => s.id === r.supplyId)?.name || r.supplyId;
                return `${r.qty}x ${sName}`;
              })
              .join(", "),
          }))
        ),
        "Menu"
      );

      XLSX.utils.book_append_sheet(
        wb,
        XLSX.utils.json_to_sheet(
          supplies.map((s) => {
            const m = computeSupplyPurchaseMetrics(s);
            return {
              Detalle: s.name,
              Tipo: s.type,
              "Unidades compradas": m.unitsBought,
              "Trae por unidad": m.qtyPerUnit,
              "Precio por unidad ($)": Number(m.unitPrice.toFixed(2)),
              "Precio total ($)": Number(m.totalPrice.toFixed(2)),
              "Costo por pieza ($)": Number(m.costPerPiece.toFixed(4)),
              "Total disponible": s.stock,
            };
          })
        ),
        "Inventario"
      );

      XLSX.utils.book_append_sheet(
        wb,
        XLSX.utils.json_to_sheet(
          supplyPurchases.map((rec) => ({
            Fecha: rec.date,
            Registrado: rec.recordedAt,
            Insumo: rec.supplyName,
            Tipo: rec.supplyType,
            "Unidades compradas": rec.unitsBought,
            "Trae por unidad": rec.qtyPerUnit,
            "Unidades/piezas": rec.totalPieces,
            "Precio por unidad ($)": Number((rec.unitPrice || 0).toFixed(2)),
            "Precio total ($)": Number((rec.totalPrice || 0).toFixed(2)),
            "Costo por pieza ($)": Number((rec.costPerPiece || 0).toFixed(4)),
            Tendencia: rec.priceTrend || "Primera compra",
            "Variacion precio ($)": Number((rec.priceDiff || 0).toFixed(2)),
            "Variacion (%)": Number((rec.pricePctChange || 0).toFixed(2)),
          }))
        ),
        "Compras_Insumos"
      );

      XLSX.utils.book_append_sheet(
        wb,
        XLSX.utils.json_to_sheet([
          {
            Concepto: "Ganancia (Ventas Reales Acumuladas)",
            Monto_USD: Number(accumulatedSalesGain.toFixed(2)),
          },
          {
            Concepto: "(-) Reinversión",
            Monto_USD: Number(totalReinvestmentValue.toFixed(2)),
          },
          {
            Concepto: "Real Ganado a la Fecha",
            Monto_USD: Number(realEarnedToDate.toFixed(2)),
          },
          {
            Concepto: "(-) Deudas Pendientes",
            Monto_USD: Number(totalPendingDebtsAndSalaries.toFixed(2)),
          },
          {
            Concepto: "Valor Real en Cuenta",
            Monto_USD: Number(realAccountValue.toFixed(2)),
          },
        ]),
        "Resumen_Inversion_Ganancias"
      );

      XLSX.utils.book_append_sheet(
        wb,
        XLSX.utils.json_to_sheet(
          cashClosures.map((c) => ({
            Fecha: c.date,
            Hora: c.recordedAt,
            Ventas_Registradas: c.salesCount,
            Vendido_Real_Neto: Number(getClosureRealSold(c).toFixed(2)),
            Efectivo_Vendido: Number((c.cashSold || 0).toFixed(2)),
            Tarjeta_Transferencia: Number((c.nonCashSold || 0).toFixed(2)),
            Fondo_Inicial: Number((c.openingCash || 0).toFixed(2)),
            Efectivo_Esperado: Number((c.expectedCash || 0).toFixed(2)),
            Dinero_Real_Caja: Number((c.countedCash || 0).toFixed(2)),
            Diferencia: Number((c.difference || 0).toFixed(2)),
            Nota: c.note || "",
          }))
        ),
        "Cierres_Caja"
      );

      const flatLogs = inventoryLogs.flatMap((log) =>
        log.items.map((it) => ({
          Fecha_Movimiento: log.date,
          Registrado: log.recordedAt,
          Vendedor: log.vendorName || "",
          Aprobado_Por: log.approvedBy || "Propietario",
          Insumo: it.name,
          Categoria: it.type,
          Stock_Anterior: it.previousStock,
          Stock_Actual_Aprobado: it.newStock,
          Diferencia: it.delta,
          Nota: log.note || "",
        }))
      );
      XLSX.utils.book_append_sheet(
        wb,
        XLSX.utils.json_to_sheet(flatLogs),
        "Historial_Inventario"
      );

      XLSX.utils.book_append_sheet(
        wb,
        XLSX.utils.json_to_sheet(
          sales.map((s, idx) => ({
            ID_Transaccion: formatSaleTxId(s, sales.length - idx),
            Fecha: s.date,
            Productos: s.items.map((i) => `${i.qty}x ${i.name}`).join(", "),
            Total: Number(s.total.toFixed(2)),
            Metodo_Pago: s.paymentMethod,
            Codigo_Transaccion: s.transactionCode || "",
            Cambio: Number(s.change.toFixed(2)),
            Observacion: s.observation || "",
            Estado_Observacion:
              s.observationStatus === "pending"
                ? "Pendiente revisión"
                : s.observationStatus === "approved"
                ? "Aprobada"
                : "",
          }))
        ),
        "Ventas"
      );

      XLSX.utils.book_append_sheet(
        wb,
        XLSX.utils.json_to_sheet(
          financial.otherDebts.map((d) => ({
            Tipo: d.type || "Otro",
            Concepto: d.concept,
            Fecha: d.date,
            Monto: Number((parseFloat(d.amount) || 0).toFixed(2)),
            Estado: d.paid ? "Pagada" : "Pendiente",
          }))
        ),
        "Pagos_Programados"
      );

      XLSX.writeFile(wb, "Minutas_el_Chele_Completo.xlsx");
    } catch (err) {
      console.error(err);
      showNotice(
        "No se pudo generar el archivo Excel. Verifica tu conexión e intenta de nuevo.",
        "error"
      );
    }
  };

  // --- CÁLCULOS FINANCIEROS EN TIEMPO REAL ---
  const totalSold = sales.reduce(
    (sum, s) => sum + (parseFloat(s.total) || 0),
    0
  );

  const closuresRealSoldSum = cashClosures.reduce(
    (sum, c) => sum + getClosureRealSold(c),
    0
  );

  const accumulatedSalesGain =
    cashClosures.length > 0 ? closuresRealSoldSum : totalSold;

  const totalInvestedInSupplies = supplies.reduce((sum, s) => {
    const m = computeSupplyPurchaseMetrics(s);
    return sum + m.totalPrice;
  }, 0);

  const totalReinvestments = financial.reinvestments.reduce(
    (sum, r) => sum + (parseFloat(r.amount) || 0),
    0
  );

  const totalReinvestmentValue =
    totalReinvestments > 0 ? totalReinvestments : totalInvestedInSupplies;

  const realEarnedToDate = accumulatedSalesGain - totalReinvestmentValue;

  const totalPendingSalaries = financial.employees
    .filter((e) => !e.paid)
    .reduce((sum, e) => sum + (parseFloat(e.salary) || 0), 0);

  const totalPendingDebts = financial.otherDebts
    .filter((d) => !d.paid)
    .reduce((sum, d) => sum + (parseFloat(d.amount) || 0), 0);

  const totalPendingDebtsAndSalaries = totalPendingSalaries + totalPendingDebts;

  const realAccountValue = realEarnedToDate - totalPendingDebtsAndSalaries;

  const availableProductCategories = Array.from(
    new Set([
      "Minutas",
      "Licuados",
      "Extras",
      ...products.map((p) => p.category).filter(Boolean),
    ])
  );

  const availableDebtTypes = Array.from(
    new Set([
      "Servicios",
      "Alquiler",
      "Proveedor",
      "Impuestos",
      "Otro",
      ...financial.otherDebts.map((d) => d.type).filter(Boolean),
    ])
  );

  const filteredProducts = products.filter((p) => {
    const matchesCat =
      selectedCategory === "Todos" || p.category === selectedCategory;
    const matchesSearch = p.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const previewUnits = Math.max(0, parseFloat(newSupplyUnitsBought) || 0);
  const previewQtyPerUnit = Math.max(1, parseFloat(newSupplyQtyPerUnit) || 1);
  const previewUnitPrice = Math.max(0, parseFloat(newSupplyUnitPrice) || 0);
  const previewTotalPieces = previewUnits * previewQtyPerUnit;
  const previewTotalCost = previewUnits * previewUnitPrice;
  const previewCostPerPiece =
    previewTotalPieces > 0 ? previewTotalCost / previewTotalPieces : 0;

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center text-slate-600 text-sm font-semibold">
        Cargando Minutas el Chele...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans pb-12">
      {/* ENCABEZADO PRINCIPAL */}
      <header className="bg-slate-900 text-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 font-black flex items-center justify-center text-lg shadow">
              🍧
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight leading-tight">
                  Minutas el Chele
                </h1>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    syncStatus === "Sincronizado" ||
                    syncStatus === "Actualizado"
                      ? "bg-emerald-950 text-emerald-300 border border-emerald-700"
                      : syncStatus === "Guardando..." ||
                        syncStatus === "Conectando..."
                      ? "bg-amber-950 text-amber-300 border border-amber-700"
                      : "bg-slate-800 text-slate-300 border border-slate-700"
                  }`}
                >
                  {syncStatus}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                POS, Control de Inventario e Insumos y Panel Financiero
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-1.5 bg-slate-800 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => handleTabClick("ventas")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                activeTab === "ventas"
                  ? "bg-amber-500 text-slate-950 shadow"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <ShoppingCart size={15} />
              <span>Ventas (POS)</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabClick("inventario")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition relative ${
                activeTab === "inventario"
                  ? "bg-amber-500 text-slate-950 shadow"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Package size={15} />
              <span>Inventario</span>
              {(pendingInvUpdates.length > 0 || needsInventoryCheck) && (
                <span className="px-1.5 py-0.2 rounded-full bg-red-500 text-white text-[10px] font-black">
                  {pendingInvUpdates.length + (needsInventoryCheck ? 1 : 0)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleTabClick("historial")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                activeTab === "historial"
                  ? "bg-amber-500 text-slate-950 shadow"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <History size={15} />
              <span>Historial ({sales.length})</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabClick("financiero")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                activeTab === "financiero"
                  ? "bg-emerald-500 text-slate-950 shadow"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Wallet size={15} />
              <span>Financiero</span>
              {!isOwnerUnlocked && <Lock size={12} className="text-amber-400" />}
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCashClosureModal}
              title="Realizar cierre de caja diario"
              className="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center gap-1.5 shadow"
            >
              <Calculator size={14} />
              <span>Cierre de Caja</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls"
              onChange={handleImportExcel}
              className="hidden"
            />
            <button
              type="button"
              onClick={() =>
                requestOwnerAction(() => fileInputRef.current?.click())
              }
              title="Importar Excel"
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 border border-slate-700"
            >
              <Upload size={14} />
              <span className="hidden sm:inline">Importar</span>
            </button>
            <button
              type="button"
              onClick={exportToExcel}
              title="Exportar reporte completo a Excel"
              className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Excel</span>
            </button>

            {isOwnerUnlocked ? (
              <button
                type="button"
                onClick={() => setIsOwnerUnlocked(false)}
                className="px-2.5 py-1.5 rounded-lg bg-emerald-950 border border-emerald-700 text-emerald-300 text-xs font-bold flex items-center gap-1"
                title="Bloquear modo propietario"
              >
                <Unlock size={13} />
                <span className="hidden md:inline">Dueño Activo</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => requestOwnerAction(() => {})}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-amber-400 text-xs font-bold flex items-center gap-1"
                title="Desbloquear modo propietario"
              >
                <Lock size={13} />
                <span className="hidden md:inline">Dueño</span>
              </button>
            )}
          </div>
        </div>

        {importFeedback && (
          <div className="bg-emerald-600 text-white text-xs font-semibold text-center py-1.5 px-4">
            {importFeedback}
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-5">
        {/* ============================================================
            PESTAÑA 1: VENTAS (POS)
            ============================================================ */}
        {activeTab === "ventas" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div
              className={`${
                cart.length > 0 ? "lg:col-span-7" : "lg:col-span-12"
              } space-y-4`}
            >
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {["Todos", ...availableProductCategories].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                        selectedCategory === cat
                          ? "bg-slate-900 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search
                    size={15}
                    className="absolute left-3 top-2.5 text-slate-400"
                  />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar producto..."
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  cart.length > 0
                    ? "xl:grid-cols-3"
                    : "md:grid-cols-3 xl:grid-cols-4"
                } gap-3.5`}
              >
                {filteredProducts.map((prod) => {
                  const inCart = cart.find((c) => c.id === prod.id);
                  const outOfStock = prod.stock <= 0;
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      disabled={outOfStock}
                      onClick={() => addToCart(prod)}
                      className={`text-left bg-white p-4 rounded-2xl border transition flex flex-col justify-between relative ${
                        inCart
                          ? "border-amber-500 ring-2 ring-amber-500/20 shadow-md"
                          : "border-slate-200 hover:border-amber-400 shadow-sm"
                      } ${outOfStock ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                      {inCart && (
                        <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center shadow">
                          {inCart.qty}
                        </span>
                      )}

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold uppercase">
                            {prod.category}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              outOfStock
                                ? "bg-red-100 text-red-700"
                                : prod.stock <= 10
                                ? "bg-amber-100 text-amber-800"
                                : "bg-emerald-100 text-emerald-800"
                            }`}
                          >
                            {outOfStock
                              ? "Agotado"
                              : `Disp: ${prod.stock}`}
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-slate-900 leading-snug">
                          {prod.name}
                        </h3>
                      </div>

                      <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-base font-black text-slate-900">
                          ${prod.price.toFixed(2)}
                        </span>
                        <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
                          + Agregar
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {cart.length > 0 && (
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
                  <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShoppingCart size={16} className="text-amber-400" />
                      <h2 className="font-bold text-sm">Orden de Venta</h2>
                    </div>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-xs text-slate-300 hover:text-red-400 font-semibold"
                    >
                      Vaciar
                    </button>
                  </div>

                  <div className="p-4 space-y-3 max-h-64 overflow-y-auto divide-y divide-slate-100">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => setSelectedCartItemId(item.id)}
                        className={`pt-2.5 first:pt-0 flex items-center justify-between gap-2 cursor-pointer rounded-lg px-2 py-1 ${
                          selectedCartItemId === item.id
                            ? "bg-amber-50/80"
                            : ""
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            ${item.price.toFixed(2)} c/u
                          </p>
                        </div>

                        <div
                          className="flex items-center gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, -1)}
                            className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-6 text-center text-xs font-extrabold">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, 1)}
                            className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-amber-100 flex items-center justify-center font-bold"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <div className="text-right pl-1">
                          <p className="text-xs font-black text-slate-900">
                            ${(item.price * item.qty).toFixed(2)}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFromCart(item.id);
                            }}
                            className="text-[10px] text-red-500 hover:underline"
                          >
                            Quitar
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-600 uppercase">
                        Total a Cobrar
                      </span>
                      <span className="text-2xl font-black text-slate-900">
                        ${cartTotal.toFixed(2)}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "Efectivo", icon: DollarSign },
                        { id: "Tarjeta", icon: CreditCard },
                        { id: "Transferencia", icon: ArrowRightLeft },
                      ].map((m) => {
                        const Icon = m.icon;
                        const active = paymentMethod === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setPaymentMethod(m.id)}
                            className={`py-2 px-2 rounded-xl text-xs font-bold border flex items-center justify-center gap-1 transition ${
                              active
                                ? "bg-slate-900 text-white border-slate-900"
                                : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                            }`}
                          >
                            <Icon size={13} />
                            <span>{m.id}</span>
                          </button>
                        );
                      })}
                    </div>

                    {paymentMethod === "Efectivo" ? (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <label className="text-xs font-bold text-slate-700">
                            Efectivo recibido ($):
                          </label>
                          <input
                            type="text"
                            value={cashReceived}
                            onChange={(e) => {
                              setCashReceived(e.target.value);
                              if (keypadMode === "cash") {
                                setKeypadBuffer(e.target.value);
                              }
                            }}
                            placeholder="0.00"
                            className="w-32 px-3 py-1.5 text-right font-extrabold text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-amber-500"
                          />
                        </div>
                        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200">
                          <span className="text-xs font-bold text-emerald-900">
                            Cambio a devolver:
                          </span>
                          <span className="text-base font-black text-emerald-700">
                            ${changeAmount.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Código / Referencia de Transacción (Opcional)
                        </label>
                        <input
                          type="text"
                          value={transactionCode}
                          onChange={(e) => setTransactionCode(e.target.value)}
                          placeholder="Ej. REF-94820"
                          className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={handleCompleteSale}
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow flex items-center justify-center gap-2 transition"
                    >
                      <CheckCircle2 size={17} />
                      <span>Completar Venta</span>
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      Teclado Rápido POS
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setKeypadMode("cash");
                          setKeypadBuffer(cashReceived);
                        }}
                        className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                          keypadMode === "cash"
                            ? "bg-amber-500 text-slate-950"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        Efectivo ($)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setKeypadMode("qty");
                          setKeypadBuffer("");
                        }}
                        className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                          keypadMode === "qty"
                            ? "bg-amber-500 text-slate-950"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        Cantidad
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-1.5">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0"].map(
                      (k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => handleKeypadPress(k)}
                          className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 font-extrabold text-sm text-slate-900"
                        >
                          {k}
                        </button>
                      )
                    )}
                    <button
                      type="button"
                      onClick={handleKeypadBackspace}
                      className="py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center"
                      title="Borrar dígito"
                    >
                      <Delete size={16} />
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                    {[1, 5, 10, 20].map((bill) => (
                      <button
                        key={bill}
                        type="button"
                        onClick={() => {
                          setPaymentMethod("Efectivo");
                          const next = (
                            (parseFloat(cashReceived) || 0) + bill
                          ).toFixed(2);
                          setCashReceived(next);
                          setKeypadBuffer(next);
                        }}
                        className="py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-extrabold"
                      >
                        +${bill}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleKeypadClear}
                    className="w-full py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-600"
                  >
                    Limpiar Teclado
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============================================================
            PESTAÑA 2: INVENTARIO
            ============================================================ */}
        {activeTab === "inventario" && (
          <div className="space-y-6">
            {needsInventoryCheck && (
              <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <AlertTriangle size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-red-950">
                      Cierre de caja realizado: es necesario hacer inventario
                    </h3>
                    <p className="text-xs text-red-800 mt-0.5">
                      {lastClosureInfo
                        ? `Último cierre (${lastClosureInfo.date} · ${lastClosureInfo.recordedAt}): Vendido real $${Number(
                            lastClosureInfo.totalSold
                          ).toFixed(2)} vs. Caja $${Number(
                            lastClosureInfo.countedCash
                          ).toFixed(2)} (Dif. $${Number(
                            lastClosureInfo.difference
                          ).toFixed(
                            2
                          )}). Realiza el conteo físico de tus insumos y productos.`
                        : "Realiza el conteo físico de tus insumos y productos para cuadrar existencias."}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={openVendorInventoryModal}
                    className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold"
                  >
                    Hacer Conteo Ahora
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNeedsInventoryCheck(false);
                      showNotice(
                        "Aviso de inventario marcado como revisado.",
                        "success"
                      );
                    }}
                    className="px-3 py-2 rounded-xl bg-white hover:bg-red-100 border border-red-300 text-red-900 text-xs font-bold"
                  >
                    Marcar Inventario Realizado
                  </button>
                </div>
              </div>
            )}

            {pendingInvUpdates.length > 0 && (
              <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-amber-950 font-extrabold text-sm">
                    <Clock size={17} className="text-amber-600" />
                    <span>
                      Actualizaciones de Inventario Pendientes de Aprobación (
                      {pendingInvUpdates.length})
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {pendingInvUpdates.map((pend) => (
                    <div
                      key={pend.id}
                      className="bg-white rounded-xl border border-amber-200 p-3.5 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-bold text-slate-900">
                            Vendedor: {pend.vendorName}
                          </span>
                          <span className="text-slate-500">
                            {pend.date} · {pend.recordedAt}
                          </span>
                        </div>
                        {pend.note && (
                          <p className="text-xs text-slate-600 italic mb-2">
                            "{pend.note}"
                          </p>
                        )}
                        <ul className="text-xs space-y-1 text-slate-700">
                          {pend.items.map((it) => (
                            <li key={it.supplyId}>
                              • <strong>{it.name}</strong>: {it.previousStock} →{" "}
                              <span className="font-extrabold text-amber-700">
                                {it.newStock}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() =>
                            requestOwnerAction(() =>
                              handleApprovePendingInvUpdate(pend)
                            )
                          }
                          className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1"
                        >
                          <Check size={14} />
                          <span>Aprobar y Aplicar</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            requestOwnerAction(() =>
                              handleRejectPendingInvUpdate(pend)
                            )
                          }
                          className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold"
                        >
                          Rechazar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setInvSuppliesOpen((prev) => !prev)}
                    className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center transition"
                    title={
                      invSuppliesOpen
                        ? "Ocultar tabla de Materiales e Insumos"
                        : "Desplegar tabla de Materiales e Insumos"
                    }
                  >
                    {invSuppliesOpen ? (
                      <ChevronUp size={17} />
                    ) : (
                      <ChevronDown size={17} />
                    )}
                  </button>
                  <div>
                    <h2 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                      <Layers size={18} className="text-amber-600" />
                      <span>Materiales e Insumos ({supplies.length})</span>
                    </h2>
                    <p className="text-xs text-slate-500">
                      Existencias físicas actuales disponibles para preparación
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setInvSuppliesOpen((prev) => !prev)}
                    className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1"
                  >
                    <span>{invSuppliesOpen ? "Ocultar" : "Desplegar"}</span>
                    {invSuppliesOpen ? (
                      <ChevronUp size={14} />
                    ) : (
                      <ChevronDown size={14} />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={openVendorInventoryModal}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5"
                  >
                    <ClipboardCheck size={15} />
                    <span>Conteo Rápido Vendedor</span>
                  </button>

                  <button
                    type="button"
                    onClick={openRegisterSupplyModal}
                    className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                  >
                    {isOwnerUnlocked ? (
                      <Unlock size={13} className="text-emerald-400" />
                    ) : (
                      <Lock size={13} className="text-amber-400" />
                    )}
                    <span>Registrar Insumo / Compra</span>
                  </button>
                </div>
              </div>

              {invSuppliesOpen && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase text-slate-500">
                      <tr>
                        <th className="py-3 px-4">Concepto</th>
                        <th className="py-3 px-4">Categoría</th>
                        <th className="py-3 px-4 text-right">
                          Total disponible
                        </th>
                        {isOwnerUnlocked && (
                          <th className="py-3 px-4 text-right">Acciones</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {supplies.map((sup) => (
                        <tr key={sup.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-bold text-slate-900">
                            {sup.name}
                          </td>
                          <td className="py-3 px-4">
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold text-[11px]">
                              {sup.type}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <span
                              className={`px-2.5 py-1 rounded-full font-extrabold ${
                                sup.stock <= 10
                                  ? "bg-amber-100 text-amber-900"
                                  : "bg-emerald-100 text-emerald-900"
                              }`}
                            >
                              {sup.stock} uds
                            </span>
                          </td>
                          {isOwnerUnlocked && (
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => openEditSupplyModal(sup)}
                                className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200"
                                title="Editar insumo y stock compartido"
                              >
                                <Pencil size={14} />
                              </button>
                              <button
                                type="button"
                                onClick={() => executeDeleteSupply(sup)}
                                className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 ml-1"
                                title="Eliminar insumo"
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <form
                onSubmit={handleCreateProduct}
                className="lg:col-span-5 bg-white rounded-2xl shadow-sm border border-slate-200 p-4 space-y-3"
              >
                <h3 className="font-extrabold text-sm text-slate-900">
                  Agregar Producto al Menú
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nombre del Producto
                  </label>
                  <input
                    type="text"
                    required
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="Ej. Minuta de Tamarindo"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Categoría
                    </label>
                    <input
                      type="text"
                      list="categorias-menu-existentes"
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      placeholder="Escribir o elegir..."
                      className="w-full px-2.5 py-2 text-xs border border-slate-300 rounded-xl bg-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Precio ($)
                    </label>
                    <input
                      type="number"
                      step="0.05"
                      min="0.05"
                      required
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(e.target.value)}
                      placeholder="1.50"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Stock Base
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={newProdStock}
                      onChange={(e) => setNewProdStock(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <label className="block text-xs font-bold text-slate-700">
                    Insumos que descuenta al venderse:
                  </label>
                  <div className="flex gap-1.5">
                    <select
                      value={newSelectedSupplyId}
                      onChange={(e) => setNewSelectedSupplyId(e.target.value)}
                      className="flex-1 px-2.5 py-1.5 text-xs border border-slate-300 rounded-xl bg-white"
                    >
                      {supplies.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min="1"
                      value={newSelectedSupplyQty}
                      onChange={(e) => setNewSelectedSupplyQty(e.target.value)}
                      className="w-16 px-2 py-1.5 text-xs border border-slate-300 rounded-xl text-center"
                    />
                    <button
                      type="button"
                      onClick={handleAddRecipeRowNew}
                      className="px-3 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-xs font-bold"
                    >
                      +
                    </button>
                  </div>

                  {newProdRecipe.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {newProdRecipe.map((r) => {
                        const sName =
                          supplies.find((s) => s.id === r.supplyId)?.name ||
                          r.supplyId;
                        return (
                          <span
                            key={r.supplyId}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-semibold text-amber-900"
                          >
                            {r.qty}x {sName}
                            <button
                              type="button"
                              onClick={() =>
                                setNewProdRecipe((prev) =>
                                  prev.filter((x) => x.supplyId !== r.supplyId)
                                )
                              }
                            >
                              ×
                            </button>
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow"
                >
                  Guardar Producto
                </button>
              </form>

              <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-200">
                  <h3 className="font-extrabold text-sm text-slate-900">
                    Productos del Menú y Disponibilidad Calculada
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase text-slate-500">
                      <tr>
                        <th className="py-2.5 px-3.5">Producto</th>
                        <th className="py-2.5 px-3">Insumos vinculados</th>
                        <th className="py-2.5 px-3 text-right">Precio</th>
                        <th className="py-2.5 px-3 text-right">Disp.</th>
                        <th className="py-2.5 px-3.5 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {products.map((prod) => (
                        <tr key={prod.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3.5">
                            <p className="font-bold text-slate-900">
                              {prod.name}
                            </p>
                            <span className="text-[10px] text-slate-500">
                              {prod.category}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-slate-600">
                            {prod.recipe && prod.recipe.length > 0
                              ? prod.recipe
                                  .map((r) => {
                                    const sName =
                                      supplies.find((s) => s.id === r.supplyId)
                                        ?.name || r.supplyId;
                                    return `${r.qty}x ${sName}`;
                                  })
                                  .join(", ")
                              : "Auto-vinculado a insumo/categoría"}
                          </td>
                          <td className="py-2.5 px-3 text-right font-bold">
                            ${prod.price.toFixed(2)}
                          </td>
                          <td className="py-2.5 px-3 text-right font-extrabold text-emerald-700">
                            {prod.stock}
                          </td>
                          <td className="py-2.5 px-3.5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => openEditProductModal(prod)}
                              className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200"
                              title="Editar producto"
                            >
                              <Pencil size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                requestOwnerAction(() =>
                                  executeDeleteProduct(prod)
                                )
                              }
                              className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 ml-1"
                              title="Eliminar producto"
                            >
                              <Trash2 size={13} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            PESTAÑA 3: HISTORIAL DE VENTAS (DESPLEGABLE + CORTE DIARIO)
            ============================================================ */}
        {activeTab === "historial" && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              {/* Encabezado desplegable sin acumulado */}
              <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setHistorialOpen((prev) => !prev)}
                  className="flex-1 flex items-center justify-between gap-3 text-left"
                  aria-expanded={historialOpen}
                >
                  <div>
                    <h2 className="font-extrabold text-base text-slate-900">
                      Historial de Ventas
                    </h2>
                    <p className="text-xs text-slate-500">
                      Registro de transacciones realizadas con observaciones del
                      vendedor y validación del propietario
                    </p>
                  </div>
                  <span className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 shrink-0">
                    <span>{historialOpen ? "Ocultar" : "Desplegar"}</span>
                    {historialOpen ? (
                      <ChevronUp size={14} />
                    ) : (
                      <ChevronDown size={14} />
                    )}
                  </span>
                </button>
              </div>

              {historialOpen && (
                <>
                  {ventasDelCorteActivo.length === 0 ? (
                    <div className="p-10 text-center text-xs text-slate-500">
                      No hay ventas registradas en el corte seleccionado (
                      {formatearRangoCorte(activeCorteKey)}).
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase text-slate-500">
                          <tr>
                            <th className="py-3 px-4">ID</th>
                            <th className="py-3 px-3">Fecha</th>
                            <th className="py-3 px-3">Productos</th>
                            <th className="py-3 px-3">Método</th>
                            <th className="py-3 px-3 text-right">Total</th>
                            <th className="py-3 px-3">Observación</th>
                            <th className="py-3 px-4 text-right">Acciones</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {ventasDelCorteActivo.map(({ sale, originalIdx }) => (
                            <tr key={sale.id} className="hover:bg-slate-50">
                              <td className="py-3 px-4 font-mono font-bold text-slate-900">
                                {formatSaleTxId(sale, sales.length - originalIdx)}
                              </td>
                              <td className="py-3 px-3 text-slate-600">
                                {sale.date}
                              </td>
                              <td className="py-3 px-3 font-medium text-slate-800">
                                {sale.items
                                  .map((i) => `${i.qty}x ${i.name}`)
                                  .join(", ")}
                              </td>
                              <td className="py-3 px-3">
                                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px]">
                                  {sale.paymentMethod}
                                </span>
                                {sale.transactionCode && (
                                  <span className="block text-[10px] text-slate-500 mt-0.5">
                                    Ref: {sale.transactionCode}
                                  </span>
                                )}
                              </td>
                              <td className="py-3 px-3 text-right font-black text-emerald-700">
                                ${Number(sale.total).toFixed(2)}
                              </td>
                              <td className="py-3 px-3 max-w-xs">
                                {sale.observation ? (
                                  <div className="space-y-1">
                                    <p className="text-slate-700 italic">
                                      "{sale.observation}"
                                    </p>
                                    <span
                                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                        sale.observationStatus === "approved"
                                          ? "bg-emerald-100 text-emerald-800"
                                          : "bg-amber-100 text-amber-800"
                                      }`}
                                    >
                                      {sale.observationStatus === "approved"
                                        ? "Validada por dueño"
                                        : "Pendiente validación"}
                                    </span>
                                  </div>
                                ) : (
                                  <span className="text-slate-400">
                                    Sin notas
                                  </span>
                                )}
                              </td>
                              <td className="py-3 px-4 text-right whitespace-nowrap space-x-1">
                                <button
                                  type="button"
                                  onClick={() => openSellerObsModal(sale)}
                                  className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-[11px]"
                                >
                                  + Nota
                                </button>

                                {sale.observation &&
                                  sale.observationStatus === "pending" && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        requestOwnerAction(() =>
                                          openReviewObsModal(sale)
                                        )
                                      }
                                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]"
                                    >
                                      Validar Nota
                                    </button>
                                  )}

                                {isOwnerUnlocked && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => openEditSaleModal(sale)}
                                      className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200"
                                      title="Editar venta"
                                    >
                                      <Pencil size={13} />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        deleteSaleAndRestoreStock(sale)
                                      }
                                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                                      title="Eliminar venta"
                                    >
                                      <Trash2 size={13} />
                                    </button>
                                  </>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Acumulado hasta abajo: solo del corte actual + selector de días anteriores */}
                  <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <label
                        htmlFor="selector-corte-ventas"
                        className="text-xs font-bold text-slate-700"
                      >
                        Corte:
                      </label>
                      <select
                        id="selector-corte-ventas"
                        value={activeCorteKey}
                        onChange={(e) => setSelectedCorteKey(e.target.value)}
                        className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-amber-500"
                      >
                        {cortesDisponibles.map((clave) => (
                          <option key={clave} value={clave}>
                            {formatearRangoCorte(clave)}
                            {clave === corteActualKey ? " (Actual)" : ""}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="text-right">
                      <span className="text-xs text-slate-500 block">
                        Acumulado del corte ({ventasDelCorteActivo.length}{" "}
                        {ventasDelCorteActivo.length === 1 ? "venta" : "ventas"})
                      </span>
                      <span className="text-lg font-black text-emerald-700">
                        ${acumuladoCorteActivo.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ============================================================
            PESTAÑA 4: FINANCIERO
            ============================================================ */}
        {activeTab === "financiero" && isOwnerUnlocked && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                    Resumen Real de Ganancias, Reinversión, Pagos y Deudas
                  </h2>
                  <p className="text-xs text-slate-500">
                    Ganancia real (Caja − Fondo Inicial), reinversión, real
                    ganado, deudas pendientes y valor real en cuenta
                  </p>
                </div>
                <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                  Cierres: {cashClosures.length} · Ventas: {sales.length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
                  <span className="block text-[11px] font-extrabold uppercase text-emerald-900">
                    Ganancia
                  </span>
                  <span className="block text-2xl font-black text-emerald-700 mt-1">
                    ${accumulatedSalesGain.toFixed(2)}
                  </span>
                  <span className="block text-[11px] text-emerald-800 mt-1">
                    Ventas reales (sin fondo inicial)
                  </span>
                </div>

                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
                  <span className="block text-[11px] font-extrabold uppercase text-amber-900">
                    (-) Reinversión
                  </span>
                  <span className="block text-2xl font-black text-amber-800 mt-1">
                    -${totalReinvestmentValue.toFixed(2)}
                  </span>
                  <span className="block text-[11px] text-amber-800 mt-1">
                    Inversión / gastos registrados
                  </span>
                </div>

                <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4">
                  <span className="block text-[11px] font-extrabold uppercase text-sky-900">
                    Real Ganado
                  </span>
                  <span
                    className={`block text-2xl font-black mt-1 ${
                      realEarnedToDate >= 0 ? "text-sky-700" : "text-rose-700"
                    }`}
                  >
                    ${realEarnedToDate.toFixed(2)}
                  </span>
                  <span className="block text-[11px] text-sky-800 mt-1">
                    Ganancia − Reinversión
                  </span>
                </div>

                <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4">
                  <span className="block text-[11px] font-extrabold uppercase text-rose-900">
                    (-) Deudas Pendientes
                  </span>
                  <span className="block text-2xl font-black text-rose-700 mt-1">
                    -${totalPendingDebtsAndSalaries.toFixed(2)}
                  </span>
                  <span className="block text-[11px] text-rose-800 mt-1">
                    Salarios y compromisos por pagar
                  </span>
                </div>

                <div className="rounded-2xl bg-slate-900 text-white p-4 shadow-md">
                  <span className="block text-[11px] font-extrabold uppercase text-amber-400">
                    Valor Real en Cuenta
                  </span>
                  <span
                    className={`block text-2xl font-black mt-1 ${
                      realAccountValue >= 0
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }`}
                  >
                    ${realAccountValue.toFixed(2)}
                  </span>
                  <span className="block text-[11px] text-slate-300 mt-1">
                    Real Ganado − Deudas Pendientes
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFinClosuresOpen((prev) => !prev)}
                    className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center transition"
                  >
                    {finClosuresOpen ? (
                      <ChevronUp size={17} />
                    ) : (
                      <ChevronDown size={17} />
                    )}
                  </button>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2">
                      <Calculator size={17} className="text-amber-600" />
                      <span>
                        Cierres de Caja Registrados ({cashClosures.length})
                      </span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      Lo vendido real es Dinero Real en Caja − Fondo Inicial.
                      Puedes editar cualquier cierre si hubo error.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openCashClosureModal}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold"
                >
                  + Nuevo Cierre de Caja
                </button>
              </div>

              {finClosuresOpen && (
                <div className="p-4">
                  {cashClosures.length === 0 ? (
                    <p className="text-xs text-slate-500 py-3 text-center">
                      Aún no hay cierres de caja registrados.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100 text-xs">
                      {cashClosures.map((c) => {
                        const cashVal = Number(c.cashSold || 0);
                        const nonCashVal = Number(c.nonCashSold || 0);
                        const openVal = Number(c.openingCash || 0);
                        const countedVal = Number(c.countedCash || 0);
                        const realSoldVal = getClosureRealSold(c);

                        return (
                          <div
                            key={c.id}
                            className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                          >
                            <div className="space-y-0.5">
                              <div>
                                <span className="font-bold text-slate-900">
                                  {c.date} ({c.recordedAt})
                                </span>
                                <span className="text-slate-600 ml-2">
                                  · Vendido real:{" "}
                                  <strong className="text-emerald-700">
                                    ${realSoldVal.toFixed(2)}
                                  </strong>{" "}
                                  (Efectivo:{" "}
                                  <strong>${cashVal.toFixed(2)}</strong> ·
                                  Tarjeta/transferencia:{" "}
                                  <strong>${nonCashVal.toFixed(2)}</strong>) ·
                                  En caja:{" "}
                                  <strong>${countedVal.toFixed(2)}</strong> ·
                                  Fondo inicial:{" "}
                                  <strong>${openVal.toFixed(2)}</strong>
                                </span>
                                {c.note && (
                                  <span className="text-slate-500 italic ml-2">
                                    — "{c.note}"
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <span
                                className={`px-2.5 py-0.5 rounded-full font-extrabold text-[11px] ${
                                  Math.abs(c.difference || 0) < 0.005
                                    ? "bg-emerald-100 text-emerald-800"
                                    : c.difference > 0
                                    ? "bg-amber-100 text-amber-800"
                                    : "bg-red-100 text-red-800"
                                }`}
                              >
                                {Math.abs(c.difference || 0) < 0.005
                                  ? "Cuadrado ($0.00)"
                                  : c.difference > 0
                                  ? `Sobrante +$${Number(c.difference).toFixed(
                                      2
                                    )}`
                                  : `Faltante -$${Math.abs(
                                      c.difference
                                    ).toFixed(2)}`}
                              </span>

                              <button
                                type="button"
                                onClick={() => openEditClosureModal(c)}
                                className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200"
                                title="Editar cierre de caja"
                              >
                                <Pencil size={13} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-slate-900">
                    Reinversiones y Gastos Operativos
                  </h3>
                  <span className="text-xs font-extrabold text-amber-700">
                    Total: ${totalReinvestmentValue.toFixed(2)}
                  </span>
                </div>

                <form
                  onSubmit={handleAddReinvestment}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2"
                >
                  <input
                    type="text"
                    required
                    value={reinvConcept}
                    onChange={(e) => setReinvConcept(e.target.value)}
                    placeholder="Concepto..."
                    className="sm:col-span-5 px-3 py-1.5 text-xs border border-slate-300 rounded-xl"
                  />
                  <input
                    type="date"
                    value={reinvDate}
                    onChange={(e) => setReinvDate(e.target.value)}
                    className="sm:col-span-4 px-2 py-1.5 text-xs border border-slate-300 rounded-xl"
                  />
                  <div className="sm:col-span-3 flex gap-1">
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      required
                      value={reinvAmount}
                      onChange={(e) => setReinvAmount(e.target.value)}
                      placeholder="$0.00"
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-xl"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
                    >
                      +
                    </button>
                  </div>
                </form>

                <div className="divide-y divide-slate-100 text-xs max-h-56 overflow-y-auto">
                  {financial.reinvestments.length === 0 ? (
                    <p className="text-xs text-slate-500 py-3">
                      Aún no hay reinversiones ni gastos operativos registrados.
                    </p>
                  ) : (
                    financial.reinvestments.map((r) =>
                      editingReinvId === r.id ? (
                        <form
                          key={r.id}
                          onSubmit={handleSaveEditedReinvestment}
                          className="py-2.5 space-y-2 bg-slate-50 px-2 rounded-xl my-1"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5">
                            <input
                              type="text"
                              required
                              value={editReinvConcept}
                              onChange={(e) =>
                                setEditReinvConcept(e.target.value)
                              }
                              className="sm:col-span-6 px-2.5 py-1 text-xs border border-slate-300 rounded-lg bg-white"
                            />
                            <input
                              type="date"
                              value={editReinvDate}
                              onChange={(e) => setEditReinvDate(e.target.value)}
                              className="sm:col-span-3 px-2 py-1 text-xs border border-slate-300 rounded-lg bg-white"
                            />
                            <input
                              type="number"
                              step="0.01"
                              min="0.01"
                              required
                              value={editReinvAmount}
                              onChange={(e) =>
                                setEditReinvAmount(e.target.value)
                              }
                              className="sm:col-span-3 px-2 py-1 text-xs border border-slate-300 rounded-lg bg-white"
                            />
                          </div>
                          <div className="flex justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditingReinvId(null)}
                              className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-[11px] font-semibold"
                            >
                              Cancelar
                            </button>
                            <button
                              type="submit"
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold"
                            >
                              Guardar
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div
                          key={r.id}
                          className="py-2 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-slate-800 truncate">
                              {r.concept}
                            </p>
                            <span className="text-[11px] text-slate-500">
                              {r.date}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-extrabold text-red-600">
                              -${Number(r.amount).toFixed(2)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleStartEditReinvestment(r)}
                              className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                            >
                              <Pencil size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteReinvestment(r)}
                              className="p-1 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-700"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      )
                    )
                  )}
                </div>
              </div>

              <div className="space-y-5">
                <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
                  <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                    <Users size={16} className="text-amber-600" />
                    <span>Salarios de Empleados</span>
                  </h3>

                  <form
                    onSubmit={handleAddEmployee}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2"
                  >
                    <input
                      type="text"
                      required
                      value={empName}
                      onChange={(e) => setEmpName(e.target.value)}
                      placeholder="Nombre del colaborador"
                      className="sm:col-span-5 px-3 py-1.5 text-xs border border-slate-300 rounded-xl"
                    />
                    <input
                      type="date"
                      value={empNextDate}
                      onChange={(e) => setEmpNextDate(e.target.value)}
                      className="sm:col-span-4 px-2 py-1.5 text-xs border border-slate-300 rounded-xl"
                    />
                    <div className="sm:col-span-3 flex gap-1">
                      <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        required
                        value={empSalary}
                        onChange={(e) => setEmpSalary(e.target.value)}
                        placeholder="$0.00"
                        className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-xl"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
                      >
                        +
                      </button>
                    </div>
                  </form>

                  {financial.employees.length === 0 ? (
                    <p className="text-xs text-slate-500 py-2">
                      Aún no hay colaboradores registrados.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100 text-xs">
                      {financial.employees.map((emp) => (
                        <div
                          key={emp.id}
                          className="py-2 flex items-center justify-between gap-2"
                        >
                          <div>
                            <p className="font-bold text-slate-900">
                              {emp.name}
                            </p>
                            <span className="text-[11px] text-slate-500">
                              Próximo pago: {emp.nextPaymentDate}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold">
                              ${Number(emp.salary).toFixed(2)}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleEmployeePaid(emp.id)}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                emp.paid
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {emp.paid ? "Pagado" : "Pendiente"}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteEmployee(emp)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
                  <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                    <Calendar size={16} className="text-amber-600" />
                    <span>Otros Pagos Programados y Deudas</span>
                  </h3>

                  <form
                    onSubmit={handleAddDebt}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2"
                  >
                    <input
                      type="text"
                      list="tipos-deuda-existentes"
                      value={debtType}
                      onChange={(e) => setDebtType(e.target.value)}
                      placeholder="Tipo"
                      className="sm:col-span-3 px-2.5 py-1.5 text-xs border border-slate-300 rounded-xl"
                    />
                    <input
                      type="text"
                      required
                      value={debtConcept}
                      onChange={(e) => setDebtConcept(e.target.value)}
                      placeholder="Concepto..."
                      className="sm:col-span-4 px-2.5 py-1.5 text-xs border border-slate-300 rounded-xl"
                    />
                    <input
                      type="date"
                      value={debtDate}
                      onChange={(e) => setDebtDate(e.target.value)}
                      className="sm:col-span-3 px-2 py-1.5 text-xs border border-slate-300 rounded-xl"
                    />
                    <div className="sm:col-span-2 flex gap-1">
                      <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        required
                        value={debtAmount}
                        onChange={(e) => setDebtAmount(e.target.value)}
                        placeholder="$0"
                        className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded-xl"
                      />
                      <button
                        type="submit"
                        className="px-2.5 py-1.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
                      >
                        +
                      </button>
                    </div>
                  </form>

                  <div className="divide-y divide-slate-100 text-xs">
                    {financial.otherDebts.map((d) => (
                      <div
                        key={d.id}
                        className="py-2 flex items-center justify-between gap-2"
                      >
                        <div>
                          <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 mr-1.5">
                            {d.type}
                          </span>
                          <span className="font-bold text-slate-900">
                            {d.concept}
                          </span>
                          <span className="block text-[11px] text-slate-500">
                            Vence: {d.date}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold">
                            ${Number(d.amount).toFixed(2)}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleDebtPaid(d.id)}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              d.paid
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {d.paid ? "Pagada" : "Pendiente"}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteDebt(d)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFinSuppliesCostsOpen((prev) => !prev)}
                    className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center transition"
                  >
                    {finSuppliesCostsOpen ? (
                      <ChevronUp size={17} />
                    ) : (
                      <ChevronDown size={17} />
                    )}
                  </button>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                      Materiales e Insumos (Costos y Compras) ({supplies.length})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Inversión en insumos: ${totalInvestedInSupplies.toFixed(2)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openRegisterSupplyModal}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center gap-1.5"
                >
                  <Plus size={14} />
                  <span>Registrar Insumo / Compra</span>
                </button>
              </div>

              {finSuppliesCostsOpen && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase text-slate-500">
                      <tr>
                        <th className="py-3 px-4">Insumo</th>
                        <th className="py-3 px-3">Tipo</th>
                        <th className="py-3 px-3 text-right">Unid. Compradas</th>
                        <th className="py-3 px-3 text-right">Trae / Unid.</th>
                        <th className="py-3 px-3 text-right">Precio / Unid.</th>
                        <th className="py-3 px-3 text-right">Costo / Pieza</th>
                        <th className="py-3 px-3 text-right">Inversión Total</th>
                        <th className="py-3 px-4 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {supplies.map((s) => {
                        const m = computeSupplyPurchaseMetrics(s);
                        return (
                          <tr key={s.id} className="hover:bg-slate-50">
                            <td className="py-2.5 px-4 font-bold text-slate-900">
                              {s.name}
                            </td>
                            <td className="py-2.5 px-3 text-slate-600">
                              {s.type}
                            </td>
                            <td className="py-2.5 px-3 text-right">
                              {m.unitsBought}
                            </td>
                            <td className="py-2.5 px-3 text-right">
                              {m.qtyPerUnit}
                            </td>
                            <td className="py-2.5 px-3 text-right">
                              ${m.unitPrice.toFixed(2)}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono text-slate-700">
                              ${m.costPerPiece.toFixed(4)}
                            </td>
                            <td className="py-2.5 px-3 text-right font-extrabold text-amber-800">
                              ${m.totalPrice.toFixed(2)}
                            </td>
                            <td className="py-2.5 px-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => openEditSupplyModal(s)}
                                className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200"
                              >
                                <Pencil size={13} />
                              </button>
                              <button
                                type="button"
                                onClick={() => executeDeleteSupply(s)}
                                className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 ml-1"
                              >
                                <Trash2 size={13} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {supplyPurchases.length > 0 && (
                <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-extrabold uppercase text-slate-600">
                      Historial de Compras de Insumos ({supplyPurchases.length})
                    </h4>
                    <button
                      type="button"
                      onClick={() => setFinPurchaseHistoryOpen((prev) => !prev)}
                      className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-[11px] font-bold flex items-center gap-1 transition"
                    >
                      <span>
                        {finPurchaseHistoryOpen ? "Ocultar" : "Desplegar"}
                      </span>
                      {finPurchaseHistoryOpen ? (
                        <ChevronUp size={13} />
                      ) : (
                        <ChevronDown size={13} />
                      )}
                    </button>
                  </div>

                  {finPurchaseHistoryOpen && (
                    <div className="divide-y divide-slate-200 text-xs pt-1">
                      {supplyPurchases.map((rec) => (
                        <div
                          key={rec.id}
                          className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                        >
                          <div>
                            <span className="font-bold text-slate-900">
                              {rec.supplyName}
                            </span>{" "}
                            <span className="text-slate-500">
                              ({rec.date} · {rec.unitsBought} paq ×{" "}
                              {rec.qtyPerUnit} = +{rec.totalPieces} piezas por $
                              {Number(rec.totalPrice).toFixed(2)})
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1 ${
                                rec.priceTrend === "Subió"
                                  ? "bg-red-100 text-red-700"
                                  : rec.priceTrend === "Bajó"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-slate-200 text-slate-700"
                              }`}
                            >
                              {rec.priceTrend === "Subió" && (
                                <TrendingUp size={12} />
                              )}
                              {rec.priceTrend === "Bajó" && (
                                <TrendingDown size={12} />
                              )}
                              {rec.priceTrend}
                            </span>

                            <button
                              type="button"
                              onClick={() => openEditPurchaseModal(rec)}
                              className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200"
                            >
                              <Pencil size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePurchaseRecord(rec)}
                              className="p-1.5 rounded-lg text-red-600 hover:bg-red-100"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <datalist id="categorias-menu-existentes">
        {availableProductCategories.map((cat) => (
          <option key={cat} value={cat} />
        ))}
      </datalist>

      <datalist id="tipos-deuda-existentes">
        {availableDebtTypes.map((tp) => (
          <option key={tp} value={tp} />
        ))}
      </datalist>

      {/* MODAL CIERRE DE CAJA DIARIO (NUEVO) */}
      {cashClosureModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Calculator size={18} className="text-amber-600" />
                <h3 className="font-extrabold text-base text-slate-900">
                  Cierre de Caja Diario
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCashClosureModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveCashClosure} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Fecha de Cierre
                  </label>
                  <input
                    type="date"
                    value={closureDate}
                    onChange={(e) => setClosureDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Contar desde las (Opcional)
                  </label>
                  <input
                    type="time"
                    value={closureStartTime}
                    onChange={(e) => setClosureStartTime(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-600">
                    Ventas registradas ({closureSalesSource.length}):
                  </span>
                  <strong className="text-slate-900">
                    ${closureTotalSold.toFixed(2)}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Ventas en efectivo:</span>
                  <strong className="text-emerald-700">
                    ${closureCashSold.toFixed(2)}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">
                    Tarjeta / Transferencia:
                  </span>
                  <strong className="text-slate-700">
                    ${closureNonCashSold.toFixed(2)}
                  </strong>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Fondo Inicial Caja ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={openingCashInput}
                    onChange={(e) => setOpeningCashInput(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Dinero Real en Caja ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={countedCashInput}
                    onChange={(e) => setCountedCashInput(e.target.value)}
                    placeholder="0.00"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-extrabold"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                <div className="flex justify-between">
                  <span className="font-bold text-amber-950">
                    Vendido Real (Caja − Fondo Inicial):
                  </span>
                  <strong className="text-emerald-700">
                    ${(Math.max(0, countedCashNum - openingCashNum) + closureNonCashSold).toFixed(2)}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-amber-950">
                    Efectivo Esperado en Caja:
                  </span>
                  <strong className="text-amber-950">
                    ${expectedCashInBox.toFixed(2)}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-amber-950">
                    Diferencia (Real − Esperado):
                  </span>
                  <strong
                    className={
                      Math.abs(cashDifference) < 0.005
                        ? "text-emerald-700"
                        : cashDifference > 0
                        ? "text-amber-800"
                        : "text-red-700"
                    }
                  >
                    {cashDifference >= 0 ? "+" : "-"}$
                    {Math.abs(cashDifference).toFixed(2)}
                  </strong>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Observación del Cierre (Opcional)
                </label>
                <input
                  type="text"
                  value={closureNoteInput}
                  onChange={(e) => setClosureNoteInput(e.target.value)}
                  placeholder="Ej. Cuadre completo del turno..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCashClosureModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
                >
                  Guardar Cierre e Ir a Inventario
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDITAR CIERRE DE CAJA REGISTRADO */}
      {editingClosure && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Pencil size={17} className="text-amber-600" />
                <h3 className="font-extrabold text-base text-slate-900">
                  Editar Cierre de Caja
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingClosure(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSaveEditedClosure}
              className="space-y-3 text-xs"
            >
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Fecha
                  </label>
                  <input
                    type="text"
                    required
                    value={editClosureDate}
                    onChange={(e) => setEditClosureDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Fondo Inicial ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={editClosureOpeningCash}
                    onChange={(e) => setEditClosureOpeningCash(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Dinero Real en Caja ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={editClosureCountedCash}
                    onChange={(e) => setEditClosureCountedCash(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-extrabold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Vendido Registrado ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={editClosureTotalSold}
                    onChange={(e) => setEditClosureTotalSold(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Efectivo ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={editClosureCashSold}
                    onChange={(e) => setEditClosureCashSold(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Tarjeta / Transferencia ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={editClosureNonCashSold}
                    onChange={(e) => setEditClosureNonCashSold(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between text-xs">
                <span>Vendido real (Caja − Fondo):</span>
                <strong className="text-emerald-700">
                  $
                  {Math.max(
                    0,
                    (parseFloat(editClosureCountedCash) || 0) -
                      (parseFloat(editClosureOpeningCash) || 0)
                  ).toFixed(2)}
                </strong>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Nota
                </label>
                <input
                  type="text"
                  value={editClosureNote}
                  onChange={(e) => setEditClosureNote(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingClosure(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* NOTIFICACIÓN EN PANTALLA */}
      {statusMessage && (
        <div
          className={`fixed bottom-4 right-4 z-50 max-w-sm px-4 py-3 rounded-xl shadow-lg border text-xs font-bold flex items-center justify-between gap-3 ${
            statusMessage.tone === "error"
              ? "bg-red-50 border-red-300 text-red-900"
              : statusMessage.tone === "success"
              ? "bg-emerald-50 border-emerald-300 text-emerald-900"
              : "bg-slate-900 border-slate-700 text-white"
          }`}
        >
          <span>{statusMessage.text}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="opacity-70 hover:opacity-100"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* MODAL DE CONFIRMACIÓN PERSONALIZADO */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-sm w-full p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              {confirmDialog.title}
            </h3>
            <p className="text-sm text-slate-600">{confirmDialog.message}</p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={confirmDialog.onConfirm}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL PARA REGISTRAR INSUMO / COMPRA */}
      {supplyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-base text-slate-900">
                Registrar Insumo / Compra
              </h3>
              <button
                type="button"
                onClick={() => setSupplyModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSaveSupplyPurchase}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Seleccionar Insumo Existente o Nuevo
                </label>
                <select
                  value={supplyTargetId}
                  onChange={(e) => handleSelectSupplyTarget(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white"
                >
                  <option value="NEW">+ Crear Nuevo Material o Insumo</option>
                  {supplies.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} (Stock actual: {s.stock})
                    </option>
                  ))}
                </select>
              </div>

              {supplyTargetId === "NEW" && (
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">
                      Nombre del Nuevo Insumo
                    </label>
                    <input
                      type="text"
                      required
                      value={newSupplyName}
                      onChange={(e) => setNewSupplyName(e.target.value)}
                      placeholder="Ej. Cucharas biodegradables"
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Categoría
                    </label>
                    <select
                      value={newSupplyType}
                      onChange={(e) => setNewSupplyType(e.target.value)}
                      className="w-full px-2 py-2 border border-slate-300 rounded-xl bg-white"
                    >
                      <option value="Minutas">Minutas</option>
                      <option value="Licuados">Licuados</option>
                      <option value="General">General</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Paquetes / Unid.
                  </label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    required
                    value={newSupplyUnitsBought}
                    onChange={(e) => setNewSupplyUnitsBought(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Trae por paq.
                  </label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    required
                    value={newSupplyQtyPerUnit}
                    onChange={(e) => setNewSupplyQtyPerUnit(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Precio / paq ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={newSupplyUnitPrice}
                    onChange={(e) => setNewSupplyUnitPrice(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Fecha de Compra
                </label>
                <input
                  type="date"
                  value={newSupplyDate}
                  onChange={(e) => setNewSupplyDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap justify-between gap-2 text-xs">
                <span>
                  Piezas a sumar:{" "}
                  <strong className="text-emerald-700">
                    +{previewTotalPieces} uds
                  </strong>
                </span>
                <span>
                  Costo/pieza:{" "}
                  <strong>${previewCostPerPiece.toFixed(4)}</strong>
                </span>
                <span>
                  Total compra:{" "}
                  <strong className="text-amber-800">
                    ${previewTotalCost.toFixed(2)}
                  </strong>
                </span>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSupplyModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold"
                >
                  Registrar Compra
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL PARA EDITAR COMPRA REGISTRADA EN EL HISTORIAL DE INSUMOS */}
      {editingPurchase && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-extrabold text-base text-slate-900">
                  Corregir Compra de Insumo
                </h3>
                <p className="text-xs text-slate-500">
                  {editingPurchase.supplyName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingPurchase(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSaveEditedPurchase}
              className="space-y-3 text-xs"
            >
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Paquetes / Unid.
                  </label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    required
                    value={editPurUnitsBought}
                    onChange={(e) => setEditPurUnitsBought(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Trae por paq.
                  </label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    required
                    value={editPurQtyPerUnit}
                    onChange={(e) => setEditPurQtyPerUnit(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Precio / paq ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={editPurUnitPrice}
                    onChange={(e) => setEditPurUnitPrice(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Fecha de Compra
                </label>
                <input
                  type="date"
                  value={editPurDate}
                  onChange={(e) => setEditPurDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between text-xs">
                <span>
                  Nuevo total piezas:{" "}
                  <strong>
                    {Math.max(0, parseFloat(editPurUnitsBought) || 0) *
                      Math.max(1, parseFloat(editPurQtyPerUnit) || 1)}{" "}
                    uds
                  </strong>
                </span>
                <span>
                  Nuevo total:{" "}
                  <strong className="text-amber-800">
                    $
                    {(
                      Math.max(0, parseFloat(editPurUnitsBought) || 0) *
                      Math.max(0, parseFloat(editPurUnitPrice) || 0)
                    ).toFixed(2)}
                  </strong>
                </span>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingPurchase(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
                >
                  Guardar Corrección
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL PARA EDITAR MATERIAL O INSUMO EN INVENTARIO */}
      {editingSupply && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-base text-slate-900">
                Editar Material o Insumo
              </h3>
              <button
                type="button"
                onClick={() => setEditingSupply(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSaveEditedSupply}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Concepto / Nombre del Insumo
                </label>
                <input
                  type="text"
                  required
                  value={editSupplyName}
                  onChange={(e) => setEditSupplyName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Categoría
                  </label>
                  <select
                    value={editSupplyType}
                    onChange={(e) => setEditSupplyType(e.target.value)}
                    className="w-full px-2.5 py-2 border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="Minutas">Minutas</option>
                    <option value="Licuados">Licuados</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Total Disponible (uds)
                  </label>
                  <input
                    type="number"
                    step="1"
                    min="0"
                    required
                    value={editSupplyStock}
                    onChange={(e) => setEditSupplyStock(e.target.value)}
                    className="w-full px-3 py-2 font-extrabold border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingSupply(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL CONTRASEÑA DEL PROPIETARIO */}
      {passwordModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-sm w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-900 font-extrabold text-base">
                <ShieldCheck size={20} className="text-amber-500" />
                <span>Acceso Propietario</span>
              </div>
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-xs text-slate-600">
              Ingresa la contraseña de propietario para continuar.
            </p>
            <form onSubmit={handlePasswordSubmit} className="space-y-3">
              <input
                type="password"
                autoFocus
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Contraseña..."
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-amber-500"
              />
              {passwordError && (
                <p className="text-xs font-bold text-red-600">{passwordError}</p>
              )}
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setPasswordModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
                >
                  Desbloquear
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL CONTEO RÁPIDO DE INVENTARIO POR VENDEDOR */}
      {updateInvModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-base text-slate-900">
                Conteo Físico de Inventario (Vendedor)
              </h3>
              <button
                type="button"
                onClick={() => setUpdateInvModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSubmitVendorInventoryUpdate}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Nombre del Vendedor
                </label>
                <input
                  type="text"
                  required
                  value={invVendorName}
                  onChange={(e) => setInvVendorName(e.target.value)}
                  placeholder="Tu nombre..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 border border-slate-200 rounded-xl p-2">
                {supplies.map((s) => (
                  <div
                    key={s.id}
                    className="py-2 px-2 flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{s.name}</p>
                      <span className="text-[11px] text-slate-500">
                        Sistema: {s.stock} uds
                      </span>
                    </div>
                    <input
                      type="number"
                      min="0"
                      value={invDraftInputs[s.id] ?? s.stock}
                      onChange={(e) =>
                        setInvDraftInputs((prev) => ({
                          ...prev,
                          [s.id]: e.target.value,
                        }))
                      }
                      className="w-24 px-2.5 py-1.5 text-right font-bold border border-slate-300 rounded-lg"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Observación (Opcional)
                </label>
                <input
                  type="text"
                  value={invUpdateNote}
                  onChange={(e) => setInvUpdateNote(e.target.value)}
                  placeholder="Ej. Conteo al cierre de turno..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setUpdateInvModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-extrabold"
                >
                  Enviar a Aprobación
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDITAR PRODUCTO */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-base text-slate-900">
                Editar Producto del Menú
              </h3>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSaveEditedProduct}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Nombre
                </label>
                <input
                  type="text"
                  required
                  value={editProdName}
                  onChange={(e) => setEditProdName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Categoría
                  </label>
                  <input
                    type="text"
                    list="categorias-menu-existentes"
                    value={editProdCategory}
                    onChange={(e) => setEditProdCategory(e.target.value)}
                    className="w-full px-2 py-2 border border-slate-300 rounded-xl bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Precio ($)
                  </label>
                  <input
                    type="number"
                    step="0.05"
                    min="0.05"
                    required
                    value={editProdPrice}
                    onChange={(e) => setEditProdPrice(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Stock Base
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={editProdStock}
                    onChange={(e) => setEditProdStock(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="block font-bold text-slate-700">
                  Insumos vinculados:
                </label>
                <div className="flex gap-1.5">
                  <select
                    value={editSelectedSupplyId}
                    onChange={(e) => setEditSelectedSupplyId(e.target.value)}
                    className="flex-1 px-2.5 py-1.5 border border-slate-300 rounded-xl bg-white"
                  >
                    {supplies.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min="1"
                    value={editSelectedSupplyQty}
                    onChange={(e) => setEditSelectedSupplyQty(e.target.value)}
                    className="w-16 px-2 py-1.5 border border-slate-300 rounded-xl text-center"
                  />
                  <button
                    type="button"
                    onClick={handleAddRecipeRowEdit}
                    className="px-3 py-1.5 rounded-xl bg-slate-200 font-bold"
                  >
                    +
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {editProdRecipe.map((r) => {
                    const sName =
                      supplies.find((s) => s.id === r.supplyId)?.name ||
                      r.supplyId;
                    return (
                      <span
                        key={r.supplyId}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-semibold"
                      >
                        {r.qty}x {sName}
                        <button
                          type="button"
                          onClick={() =>
                            setEditProdRecipe((prev) =>
                              prev.filter((x) => x.supplyId !== r.supplyId)
                            )
                          }
                        >
                          ×
                        </button>
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDITAR VENTA (DUEÑO) */}
      {editingSale && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-base text-slate-900">
                Editar Venta {editingSale.saleTxId}
              </h3>
              <button
                type="button"
                onClick={() => setEditingSale(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSaveEditedSale}
              className="space-y-3 text-xs"
            >
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {editSaleItems.map((it, idx) => (
                  <div
                    key={it.id}
                    className="flex items-center justify-between gap-2 bg-slate-50 p-2 rounded-xl"
                  >
                    <span className="font-bold text-slate-800 flex-1 truncate">
                      {it.name}
                    </span>
                    <input
                      type="number"
                      min="0"
                      value={it.qty}
                      onChange={(e) => {
                        const val = Math.max(
                          0,
                          parseInt(e.target.value, 10) || 0
                        );
                        setEditSaleItems((prev) =>
                          prev.map((row, i) =>
                            i === idx ? { ...row, qty: val } : row
                          )
                        );
                      }}
                      className="w-16 px-2 py-1 text-center font-bold border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Método de Pago
                  </label>
                  <select
                    value={editSaleMethod}
                    onChange={(e) => setEditSaleMethod(e.target.value)}
                    className="w-full px-2.5 py-2 border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="Efectivo">Efectivo</option>
                    <option value="Tarjeta">Tarjeta</option>
                    <option value="Transferencia">Transferencia</option>
                  </select>
                </div>
                {editSaleMethod === "Efectivo" ? (
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Efectivo Recibido ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={editSaleCash}
                      onChange={(e) => setEditSaleCash(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Referencia
                    </label>
                    <input
                      type="text"
                      value={editSaleTxCode}
                      onChange={(e) => setEditSaleTxCode(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingSale(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL OBSERVACIÓN DE VENDEDOR */}
      {obsSaleTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-sm w-full p-6 space-y-4">
            <h3 className="font-extrabold text-base text-slate-900">
              Observación sobre Venta {obsSaleTarget.saleTxId}
            </h3>
            <form
              onSubmit={handleSaveSellerObservation}
              className="space-y-3 text-xs"
            >
              <textarea
                rows={3}
                required
                value={obsTextInput}
                onChange={(e) => setObsTextInput(e.target.value)}
                placeholder="Describe cualquier corrección o incidencia con esta venta..."
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-amber-500"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setObsSaleTarget(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-extrabold"
                >
                  Guardar Nota
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL VALIDACIÓN DE OBSERVACIÓN POR DUEÑO */}
      {reviewObsSaleTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-sm w-full p-6 space-y-4">
            <h3 className="font-extrabold text-base text-slate-900">
              Validar Observación ({reviewObsSaleTarget.saleTxId})
            </h3>
            <form
              onSubmit={handleApproveSellerObservation}
              className="space-y-3 text-xs"
            >
              <textarea
                rows={3}
                required
                value={reviewObsTextInput}
                onChange={(e) => setReviewObsTextInput(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReviewObsSaleTarget(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold"
                >
                  Aprobar Observación
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}