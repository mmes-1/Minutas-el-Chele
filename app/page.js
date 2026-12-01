"use client";
import React, { useState, useEffect, useRef } from "react";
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
  EyeOff,
  ClipboardCheck,
  Calendar,
  Target,
  Pencil,
  X,
  Layers,
  Lightbulb,
  Check,
  Clock,
  UserCheck,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  Minus as MinusIcon,
} from "lucide-react";

const OWNER_PASSWORD = "Negocio2026";

const BASE_CATEGORIES = ["Minutas", "Licuados"];

const DEBT_TYPES = [
  "Préstamo",
  "Interés",
  "Tarjeta / Plazo",
  "Proveedor",
  "Servicio",
  "Otro",
];

const INITIAL_MENU = [
  {
    id: 1,
    name: "Ceviminuta",
    category: "Minutas",
    price: 5.0,
    stock: 400,
    description:
      "Minuta de limon, sal, chile, chamoy, salsa negra, tajin, alguashte, nachos, mango o pepino, chimol, camarones",
    recipe: [],
  },
  {
    id: 2,
    name: "Limon y fruta",
    category: "Minutas",
    price: 3.0,
    stock: 400,
    description:
      "Minuta de limon, sal, chile, chamoy, salsa negra, tajin, alguashte, nachos, mango o pepino",
    recipe: [],
  },
  {
    id: 3,
    name: "Tadicional con gomitas",
    category: "Minutas",
    price: 3.0,
    stock: 400,
    description:
      "Minuta de Jarabes de tu elección, leche condensada, gomitas y pixie",
    recipe: [],
  },
  {
    id: 4,
    name: "Tadicional con fruta",
    category: "Minutas",
    price: 2.0,
    stock: 400,
    description:
      "Minuta de Jarabes de tu elección con fruta picada (guineo y piña) y jalea de tamarindo o leche condensada",
    recipe: [],
  },
  {
    id: 5,
    name: "Tradicional de limon",
    category: "Minutas",
    price: 1.5,
    stock: 400,
    description:
      "Minuta de limon, sal, chile, chamoy, salsa negra, tajin, alguashte",
    recipe: [],
  },
  {
    id: 6,
    name: "Licuado de guineo",
    category: "Licuados",
    price: 2.0,
    stock: 600,
    description: "Licuado de guineo preparado con leche",
    recipe: [],
  },
  {
    id: 7,
    name: "Licuado de fresa",
    category: "Licuados",
    price: 2.0,
    stock: 600,
    description: "Licuado de fresa preparado con leche",
    recipe: [],
  },
  {
    id: 8,
    name: "Licuado de Oreo",
    category: "Licuados",
    price: 2.0,
    stock: 600,
    description: "Licuado de galleta Oreo preparado con leche",
    recipe: [],
  },
];

const INITIAL_SUPPLIES = [
  { id: "s1", name: "vasos de licuados", type: "Empaques", stock: 600, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s2", name: "vasos de minutas", type: "Empaques", stock: 300, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s3", name: "bandeja 11,1x11,1,x6,3", type: "Empaques", stock: 400, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s4", name: "stickers", type: "Empaques", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s5", name: "tenedores", type: "Empaques", stock: 300, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s6", name: "cucharas", type: "Empaques", stock: 300, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s7", name: "pajillas sin emboltorio azul", type: "Empaques", stock: 300, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s8", name: "pajillas con emboltorio", type: "Empaques", stock: 340, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s9", name: "servilletas", type: "Empaques", stock: 1000, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s10", name: "Bolsas para guardar la fruta picada", type: "Empaques", stock: 300, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s11", name: "Jarabes", type: "Materia Prima", stock: 8, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s12", name: "Jalea de tamarindo", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s13", name: "Guineo", type: "Materia Prima", stock: 36, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s14", name: "Fresas", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s15", name: "Piña", type: "Materia Prima", stock: 3, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s16", name: "Sal", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s17", name: "Limon", type: "Materia Prima", stock: 200, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s18", name: "Chile", type: "Materia Prima", stock: 1, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s19", name: "Aiuashte", type: "Materia Prima", stock: 1, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s20", name: "Salsa negra", type: "Materia Prima", stock: 1, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s21", name: "Tajin", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s22", name: "Chamoy", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s23", name: "Leche condensada", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s24", name: "Chocolate", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s25", name: "Picsi", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s26", name: "Crispy", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s27", name: "Nachos", type: "Materia Prima", stock: 72, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s28", name: "Jalapeños", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s29", name: "Hielo", type: "Materia Prima", stock: 400, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s30", name: "Gomita", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s31", name: "Mango", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s32", name: "Pepino", type: "Materia Prima", stock: 25, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s33", name: "Tomate", type: "Materia Prima", stock: 75, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s34", name: "Cebolla", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s35", name: "Cilantro", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s36", name: "Jicama", type: "Materia Prima", stock: 0, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s37", name: "Camaron (lote 1)", type: "Materia Prima", stock: 2000, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s38", name: "Camaron (lote 2)", type: "Materia Prima", stock: 2000, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s39", name: "agua alpina en botella", type: "Materia Prima", stock: 72, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s40", name: "lata sutida soda", type: "Materia Prima", stock: 24, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
  { id: "s41", name: "lata coca cola soda", type: "Materia Prima", stock: 48, unitsBought: 0, qtyPerUnit: 1, unitPrice: 0 },
];

const INITIAL_EMPLOYEES = [];

const INITIAL_FINANCIAL = {
  goal: 7000.0,
  employees: INITIAL_EMPLOYEES,
  otherDebts: [
    {
      id: "d-prestamo",
      type: "Préstamo",
      concept: "Prestamo",
      amount: 1000.0,
      date: "2026-12-03",
      paid: false,
    },
    {
      id: "d-intereses",
      type: "Interés",
      concept: "Intereses",
      amount: 200.0,
      date: "2026-12-15",
      paid: false,
    },
    {
      id: "d-tarjeta",
      type: "Tarjeta / Plazo",
      concept: "Plazo/tarjeta",
      amount: 696.9,
      date: "2026-12-30",
      paid: false,
    },
    {
      id: "d-ever",
      type: "Proveedor",
      concept: "Contado Ever",
      amount: 0.0,
      date: "2026-12-03",
      paid: true,
    },
  ],
  reinvestments: [],
};

function formatSaleTxId(sale, fallbackNumber) {
  if (sale.saleTxId) return sale.saleTxId;
  return `TRX-${String(fallbackNumber).padStart(4, "0")}`;
}

function formatSignedDelta(delta) {
  const num = Number(delta) || 0;
  if (num > 0) return `+${num} (Más)`;
  if (num < 0) return `${num} (Menos)`;
  return "0 (Igual)";
}

function computeSupplyPurchaseMetrics(sup) {
  const unitsBought = Math.max(0, parseFloat(sup.unitsBought) || 0);
  const qtyPerUnit = Math.max(0, parseFloat(sup.qtyPerUnit) || 0);
  const unitPrice = Math.max(0, parseFloat(sup.unitPrice) || 0);
  const boughtPieces = unitsBought * qtyPerUnit;
  const totalPrice = unitsBought * unitPrice;
  const costPerPiece = boughtPieces > 0 ? totalPrice / boughtPieces : 0;

  return {
    unitsBought,
    qtyPerUnit,
    unitPrice,
    boughtPieces,
    totalPrice,
    costPerPiece,
  };
}

function syncProductsWithSharedSupplies(prodList, supList) {
  const traySup = supList.find((s) => s.id === "s3");
  const licuadoCupSup = supList.find((s) => s.id === "s1");

  return prodList.map((p) => {
    const recipe = Array.isArray(p.recipe) ? p.recipe : [];
    if (recipe.length > 0) {
      let maxByRecipe = Infinity;
      for (const r of recipe) {
        const sup = supList.find((s) => s.id === r.supplyId);
        const qtyPerUnit = parseFloat(r.qty) || 0;
        if (sup && qtyPerUnit > 0) {
          maxByRecipe = Math.min(
            maxByRecipe,
            Math.floor(sup.stock / qtyPerUnit)
          );
        }
      }
      if (Number.isFinite(maxByRecipe)) {
        return { ...p, recipe, stock: Math.max(0, maxByRecipe) };
      }
    }

    if (p.category === "Minutas" && traySup) {
      return { ...p, recipe, stock: traySup.stock };
    }
    if (p.category === "Licuados" && licuadoCupSup) {
      return { ...p, recipe, stock: licuadoCupSup.stock };
    }
    return { ...p, recipe };
  });
}

function applySupplyNetChanges(supList, netMinutasDelta, netLicuadosDelta) {
  const netTotalDrinks = netMinutasDelta + netLicuadosDelta;
  return supList.map((sup) => {
    let delta = 0;
    if (sup.id === "s3") delta += netMinutasDelta;
    if (sup.id === "s2") delta += netMinutasDelta;
    if (sup.id === "s1") delta += netLicuadosDelta;
    if (sup.id === "s8") delta += netTotalDrinks;

    if (delta !== 0) {
      return { ...sup, stock: Math.max(0, sup.stock - delta) };
    }
    return sup;
  });
}

function computeItemsSupplyImpact(itemsList, productsCatalog, sign = 1) {
  const recipeDeltas = {};
  let fallbackMinutas = 0;
  let fallbackLicuados = 0;

  for (const item of itemsList) {
    const qtySold = parseInt(item.qty, 10) || 0;
    if (qtySold === 0) continue;

    const catalogProd = productsCatalog.find((p) => p.id === item.id);
    const recipe = Array.isArray(catalogProd?.recipe)
      ? catalogProd.recipe
      : Array.isArray(item.recipe)
      ? item.recipe
      : [];

    if (recipe.length > 0) {
      for (const r of recipe) {
        const perUnit = parseFloat(r.qty) || 0;
        if (r.supplyId && perUnit > 0) {
          recipeDeltas[r.supplyId] =
            (recipeDeltas[r.supplyId] || 0) + sign * qtySold * perUnit;
        }
      }
    } else {
      const cat = catalogProd?.category || item.category;
      if (cat === "Minutas") fallbackMinutas += sign * qtySold;
      if (cat === "Licuados") fallbackLicuados += sign * qtySold;
    }
  }

  return { recipeDeltas, fallbackMinutas, fallbackLicuados };
}

function applyCombinedSupplyChanges(
  supList,
  recipeDeltas,
  fallbackMinutas,
  fallbackLicuados
) {
  const baseUpdated = applySupplyNetChanges(
    supList,
    fallbackMinutas,
    fallbackLicuados
  );
  return baseUpdated.map((sup) => {
    const extraDelta = recipeDeltas[sup.id] || 0;
    if (extraDelta !== 0) {
      return { ...sup, stock: Math.max(0, sup.stock - extraDelta) };
    }
    return sup;
  });
}

export default function App() {
  const [activeTab, setActiveTab] = useState("pos");
  const [products, setProducts] = useState([]);
  const [supplies, setSupplies] = useState([]);
  const [supplyPurchases, setSupplyPurchases] = useState([]);
  const [inventoryLogs, setInventoryLogs] = useState([]);
  const [pendingInvUpdates, setPendingInvUpdates] = useState([]);
  const [sales, setSales] = useState([]);
  const [financial, setFinancial] = useState(INITIAL_FINANCIAL);

  const fileInputRef = useRef(null);
  const [importFeedback, setImportFeedback] = useState("");

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Todos");

  // Carrito y cobro
  const [cart, setCart] = useState([]);
  const [selectedCartItemId, setSelectedCartItemId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("Efectivo");
  const [cashGiven, setCashGiven] = useState("");
  const [transactionCode, setTransactionCode] = useState("");
  const [saleSuccess, setSaleSuccess] = useState(false);

  // Teclado POS en pantalla
  const [keypadMode, setKeypadMode] = useState("cash"); // "cash" | "qty"
  const [keypadBuffer, setKeypadBuffer] = useState("");

  // Contraseñas
  const [priceAndStockUnlocked, setPriceAndStockUnlocked] = useState(false);
  const [financialUnlocked, setFinancialUnlocked] = useState(false);
  const [salesEditUnlocked, setSalesEditUnlocked] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [pendingAction, setPendingAction] = useState(null);
  const [salePendingAction, setSalePendingAction] = useState(null);
  const [productPendingEdit, setProductPendingEdit] = useState(null);
  const [supplyPendingDelete, setSupplyPendingDelete] = useState(null);
  const [productPendingDelete, setProductPendingDelete] = useState(null);
  const [invUpdatePendingReview, setInvUpdatePendingReview] = useState(null);

  // Observaciones de vendedor en historial de ventas + validación del dueño
  const [obsSaleTarget, setObsSaleTarget] = useState(null);
  const [obsTextInput, setObsTextInput] = useState("");
  const [reviewObsSaleTarget, setReviewObsSaleTarget] = useState(null);
  const [reviewObsTextInput, setReviewObsTextInput] = useState("");

  // Modal para editar producto del menú y sus insumos vinculados
  const [editingProduct, setEditingProduct] = useState(null);
  const [editProdName, setEditProdName] = useState("");
  const [editProdCategory, setEditProdCategory] = useState("Minutas");
  const [editProdPrice, setEditProdPrice] = useState("");
  const [editProdStock, setEditProdStock] = useState("");
  const [editProdDesc, setEditProdDesc] = useState("");
  const [editProdRecipe, setEditProdRecipe] = useState([]);
  const [editSelectedSupplyId, setEditSelectedSupplyId] = useState("");
  const [editSelectedSupplyQty, setEditSelectedSupplyQty] = useState("1");

  // Modal para modificar una venta existente
  const [editingSale, setEditingSale] = useState(null);
  const [editSaleItems, setEditSaleItems] = useState([]);
  const [editSaleMethod, setEditSaleMethod] = useState("Efectivo");
  const [editSaleCashGiven, setEditSaleCashGiven] = useState("");
  const [editSaleTxCode, setEditSaleTxCode] = useState("");

  // Ventana emergente del vendedor para registrar "lo actual" sin contraseña
  const [updateInvModalOpen, setUpdateInvModalOpen] = useState(false);
  const [invVendorName, setInvVendorName] = useState("");
  const [invUpdateDate, setInvUpdateDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [invUpdateNote, setInvUpdateNote] = useState("");
  const [invDraftInputs, setInvDraftInputs] = useState({});

  // Ventana emergente del propietario para revisar y aprobar/rechazar actualización de inventario
  const [reviewingInvUpdate, setReviewingInvUpdate] = useState(null);
  const [reviewActualMap, setReviewActualMap] = useState({});

  // Panel lateral izquierdo: Crear / Registrar compra de insumo
  const [newSupplyName, setNewSupplyName] = useState("");
  const [newSupplyType, setNewSupplyType] = useState("Materia Prima");
  const [newUnitsBought, setNewUnitsBought] = useState("1");
  const [newQtyPerUnit, setNewQtyPerUnit] = useState("1");
  const [newUnitPrice, setNewUnitPrice] = useState("0");
  const [newSupplyStockOverride, setNewSupplyStockOverride] = useState("");
  const [newSupplyDate, setNewSupplyDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  // Modal para editar / registrar nueva compra de un insumo existente
  const [editingSupply, setEditingSupply] = useState(null);
  const [editSupName, setEditSupName] = useState("");
  const [editSupType, setEditSupType] = useState("Materia Prima");
  const [editSupMode, setEditSupMode] = useState("add");
  const [editSupUnitsBought, setEditSupUnitsBought] = useState("0");
  const [editSupQtyPerUnit, setEditSupQtyPerUnit] = useState("1");
  const [editSupUnitPrice, setEditSupUnitPrice] = useState("0");
  const [editSupDirectStock, setEditSupDirectStock] = useState("0");
  const [editSupDate, setEditSupDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  // Nuevo producto de menú + vinculación de insumos
  const [newProdName, setNewProdName] = useState("");
  const [newProdCategory, setNewProdCategory] = useState("Minutas");
  const [newProdPrice, setNewProdPrice] = useState("");
  const [newProdStock, setNewProdStock] = useState("");
  const [newProdDesc, setNewProdDesc] = useState("");
  const [newProdRecipe, setNewProdRecipe] = useState([]);
  const [newSelectedSupplyId, setNewSelectedSupplyId] = useState("");
  const [newSelectedSupplyQty, setNewSelectedSupplyQty] = useState("1");

  // Nuevos registros financieros (con Tipo)
  const [newDebtType, setNewDebtType] = useState("Préstamo");
  const [newDebtConcept, setNewDebtConcept] = useState("");
  const [newDebtAmount, setNewDebtAmount] = useState("");
  const [newDebtDate, setNewDebtDate] = useState("2026-12-15");

  // Modal para editar un pago programado / deuda existente
  const [editingDebt, setEditingDebt] = useState(null);
  const [editDebtType, setEditDebtType] = useState("Préstamo");
  const [editDebtConcept, setEditDebtConcept] = useState("");
  const [editDebtAmount, setEditDebtAmount] = useState("");
  const [editDebtDate, setEditDebtDate] = useState("2026-12-15");

  const [newReinvConcept, setNewReinvConcept] = useState("");
  const [newReinvCategory, setNewReinvCategory] = useState("Minutas");
  const [newReinvAmount, setNewReinvAmount] = useState("");
  const [newReinvDate, setNewReinvDate] = useState("2026-12-04");

  // Nuevos empleados y pagos salariales
  const [newEmpName, setNewEmpName] = useState("");
  const [newEmpStartDate, setNewEmpStartDate] = useState("2026-12-01");
  const [newEmpPayLabel, setNewEmpPayLabel] = useState("Pago 1 (Quincena)");
  const [newEmpDueDate, setNewEmpDueDate] = useState("2026-12-15");
  const [newEmpAmount, setNewEmpAmount] = useState("");
  const [newEmpNote, setNewEmpNote] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.XLSX) {
      const existingScript = document.querySelector(
        'script[data-xlsx-cdn="true"]'
      );
      if (!existingScript) {
        const script = document.createElement("script");
        script.src =
          "https://cdn.sheetjs.com/xlsx-0.20.2/package/dist/xlsx.full.min.js";
        script.async = true;
        script.setAttribute("data-xlsx-cdn", "true");
        document.head.appendChild(script);
      }
    }
  }, []);

  useEffect(() => {
    const savedProducts = localStorage.getItem("chele_v8_products");
    const savedSupplies = localStorage.getItem("chele_v8_supplies");
    const savedPurchases = localStorage.getItem("chele_v8_supply_purchases");
    const savedInvLogs = localStorage.getItem("chele_v8_inv_logs");
    const savedPendingInv = localStorage.getItem("chele_v8_pending_inv");
    const savedSales = localStorage.getItem("chele_v8_sales");
    const savedFinancial = localStorage.getItem("chele_v8_financial");

    const loadedSupplies = savedSupplies
      ? JSON.parse(savedSupplies)
      : INITIAL_SUPPLIES;
    let loadedProducts = savedProducts
      ? JSON.parse(savedProducts)
      : INITIAL_MENU;

    if (!loadedProducts.some((p) => p.id === 1 || p.name === "Ceviminuta")) {
      loadedProducts = [INITIAL_MENU[0], ...loadedProducts];
    }

    const parsedSales = savedSales ? JSON.parse(savedSales) : [];
    const normalizedSales = parsedSales.map((s, idx) => ({
      ...s,
      saleTxId:
        s.saleTxId ||
        `TRX-${String(parsedSales.length - idx).padStart(4, "0")}`,
    }));

    setSupplies(loadedSupplies);
    setSupplyPurchases(savedPurchases ? JSON.parse(savedPurchases) : []);
    setProducts(syncProductsWithSharedSupplies(loadedProducts, loadedSupplies));
    setInventoryLogs(savedInvLogs ? JSON.parse(savedInvLogs) : []);
    setPendingInvUpdates(savedPendingInv ? JSON.parse(savedPendingInv) : []);
    setSales(normalizedSales);

    if (savedFinancial) {
      const parsedFin = JSON.parse(savedFinancial);
      setFinancial({
        ...INITIAL_FINANCIAL,
        ...parsedFin,
        employees: Array.isArray(parsedFin.employees)
          ? parsedFin.employees.filter(
              (emp) => emp.id !== "emp-kat" && emp.id !== "emp-gab"
            )
          : [],
        otherDebts: Array.isArray(parsedFin.otherDebts)
          ? parsedFin.otherDebts.map((d) => ({
              type: d.type || "Otro",
              ...d,
            }))
          : INITIAL_FINANCIAL.otherDebts,
      });
    } else {
      setFinancial(INITIAL_FINANCIAL);
    }

    if (loadedSupplies.length > 0) {
      setNewSelectedSupplyId((prev) => prev || loadedSupplies[0].id);
      setEditSelectedSupplyId((prev) => prev || loadedSupplies[0].id);
    }
  }, []);

  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem("chele_v8_products", JSON.stringify(products));
    }
  }, [products]);

  useEffect(() => {
    if (supplies.length > 0) {
      localStorage.setItem("chele_v8_supplies", JSON.stringify(supplies));
    }
  }, [supplies]);

  useEffect(() => {
    localStorage.setItem(
      "chele_v8_supply_purchases",
      JSON.stringify(supplyPurchases)
    );
  }, [supplyPurchases]);

  useEffect(() => {
    localStorage.setItem("chele_v8_inv_logs", JSON.stringify(inventoryLogs));
  }, [inventoryLogs]);

  useEffect(() => {
    localStorage.setItem(
      "chele_v8_pending_inv",
      JSON.stringify(pendingInvUpdates)
    );
  }, [pendingInvUpdates]);

  useEffect(() => {
    localStorage.setItem("chele_v8_sales", JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem("chele_v8_financial", JSON.stringify(financial));
  }, [financial]);

  const availableCategories = Array.from(
    new Set([
      ...BASE_CATEGORIES,
      ...products
        .map((p) => (p.category || "").trim())
        .filter((cat) => cat.length > 0),
    ])
  );

  const availableDebtTypes = Array.from(
    new Set([
      ...DEBT_TYPES,
      ...(financial.otherDebts || [])
        .map((d) => (d.type || "").trim())
        .filter((t) => t.length > 0),
    ])
  );

  // --- HISTORIAL DE COMPRAS Y TENDENCIA DE PRECIOS ---
  const appendSupplyPurchaseRecord = (
    supplyId,
    supplyName,
    supplyType,
    unitsBought,
    qtyPerUnit,
    unitPrice,
    addedStock,
    dateStr
  ) => {
    const cleanUnits = Math.max(0, parseFloat(unitsBought) || 0);
    const cleanPerUnit = Math.max(0, parseFloat(qtyPerUnit) || 0);
    const cleanUnitPrice = Math.max(0, parseFloat(unitPrice) || 0);
    const totalPrice = cleanUnits * cleanUnitPrice;
    const totalPieces =
      cleanUnits * cleanPerUnit > 0
        ? cleanUnits * cleanPerUnit
        : Math.max(0, parseFloat(addedStock) || 0);
    const costPerPiece = totalPieces > 0 ? totalPrice / totalPieces : 0;

    if (totalPrice <= 0 && totalPieces <= 0 && cleanUnitPrice <= 0) return;

    const prevRecord = supplyPurchases.find(
      (rec) =>
        rec.supplyId === supplyId ||
        rec.supplyName.toLowerCase() === supplyName.toLowerCase()
    );

    let priceTrend = "Primera compra";
    let priceDiff = 0;
    let pricePctChange = 0;

    if (prevRecord && (parseFloat(prevRecord.unitPrice) || 0) > 0) {
      const prevUnitPrice = parseFloat(prevRecord.unitPrice) || 0;
      priceDiff = cleanUnitPrice - prevUnitPrice;
      pricePctChange = (priceDiff / prevUnitPrice) * 100;
      if (priceDiff > 0.0001) {
        priceTrend = "Subió";
      } else if (priceDiff < -0.0001) {
        priceTrend = "Bajó";
      } else {
        priceTrend = "Igual";
      }
    }

    const newRecord = {
      id: `pur-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      supplyId,
      supplyName,
      supplyType,
      date: dateStr || new Date().toISOString().slice(0, 10),
      recordedAt: new Date().toLocaleString("es-SV"),
      unitsBought: cleanUnits,
      qtyPerUnit: cleanPerUnit,
      totalPieces,
      unitPrice: cleanUnitPrice,
      totalPrice,
      costPerPiece,
      priceTrend,
      priceDiff,
      pricePctChange,
    };

    setSupplyPurchases((prev) => [newRecord, ...prev]);
  };

  // --- CONTRASEÑA ---
  const clearPendingState = () => {
    setPendingAction(null);
    setSalePendingAction(null);
    setProductPendingEdit(null);
    setSupplyPendingDelete(null);
    setProductPendingDelete(null);
    setInvUpdatePendingReview(null);
    setPasswordInput("");
    setPasswordError("");
  };

  const openPasswordModal = (target, payloadObj = null) => {
    setPasswordInput("");
    setPasswordError("");
    setPendingAction(target);
    setSalePendingAction(null);
    setProductPendingEdit(null);
    setSupplyPendingDelete(null);
    setProductPendingDelete(null);
    setInvUpdatePendingReview(null);

    if (target === "editProduct") {
      setProductPendingEdit(payloadObj);
    } else if (target === "deleteProduct") {
      setProductPendingDelete(payloadObj);
    } else if (target === "deleteSupply") {
      setSupplyPendingDelete(payloadObj);
    } else if (target === "reviewInvUpdate") {
      setInvUpdatePendingReview(payloadObj);
    } else if (
      target === "editSale" ||
      target === "deleteSale" ||
      target === "reviewObservation"
    ) {
      setSalePendingAction(payloadObj);
    }
  };

  const openSaleEditorDirectly = (saleObj) => {
    setEditingSale(saleObj);
    setEditSaleItems(saleObj.items.map((it) => ({ ...it })));
    setEditSaleMethod(saleObj.paymentMethod);
    setEditSaleCashGiven(
      saleObj.paymentMethod === "Efectivo" ? String(saleObj.cashGiven ?? "") : ""
    );
    setEditSaleTxCode(saleObj.transactionCode || "");
  };

  const openReviewObservationDirectly = (saleObj) => {
    setReviewObsSaleTarget(saleObj);
    setReviewObsTextInput(saleObj.observation || "");
  };

  const openProductEditorDirectly = (prodObj) => {
    setEditingProduct(prodObj);
    setEditProdName(prodObj.name || "");
    setEditProdCategory(prodObj.category || "Minutas");
    setEditProdPrice(String(prodObj.price ?? ""));
    setEditProdStock(String(prodObj.stock ?? ""));
    setEditProdDesc(prodObj.description || "");
    setEditProdRecipe(Array.isArray(prodObj.recipe) ? [...prodObj.recipe] : []);
    if (supplies.length > 0) {
      setEditSelectedSupplyId(supplies[0].id);
    }
    setEditSelectedSupplyQty("1");
  };

  const openSupplyEditorDirectly = (supObj) => {
    setEditingSupply(supObj);
    setEditSupName(supObj.name || "");
    setEditSupType(supObj.type || "Materia Prima");
    setEditSupMode("add");
    setEditSupUnitsBought("1");
    setEditSupQtyPerUnit(String(supObj.qtyPerUnit || 1));
    setEditSupUnitPrice(String(supObj.unitPrice || 0));
    setEditSupDirectStock(String(supObj.stock ?? 0));
    setEditSupDate(new Date().toISOString().slice(0, 10));
  };

  const openReviewInvUpdateDirectly = (pendingObj) => {
    const map = {};
    pendingObj.items.forEach((it) => {
      map[it.supplyId] = String(it.actualStock);
    });
    setReviewingInvUpdate(pendingObj);
    setReviewActualMap(map);
  };

  const executeDeleteProduct = (prodObj) => {
    const confirmed = window.confirm(
      `¿Eliminar el producto "${prodObj.name}" del menú?`
    );
    if (!confirmed) return;
    setProducts(products.filter((p) => p.id !== prodObj.id));
  };

  const executeDeleteSupply = (supObj) => {
    const confirmed = window.confirm(
      `¿Eliminar el insumo "${supObj.name}" del inventario? También se quitará de las recetas de productos.`
    );
    if (!confirmed) return;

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
  };

  const deleteSaleAndRestoreStock = (saleObj) => {
    const confirmed = window.confirm(
      `¿Eliminar la venta ${saleObj.saleTxId || ""} del ${
        saleObj.date
      } por $${Number(saleObj.total).toFixed(2)} y devolver su stock?`
    );
    if (!confirmed) return;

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
        if (
          !hasRecipe &&
          (prod.category === "Minutas" || prod.category === "Licuados")
        ) {
          return prod;
        }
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

    setSales(sales.filter((s) => s.id !== saleObj.id));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwordInput === OWNER_PASSWORD) {
      if (pendingAction === "priceAndStock") {
        setPriceAndStockUnlocked(true);
        clearPendingState();
      } else if (pendingAction === "editProduct") {
        setPriceAndStockUnlocked(true);
        const targetProd = productPendingEdit;
        clearPendingState();
        if (targetProd) {
          openProductEditorDirectly(targetProd);
        }
      } else if (pendingAction === "deleteProduct") {
        setPriceAndStockUnlocked(true);
        const targetProd = productPendingDelete;
        clearPendingState();
        if (targetProd) {
          executeDeleteProduct(targetProd);
        }
      } else if (pendingAction === "deleteSupply") {
        setPriceAndStockUnlocked(true);
        const targetSup = supplyPendingDelete;
        clearPendingState();
        if (targetSup) {
          executeDeleteSupply(targetSup);
        }
      } else if (pendingAction === "reviewInvUpdate") {
        setPriceAndStockUnlocked(true);
        const targetPending = invUpdatePendingReview;
        clearPendingState();
        if (targetPending) {
          openReviewInvUpdateDirectly(targetPending);
        }
      } else if (pendingAction === "financial") {
        setFinancialUnlocked(true);
        setActiveTab("financial");
        clearPendingState();
      } else if (pendingAction === "editSale") {
        setSalesEditUnlocked(true);
        const targetSale = salePendingAction;
        clearPendingState();
        if (targetSale) {
          openSaleEditorDirectly(targetSale);
        }
      } else if (pendingAction === "deleteSale") {
        setSalesEditUnlocked(true);
        const targetSale = salePendingAction;
        clearPendingState();
        if (targetSale) {
          deleteSaleAndRestoreStock(targetSale);
        }
      } else if (pendingAction === "reviewObservation") {
        setSalesEditUnlocked(true);
        const targetSale = salePendingAction;
        clearPendingState();
        if (targetSale) {
          openReviewObservationDirectly(targetSale);
        }
      }
    } else {
      setPasswordError("Contraseña incorrecta. Ingresa Negocio2026.");
    }
  };

  // --- OBSERVACIONES DEL VENDEDOR Y VALIDACIÓN DEL DUEÑO ---
  const openSellerObservationModal = (saleObj) => {
    setObsSaleTarget(saleObj);
    setObsTextInput(saleObj.observation || "");
  };

  const handleSaveSellerObservation = (e) => {
    e.preventDefault();
    if (!obsSaleTarget) return;
    const trimmed = obsTextInput.trim();
    if (!trimmed) {
      alert("Escribe una observación antes de guardar.");
      return;
    }

    setSales(
      sales.map((s) =>
        s.id === obsSaleTarget.id
          ? {
              ...s,
              observation: trimmed,
              observationStatus: "pending",
              observationCreatedAt: new Date().toLocaleString("es-SV"),
            }
          : s
      )
    );
    setObsSaleTarget(null);
    setObsTextInput("");
  };

  const handleRequestReviewObservation = (saleObj) => {
    if (!salesEditUnlocked) {
      openPasswordModal("reviewObservation", saleObj);
      return;
    }
    openReviewObservationDirectly(saleObj);
  };

  const handleApproveAndResolveObservation = (e, openSaleEditAfter = false) => {
    e.preventDefault();
    if (!reviewObsSaleTarget) return;
    const finalNote = reviewObsTextInput.trim();
    const targetCopy = {
      ...reviewObsSaleTarget,
      observation: finalNote,
      observationStatus: "approved",
      observationResolvedAt: new Date().toLocaleString("es-SV"),
    };

    setSales(
      sales.map((s) => (s.id === reviewObsSaleTarget.id ? targetCopy : s))
    );
    setReviewObsSaleTarget(null);
    setReviewObsTextInput("");

    if (openSaleEditAfter) {
      openSaleEditorDirectly(targetCopy);
    }
  };

  // --- CREAR, COMPRAR Y EDITAR INSUMOS ---
  const newUnitsNum = Math.max(0, parseFloat(newUnitsBought) || 0);
  const newPerUnitNum = Math.max(0, parseFloat(newQtyPerUnit) || 0);
  const newUnitPriceNum = Math.max(0, parseFloat(newUnitPrice) || 0);
  const newCalculatedPieces = newUnitsNum * newPerUnitNum;
  const newCalculatedTotalPrice = newUnitsNum * newUnitPriceNum;
  const newCalculatedCostPerPiece =
    newCalculatedPieces > 0 ? newCalculatedTotalPrice / newCalculatedPieces : 0;

  const handleAddSupply = (e) => {
    e.preventDefault();
    if (!newSupplyName.trim()) return;
    if (!priceAndStockUnlocked) {
      openPasswordModal("priceAndStock");
      return;
    }

    const overrideNum = parseFloat(newSupplyStockOverride);
    const finalStock =
      newSupplyStockOverride !== "" && !Number.isNaN(overrideNum)
        ? Math.max(0, overrideNum)
        : Math.max(0, newCalculatedPieces);

    const supId = `sup-${Date.now()}`;
    const createdSupply = {
      id: supId,
      name: newSupplyName.trim(),
      type: newSupplyType,
      stock: finalStock,
      unitsBought: newUnitsNum,
      qtyPerUnit: newPerUnitNum || 1,
      unitPrice: newUnitPriceNum,
    };

    const nextSupplies = [...supplies, createdSupply];
    setSupplies(nextSupplies);
    setProducts(syncProductsWithSharedSupplies(products, nextSupplies));

    appendSupplyPurchaseRecord(
      supId,
      createdSupply.name,
      createdSupply.type,
      newUnitsNum,
      newPerUnitNum || 1,
      newUnitPriceNum,
      finalStock,
      newSupplyDate
    );

    if (!newSelectedSupplyId) setNewSelectedSupplyId(createdSupply.id);
    if (!editSelectedSupplyId) setEditSelectedSupplyId(createdSupply.id);

    setNewSupplyName("");
    setNewUnitsBought("1");
    setNewQtyPerUnit("1");
    setNewUnitPrice("0");
    setNewSupplyStockOverride("");
  };

  const handleRequestEditSupply = (supObj) => {
    if (!priceAndStockUnlocked) {
      openPasswordModal("priceAndStock");
      return;
    }
    openSupplyEditorDirectly(supObj);
  };

  const editUnitsNum = Math.max(0, parseFloat(editSupUnitsBought) || 0);
  const editPerUnitNum = Math.max(0, parseFloat(editSupQtyPerUnit) || 0);
  const editUnitPriceNum = Math.max(0, parseFloat(editSupUnitPrice) || 0);
  const editAddedPieces = editUnitsNum * editPerUnitNum;
  const editTotalPrice = editUnitsNum * editUnitPriceNum;
  const editCostPerPiece =
    editAddedPieces > 0 ? editTotalPrice / editAddedPieces : 0;

  const handleSaveEditedSupply = (e) => {
    e.preventDefault();
    if (!editingSupply || !editSupName.trim()) return;

    const cleanName = editSupName.trim();
    const nextStock =
      editSupMode === "add"
        ? Math.max(0, (parseFloat(editingSupply.stock) || 0) + editAddedPieces)
        : Math.max(0, parseFloat(editSupDirectStock) || 0);

    const nextSupplies = supplies.map((s) =>
      s.id === editingSupply.id
        ? {
            ...s,
            name: cleanName,
            type: editSupType,
            stock: nextStock,
            unitsBought: editUnitsNum,
            qtyPerUnit: editPerUnitNum || 1,
            unitPrice: editUnitPriceNum,
          }
        : s
    );

    setSupplies(nextSupplies);
    setProducts(syncProductsWithSharedSupplies(products, nextSupplies));

    if (editSupMode === "add" && (editAddedPieces > 0 || editTotalPrice > 0)) {
      appendSupplyPurchaseRecord(
        editingSupply.id,
        cleanName,
        editSupType,
        editUnitsNum,
        editPerUnitNum || 1,
        editUnitPriceNum,
        editAddedPieces,
        editSupDate
      );
    }

    setEditingSupply(null);
  };

  const handleDeleteSupply = (supObj) => {
    if (!priceAndStockUnlocked) {
      openPasswordModal("deleteSupply", supObj);
      return;
    }
    executeDeleteSupply(supObj);
  };

  const handleDeleteProduct = (prodObj) => {
    if (!priceAndStockUnlocked) {
      openPasswordModal("deleteProduct", prodObj);
      return;
    }
    executeDeleteProduct(prodObj);
  };

  // --- EDITAR PRODUCTO Y SUS INSUMOS VINCULADOS ---
  const handleRequestEditProduct = (prodObj) => {
    if (!priceAndStockUnlocked) {
      openPasswordModal("editProduct", prodObj);
      return;
    }
    openProductEditorDirectly(prodObj);
  };

  const addSupplyToRecipe = (recipeList, setRecipeList, supplyId, qtyRaw) => {
    const qty = parseFloat(qtyRaw);
    if (!supplyId || Number.isNaN(qty) || qty <= 0) return;

    const exists = recipeList.find((r) => r.supplyId === supplyId);
    if (exists) {
      setRecipeList(
        recipeList.map((r) =>
          r.supplyId === supplyId
            ? { ...r, qty: (parseFloat(r.qty) || 0) + qty }
            : r
        )
      );
    } else {
      setRecipeList([...recipeList, { supplyId, qty }]);
    }
  };

  const updateRecipeItemQty = (recipeList, setRecipeList, supplyId, qtyRaw) => {
    const qty = parseFloat(qtyRaw);
    setRecipeList(
      recipeList.map((r) =>
        r.supplyId === supplyId
          ? { ...r, qty: Number.isNaN(qty) ? 0 : Math.max(0, qty) }
          : r
      )
    );
  };

  const removeSupplyFromRecipe = (recipeList, setRecipeList, supplyId) => {
    setRecipeList(recipeList.filter((r) => r.supplyId !== supplyId));
  };

  const handleSaveEditedProduct = (e) => {
    e.preventDefault();
    if (!editingProduct || !editProdName.trim()) return;

    const cleanRecipe = editProdRecipe
      .map((r) => ({ supplyId: r.supplyId, qty: parseFloat(r.qty) || 0 }))
      .filter((r) => r.supplyId && r.qty > 0);

    const parsedPrice = parseFloat(editProdPrice);
    const parsedStock = parseInt(editProdStock, 10);
    const finalCategory = editProdCategory.trim() || "General";

    const updatedList = products.map((p) => {
      if (p.id !== editingProduct.id) return p;
      return {
        ...p,
        name: editProdName.trim(),
        category: finalCategory,
        price: Number.isNaN(parsedPrice) ? p.price : parsedPrice,
        stock: Number.isNaN(parsedStock) ? p.stock : Math.max(0, parsedStock),
        description: editProdDesc.trim(),
        recipe: cleanRecipe,
      };
    });

    setProducts(syncProductsWithSharedSupplies(updatedList, supplies));
    setEditingProduct(null);
  };

  // --- MODIFICAR / ELIMINAR VENTA EXISTENTE ---
  const handleRequestEditSale = (saleObj) => {
    if (!salesEditUnlocked) {
      openPasswordModal("editSale", saleObj);
      return;
    }
    openSaleEditorDirectly(saleObj);
  };

  const handleRequestDeleteSale = (saleObj) => {
    if (!salesEditUnlocked) {
      openPasswordModal("deleteSale", saleObj);
      return;
    }
    deleteSaleAndRestoreStock(saleObj);
  };

  const handleUpdateEditItemQty = (itemId, newQtyRaw) => {
    const qty = Math.max(0, parseInt(newQtyRaw, 10) || 0);
    setEditSaleItems(
      editSaleItems.map((it) => (it.id === itemId ? { ...it, qty } : it))
    );
  };

  const editedSaleTotal = editSaleItems.reduce(
    (sum, it) =>
      sum + (parseFloat(it.price) || 0) * (parseInt(it.qty, 10) || 0),
    0
  );
  const editedCashNum = parseFloat(editSaleCashGiven);
  const editedChangeAmount =
    editSaleMethod === "Efectivo" && !Number.isNaN(editedCashNum)
      ? editedCashNum - editedSaleTotal
      : 0;

  const handleSaveEditedSale = (e) => {
    e.preventDefault();
    if (!editingSale) return;

    const cleanedItems = editSaleItems
      .map((it) => ({ ...it, qty: Math.max(0, parseInt(it.qty, 10) || 0) }))
      .filter((it) => it.qty > 0);

    if (cleanedItems.length === 0) {
      alert("La venta debe tener al menos 1 producto con cantidad mayor a 0.");
      return;
    }

    if (
      editSaleMethod === "Efectivo" &&
      (Number.isNaN(editedCashNum) || editedCashNum < editedSaleTotal)
    ) {
      alert("El efectivo recibido debe ser igual o mayor al nuevo total.");
      return;
    }

    const oldImpact = computeItemsSupplyImpact(editingSale.items, products, 1);
    const newImpact = computeItemsSupplyImpact(cleanedItems, products, 1);

    const netRecipeDeltas = {};
    const allSupplyIds = new Set([
      ...Object.keys(oldImpact.recipeDeltas),
      ...Object.keys(newImpact.recipeDeltas),
    ]);
    for (const supId of allSupplyIds) {
      netRecipeDeltas[supId] =
        (newImpact.recipeDeltas[supId] || 0) -
        (oldImpact.recipeDeltas[supId] || 0);
    }

    const updatedSupplies = applyCombinedSupplyChanges(
      supplies,
      netRecipeDeltas,
      newImpact.fallbackMinutas - oldImpact.fallbackMinutas,
      newImpact.fallbackLicuados - oldImpact.fallbackLicuados
    );
    setSupplies(updatedSupplies);

    const updatedProducts = syncProductsWithSharedSupplies(
      products.map((prod) => {
        const hasRecipe = Array.isArray(prod.recipe) && prod.recipe.length > 0;
        if (
          !hasRecipe &&
          (prod.category === "Minutas" || prod.category === "Licuados")
        ) {
          return prod;
        }
        const prevItem = editingSale.items.find((i) => i.id === prod.id);
        const nextItem = cleanedItems.find((i) => i.id === prod.id);
        const diff = (nextItem?.qty || 0) - (prevItem?.qty || 0);
        return diff !== 0 && !hasRecipe
          ? { ...prod, stock: Math.max(0, prod.stock - diff) }
          : prod;
      }),
      updatedSupplies
    );
    setProducts(updatedProducts);

    const cleanTxCode =
      editSaleMethod === "Transferencia" || editSaleMethod === "Tarjeta"
        ? editSaleTxCode.trim()
        : "";

    const updatedSalesList = sales.map((s) =>
      s.id === editingSale.id
        ? {
            ...s,
            items: cleanedItems,
            total: editedSaleTotal,
            paymentMethod: editSaleMethod,
            transactionCode: cleanTxCode,
            cashGiven:
              editSaleMethod === "Efectivo" ? editedCashNum : editedSaleTotal,
            change:
              editSaleMethod === "Efectivo"
                ? Math.max(0, editedChangeAmount)
                : 0,
            editedAt: new Date().toLocaleString("es-SV"),
          }
        : s
    );

    setSales(updatedSalesList);
    setEditingSale(null);
    setEditSaleItems([]);
    setEditSaleCashGiven("");
    setEditSaleTxCode("");
  };

  // --- ACTUALIZAR INVENTARIO POR VENDEDOR (SIN CONTRASEÑA) + APROBACIÓN DEL DUEÑO ---
  const openUpdateInventoryModal = () => {
    const initialMap = {};
    supplies.forEach((s) => {
      initialMap[s.id] = "";
    });
    setInvDraftInputs(initialMap);
    setInvUpdateDate(new Date().toISOString().slice(0, 10));
    setInvUpdateNote("");
    setUpdateInvModalOpen(true);
  };

  const handleSubmitVendorInventoryUpdate = (e) => {
    e.preventDefault();
    const vendorClean = invVendorName.trim();
    if (!vendorClean) {
      alert("Ingresa el nombre del vendedor que actualiza el inventario.");
      return;
    }

    const proposedItems = [];

    supplies.forEach((sup) => {
      const rawVal = invDraftInputs[sup.id];
      if (rawVal === "" || rawVal === undefined) return;

      const actualQty = parseFloat(rawVal);
      if (Number.isNaN(actualQty) || actualQty < 0) return;

      const currentStock = sup.stock;
      const diff = actualQty - currentStock;

      proposedItems.push({
        supplyId: sup.id,
        name: sup.name,
        type: sup.type,
        currentStock,
        actualStock: actualQty,
        diff,
      });
    });

    if (proposedItems.length === 0) {
      alert("Ingresa al menos una cantidad actual para enviar a aprobación.");
      return;
    }

    const pendingRecord = {
      id: `pending-inv-${Date.now()}`,
      vendorName: vendorClean,
      date: invUpdateDate,
      submittedAt: new Date().toLocaleString("es-SV"),
      note: invUpdateNote.trim(),
      status: "pending",
      items: proposedItems,
    };

    setPendingInvUpdates([pendingRecord, ...pendingInvUpdates]);
    setUpdateInvModalOpen(false);
    setInvDraftInputs({});
    setInvUpdateNote("");
    alert(
      `Registro enviado por ${vendorClean}. Quedará pendiente de aprobación del propietario antes de contarse en el inventario actual.`
    );
  };

  const handleRequestReviewPendingInv = (pendingObj) => {
    if (!priceAndStockUnlocked) {
      openPasswordModal("reviewInvUpdate", pendingObj);
      return;
    }
    openReviewInvUpdateDirectly(pendingObj);
  };

  const handleApproveInventoryUpdate = (e) => {
    e.preventDefault();
    if (!reviewingInvUpdate) return;

    const finalItems = [];
    const actualBySupplyId = new Map();

    reviewingInvUpdate.items.forEach((it) => {
      const rawEdited = reviewActualMap[it.supplyId];
      const parsedEdited = parseFloat(rawEdited);
      const finalActual =
        rawEdited !== undefined &&
        rawEdited !== "" &&
        !Number.isNaN(parsedEdited) &&
        parsedEdited >= 0
          ? parsedEdited
          : it.actualStock;

      const currentSup = supplies.find((s) => s.id === it.supplyId);
      const baseStock = currentSup ? currentSup.stock : it.currentStock;
      const delta = finalActual - baseStock;

      actualBySupplyId.set(it.supplyId, finalActual);
      finalItems.push({
        supplyId: it.supplyId,
        name: it.name,
        type: it.type,
        previousStock: baseStock,
        newStock: finalActual,
        delta,
      });
    });

    const updatedSupplies = supplies.map((sup) =>
      actualBySupplyId.has(sup.id)
        ? { ...sup, stock: actualBySupplyId.get(sup.id) }
        : sup
    );

    setSupplies(updatedSupplies);
    setProducts(syncProductsWithSharedSupplies(products, updatedSupplies));

    const approvedLog = {
      id: `log-${Date.now()}`,
      date: reviewingInvUpdate.date,
      recordedAt: new Date().toLocaleString("es-SV"),
      vendorName: reviewingInvUpdate.vendorName,
      approvedBy: "Propietario",
      note: reviewingInvUpdate.note || "",
      items: finalItems,
    };

    setInventoryLogs([approvedLog, ...inventoryLogs]);
    setPendingInvUpdates(
      pendingInvUpdates.filter((p) => p.id !== reviewingInvUpdate.id)
    );
    setReviewingInvUpdate(null);
    setReviewActualMap({});
  };

  const handleRejectPendingInvUpdate = (pendingObj) => {
    const confirmed = window.confirm(
      `¿Rechazar y descartar la actualización de inventario enviada por ${pendingObj.vendorName}? No se aplicará al inventario actual.`
    );
    if (!confirmed) return;
    setPendingInvUpdates(
      pendingInvUpdates.filter((p) => p.id !== pendingObj.id)
    );
    if (reviewingInvUpdate?.id === pendingObj.id) {
      setReviewingInvUpdate(null);
    }
  };

  // --- VENTAS Y CARRITO ---
  const addToCart = (product) => {
    if (product.stock <= 0) return;

    const hasRecipe = Array.isArray(product.recipe) && product.recipe.length > 0;
    const isSharedBaseCategory =
      !hasRecipe &&
      (product.category === "Minutas" || product.category === "Licuados");

    const sameCategoryCartQty = cart
      .filter((item) => item.category === product.category)
      .reduce((sum, item) => sum + item.qty, 0);

    const existing = cart.find((item) => item.id === product.id);
    const currentItemQty = existing ? existing.qty : 0;

    if (!isSharedBaseCategory && currentItemQty >= product.stock) return;
    if (isSharedBaseCategory && sameCategoryCartQty >= product.stock) return;

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }

    setSelectedCartItemId(product.id);
    if (keypadMode === "qty") {
      setKeypadBuffer("");
    }
  };

  const updateCartQty = (id, delta) => {
    const prod = products.find((p) => p.id === id);
    const hasRecipe = Array.isArray(prod?.recipe) && prod.recipe.length > 0;
    const isSharedBaseCategory =
      prod &&
      !hasRecipe &&
      (prod.category === "Minutas" || prod.category === "Licuados");

    const sameCategoryCartQty = prod
      ? cart
          .filter((item) => item.category === prod.category)
          .reduce((sum, item) => sum + item.qty, 0)
      : 0;

    const updatedCart = cart
      .map((item) => {
        if (item.id === id) {
          const newQty = item.qty + delta;
          if (newQty <= 0) return null;
          if (
            delta > 0 &&
            isSharedBaseCategory &&
            sameCategoryCartQty >= prod.stock
          ) {
            return item;
          }
          if (prod && newQty > prod.stock) return item;
          return { ...item, qty: newQty };
        }
        return item;
      })
      .filter(Boolean);

    setCart(updatedCart);
    if (updatedCart.length === 0) {
      setSelectedCartItemId(null);
      setKeypadBuffer("");
    } else if (!updatedCart.some((it) => it.id === selectedCartItemId)) {
      setSelectedCartItemId(updatedCart[updatedCart.length - 1].id);
    }
  };

  // --- TECLADO POS EN PANTALLA ---
  const handleSwitchKeypadMode = (mode) => {
    setKeypadMode(mode);
    setKeypadBuffer(mode === "cash" ? cashGiven : "");
  };

  const applyKeypadValue = (nextBuffer) => {
    setKeypadBuffer(nextBuffer);
    if (keypadMode === "cash") {
      if (paymentMethod !== "Efectivo") {
        setPaymentMethod("Efectivo");
      }
      setCashGiven(nextBuffer);
    } else if (keypadMode === "qty" && cart.length > 0) {
      const targetId = selectedCartItemId || cart[cart.length - 1].id;
      const parsedQty = parseInt(nextBuffer, 10);
      if (!Number.isNaN(parsedQty)) {
        if (parsedQty <= 0) {
          updateCartQty(targetId, -999999);
        } else {
          const prod = products.find((p) => p.id === targetId);
          const maxAllowed = prod ? prod.stock : parsedQty;
          const finalQty = Math.min(parsedQty, maxAllowed);
          setCart(
            cart.map((it) =>
              it.id === targetId ? { ...it, qty: finalQty } : it
            )
          );
        }
      }
    }
  };

  const handlePosKeypadPress = (digit) => {
    if (digit === "." && (keypadBuffer.includes(".") || keypadMode === "qty")) {
      return;
    }
    if (keypadBuffer.length >= 7) return;
    applyKeypadValue(keypadBuffer + digit);
  };

  const handlePosKeypadBackspace = () => {
    applyKeypadValue(keypadBuffer.slice(0, -1));
  };

  const handlePosKeypadClear = () => {
    if (keypadMode === "cash") {
      setCashGiven("");
    }
    setKeypadBuffer("");
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cashNum = parseFloat(cashGiven);
  const changeAmount =
    paymentMethod === "Efectivo" && !Number.isNaN(cashNum)
      ? cashNum - cartTotal
      : 0;

  const generateNextSaleTxId = () => {
    const existingNums = sales
      .map((s) => {
        const match = String(s.saleTxId || "").match(/TRX-(\d+)/);
        return match ? parseInt(match[1], 10) : 0;
      })
      .filter((n) => !Number.isNaN(n));
    const maxNum =
      existingNums.length > 0 ? Math.max(...existingNums) : sales.length;
    return `TRX-${String(maxNum + 1).padStart(4, "0")}`;
  };

  const handleCompleteSale = () => {
    if (cart.length === 0) return;
    if (
      paymentMethod === "Efectivo" &&
      (Number.isNaN(cashNum) || cashNum < cartTotal)
    ) {
      alert("El monto en efectivo debe ser igual o mayor al total.");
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
        if (
          !hasRecipe &&
          (prod.category === "Minutas" || prod.category === "Licuados")
        ) {
          return prod;
        }
        const sold = cart.find((c) => c.id === prod.id);
        if (sold && !hasRecipe) {
          return { ...prod, stock: Math.max(0, prod.stock - sold.qty) };
        }
        return prod;
      }),
      updatedSupplies
    );
    setProducts(updatedProducts);

    const cleanTxCode =
      paymentMethod === "Transferencia" || paymentMethod === "Tarjeta"
        ? transactionCode.trim()
        : "";

    const newSale = {
      id: Date.now(),
      saleTxId: generateNextSaleTxId(),
      date: new Date().toLocaleString("es-SV"),
      items: cart,
      total: cartTotal,
      paymentMethod,
      transactionCode: cleanTxCode,
      cashGiven: paymentMethod === "Efectivo" ? cashNum : cartTotal,
      change: paymentMethod === "Efectivo" ? Math.max(0, changeAmount) : 0,
      observation: "",
      observationStatus: null,
    };

    setSales([newSale, ...sales]);
    setCart([]);
    setSelectedCartItemId(null);
    setCashGiven("");
    setKeypadBuffer("");
    setTransactionCode("");
    setSaleSuccess(true);
    setTimeout(() => setSaleSuccess(false), 3000);
  };

  // --- PRECIO Y STOCK INICIAL PROTEGIDOS ---
  const handleProtectedPriceChange = (productId, rawValue) => {
    if (!priceAndStockUnlocked) {
      openPasswordModal("priceAndStock");
      return;
    }
    const parsed = parseFloat(rawValue);
    setProducts(
      products.map((p) =>
        p.id === productId
          ? { ...p, price: Number.isNaN(parsed) ? 0 : parsed }
          : p
      )
    );
  };

  const handleProtectedStockChange = (productId, rawValue) => {
    if (!priceAndStockUnlocked) {
      openPasswordModal("priceAndStock");
      return;
    }
    const parsed = parseInt(rawValue, 10);
    const cleanVal = Number.isNaN(parsed) ? 0 : Math.max(0, parsed);
    const targetProd = products.find((p) => p.id === productId);

    if (!targetProd) return;

    const hasRecipe =
      Array.isArray(targetProd.recipe) && targetProd.recipe.length > 0;

    if (!hasRecipe && targetProd.category === "Minutas") {
      const nextSupplies = supplies.map((s) =>
        s.id === "s3" ? { ...s, stock: cleanVal } : s
      );
      setSupplies(nextSupplies);
      setProducts(syncProductsWithSharedSupplies(products, nextSupplies));
    } else if (!hasRecipe && targetProd.category === "Licuados") {
      const nextSupplies = supplies.map((s) =>
        s.id === "s1" ? { ...s, stock: cleanVal } : s
      );
      setSupplies(nextSupplies);
      setProducts(syncProductsWithSharedSupplies(products, nextSupplies));
    } else {
      setProducts(
        products.map((p) =>
          p.id === productId ? { ...p, stock: cleanVal } : p
        )
      );
    }
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProdName.trim()) return;
    if (!priceAndStockUnlocked) {
      openPasswordModal("priceAndStock");
      return;
    }

    const priceVal = parseFloat(newProdPrice) || 0;
    const cleanRecipe = newProdRecipe
      .map((r) => ({ supplyId: r.supplyId, qty: parseFloat(r.qty) || 0 }))
      .filter((r) => r.supplyId && r.qty > 0);

    const trayStock = supplies.find((s) => s.id === "s3")?.stock ?? 400;
    const cupStock = supplies.find((s) => s.id === "s1")?.stock ?? 600;
    const finalCategory = newProdCategory.trim() || "General";

    const initialStock =
      newProdStock !== ""
        ? Math.max(0, parseInt(newProdStock, 10) || 0)
        : finalCategory === "Minutas"
        ? trayStock
        : finalCategory === "Licuados"
        ? cupStock
        : 100;

    const created = {
      id: Date.now(),
      name: newProdName.trim(),
      category: finalCategory,
      price: priceVal,
      stock: initialStock,
      description: newProdDesc.trim(),
      recipe: cleanRecipe,
    };

    setProducts(syncProductsWithSharedSupplies([...products, created], supplies));
    setNewProdName("");
    setNewProdPrice("");
    setNewProdStock("");
    setNewProdDesc("");
    setNewProdRecipe([]);
    setNewSelectedSupplyQty("1");
  };

  // --- FINANCIERO ---
  const handleAddEmployeeSalary = (e) => {
    e.preventDefault();
    const cleanName = newEmpName.trim();
    const amt = parseFloat(newEmpAmount);
    if (!cleanName || Number.isNaN(amt) || amt <= 0) return;

    const newPayEntry = {
      id: `pay-${Date.now()}`,
      label: newEmpPayLabel.trim() || "Pago Salarial",
      dueDate: newEmpDueDate,
      amount: amt,
      note: newEmpNote.trim(),
      paid: false,
      paidDate: "",
    };

    const existingIndex = financial.employees.findIndex(
      (emp) => emp.name.toLowerCase() === cleanName.toLowerCase()
    );

    if (existingIndex >= 0) {
      setFinancial({
        ...financial,
        employees: financial.employees.map((emp, idx) =>
          idx === existingIndex
            ? { ...emp, payDates: [...emp.payDates, newPayEntry] }
            : emp
        ),
      });
    } else {
      setFinancial({
        ...financial,
        employees: [
          ...financial.employees,
          {
            id: `emp-${Date.now()}`,
            name: cleanName,
            startDate: newEmpStartDate,
            payDates: [newPayEntry],
          },
        ],
      });
    }

    setNewEmpName("");
    setNewEmpAmount("");
    setNewEmpNote("");
  };

  const handleDeleteEmployee = (empObj) => {
    const confirmed = window.confirm(
      `¿Eliminar a "${empObj.name}" y sus pagos salariales registrados?`
    );
    if (!confirmed) return;
    setFinancial({
      ...financial,
      employees: financial.employees.filter((emp) => emp.id !== empObj.id),
    });
  };

  const toggleEmployeePayment = (empId, payId) => {
    setFinancial({
      ...financial,
      employees: financial.employees.map((emp) => {
        if (emp.id !== empId) return emp;
        return {
          ...emp,
          payDates: emp.payDates.map((pd) =>
            pd.id === payId
              ? {
                  ...pd,
                  paid: !pd.paid,
                  paidDate: !pd.paid
                    ? new Date().toISOString().slice(0, 10)
                    : "",
                }
              : pd
          ),
        };
      }),
    });
  };

  const handleAddDebt = (e) => {
    e.preventDefault();
    const amt = parseFloat(newDebtAmount);
    if (!newDebtConcept.trim() || Number.isNaN(amt) || amt <= 0) return;

    setFinancial({
      ...financial,
      otherDebts: [
        ...financial.otherDebts,
        {
          id: `debt-${Date.now()}`,
          type: (newDebtType || "Otro").trim(),
          concept: newDebtConcept.trim(),
          amount: amt,
          date: newDebtDate,
          paid: false,
        },
      ],
    });
    setNewDebtConcept("");
    setNewDebtAmount("");
  };

  const openEditDebtModal = (debtObj) => {
    setEditingDebt(debtObj);
    setEditDebtType(debtObj.type || "Otro");
    setEditDebtConcept(debtObj.concept || "");
    setEditDebtAmount(String(debtObj.amount ?? ""));
    setEditDebtDate(debtObj.date || "2026-12-15");
  };

  const handleSaveEditedDebt = (e) => {
    e.preventDefault();
    if (!editingDebt || !editDebtConcept.trim()) return;
    const amt = parseFloat(editDebtAmount);
    if (Number.isNaN(amt) || amt < 0) return;

    setFinancial({
      ...financial,
      otherDebts: financial.otherDebts.map((d) =>
        d.id === editingDebt.id
          ? {
              ...d,
              type: (editDebtType || "Otro").trim(),
              concept: editDebtConcept.trim(),
              amount: amt,
              date: editDebtDate,
            }
          : d
      ),
    });
    setEditingDebt(null);
  };

  const handleDeleteDebt = (debtObj) => {
    const confirmed = window.confirm(
      `¿Eliminar "${debtObj.concept}" (${debtObj.type || "Otro"}) de Otros Pagos Programados y Deudas?`
    );
    if (!confirmed) return;

    setFinancial({
      ...financial,
      otherDebts: financial.otherDebts.filter((d) => d.id !== debtObj.id),
    });
  };

  const toggleDebtPaid = (debtId) => {
    setFinancial({
      ...financial,
      otherDebts: financial.otherDebts.map((d) =>
        d.id === debtId ? { ...d, paid: !d.paid } : d
      ),
    });
  };

  const handleAddReinvestment = (e) => {
    e.preventDefault();
    const amt = parseFloat(newReinvAmount);
    if (!newReinvConcept.trim() || Number.isNaN(amt) || amt <= 0) return;

    setFinancial({
      ...financial,
      reinvestments: [
        {
          id: `reinv-${Date.now()}`,
          concept: newReinvConcept.trim(),
          category: newReinvCategory.trim() || "General",
          amount: amt,
          date: newReinvDate,
        },
        ...financial.reinvestments,
      ],
    });
    setNewReinvConcept("");
    setNewReinvAmount("");
  };

  // --- IMPORTAR / ACTUALIZAR DESDE EXCEL ---
  const handleTriggerImportExcel = () => {
    if (!priceAndStockUnlocked) {
      openPasswordModal("priceAndStock");
      return;
    }
    fileInputRef.current?.click();
  };

  const handleImportExcel = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!window.XLSX) {
      alert("La librería Excel aún está cargando. Intenta de nuevo en unos segundos.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const XLSX = window.XLSX;
        const data = new Uint8Array(evt.target.result);
        const workbook = XLSX.read(data, { type: "array" });

        let nextSupplies = supplies;
        let nextProducts = products;
        const summaryParts = [];

        const invSheetName = workbook.SheetNames.find((n) =>
          ["inventario", "inventario of."].includes(n.toLowerCase().trim())
        );
        if (invSheetName) {
          const rows = XLSX.utils.sheet_to_json(workbook.Sheets[invSheetName], {
            defval: "",
          });
          if (rows.length > 0) {
            const supMap = new Map();
            rows.forEach((row) => {
              const name = String(
                row.Detalle || row.Insumo || row.Nombre || ""
              ).trim();
              if (!name) return;
              const type = String(row.Tipo || "Materia Prima").trim();
              const rawStock =
                row["Total disponible"] !== ""
                  ? row["Total disponible"]
                  : row.Stock;
              const stockNum = parseFloat(rawStock);
              const unitsBought =
                parseFloat(row["Unidades compradas"] ?? row.Unidades ?? 0) || 0;
              const qtyPerUnit =
                parseFloat(
                  row["Trae por unidad"] ?? row["Por unidad"] ?? 1
                ) || 1;
              const unitPrice =
                parseFloat(
                  row["Precio por unidad ($)"] ?? row["Precio unidad"] ?? 0
                ) || 0;

              supMap.set(name.toLowerCase(), {
                name,
                type,
                stock: Number.isNaN(stockNum) ? 0 : Math.max(0, stockNum),
                unitsBought,
                qtyPerUnit,
                unitPrice,
              });
            });

            const mergedSupplies = supplies.map((sup) => {
              const hit = supMap.get(sup.name.toLowerCase());
              if (hit) {
                supMap.delete(sup.name.toLowerCase());
                return {
                  ...sup,
                  type: hit.type || sup.type,
                  stock: hit.stock,
                  unitsBought: hit.unitsBought,
                  qtyPerUnit: hit.qtyPerUnit,
                  unitPrice: hit.unitPrice,
                };
              }
              return sup;
            });

            supMap.forEach((addedSup, idx) => {
              mergedSupplies.push({
                id: `sup-imp-${Date.now()}-${idx}`,
                name: addedSup.name,
                type: addedSup.type,
                stock: addedSup.stock,
                unitsBought: addedSup.unitsBought,
                qtyPerUnit: addedSup.qtyPerUnit,
                unitPrice: addedSup.unitPrice,
              });
            });

            nextSupplies = mergedSupplies;
            setSupplies(nextSupplies);
            summaryParts.push(`Inventario (${rows.length})`);
          }
        }

        const menuSheetName = workbook.SheetNames.find(
          (n) => n.toLowerCase().trim() === "menu"
        );
        if (menuSheetName) {
          const rows = XLSX.utils.sheet_to_json(workbook.Sheets[menuSheetName], {
            defval: "",
          });
          if (rows.length > 0) {
            const prodMap = new Map();
            rows.forEach((row) => {
              const name = String(row.Producto || row.Nombre || "").trim();
              if (!name) return;
              const category = String(
                row.Categoria || row.Categoría || "General"
              ).trim();
              const rawPrice =
                row["Nuevo precio"] !== "" && row["Nuevo precio"] !== undefined
                  ? row["Nuevo precio"]
                  : row.Precio;
              const priceNum = parseFloat(rawPrice);
              const stockNum = parseInt(row.Stock, 10);

              prodMap.set(name.toLowerCase(), {
                name,
                category,
                price: Number.isNaN(priceNum) ? 0 : priceNum,
                stock: Number.isNaN(stockNum) ? 0 : Math.max(0, stockNum),
              });
            });

            const mergedProducts = products.map((p) => {
              const hit = prodMap.get(p.name.toLowerCase());
              if (hit) {
                prodMap.delete(p.name.toLowerCase());
                return {
                  ...p,
                  category: hit.category || p.category,
                  price: hit.price,
                  stock: Number.isNaN(hit.stock) ? p.stock : hit.stock,
                };
              }
              return p;
            });

            prodMap.forEach((addedP, idx) => {
              mergedProducts.push({
                id: Date.now() + idx,
                name: addedP.name,
                category: addedP.category,
                price: addedP.price,
                stock: addedP.stock,
                description: "",
                recipe: [],
              });
            });

            nextProducts = syncProductsWithSharedSupplies(
              mergedProducts,
              nextSupplies
            );
            setProducts(nextProducts);
            summaryParts.push(`Menú (${rows.length})`);
          }
        } else {
          setProducts(syncProductsWithSharedSupplies(nextProducts, nextSupplies));
        }

        const debtsSheetName = workbook.SheetNames.find(
          (n) => n.toLowerCase().trim() === "pagos_programados"
        );
        if (debtsSheetName) {
          const rows = XLSX.utils.sheet_to_json(
            workbook.Sheets[debtsSheetName],
            { defval: "" }
          );
          const parsedDebts = rows
            .filter((r) => String(r.Concepto || "").trim().length > 0)
            .map((r, idx) => ({
              id: `imp-debt-${Date.now()}-${idx}`,
              type: String(r.Tipo || "Otro").trim(),
              concept: String(r.Concepto || "").trim(),
              date: String(r.Fecha || "2026-12-15").trim(),
              amount: parseFloat(r.Monto ?? 0) || 0,
              paid: String(r.Estado || "").toLowerCase().includes("pagad"),
            }));

          if (parsedDebts.length > 0) {
            setFinancial((prev) => ({ ...prev, otherDebts: parsedDebts }));
            summaryParts.push(`Pagos/Deudas (${parsedDebts.length})`);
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
        alert(
          "No se pudo importar el archivo Excel. Verifica que sea un .xlsx o .xls válido."
        );
      } finally {
        e.target.value = "";
      }
    };

    reader.readAsArrayBuffer(file);
  };

  // --- CÁLCULOS FINANCIEROS Y DE INVERSIÓN EN INSUMOS ---
  const totalSold = sales.reduce((acc, s) => acc + s.total, 0);

  const totalSupplyPurchasesAmount = supplyPurchases.reduce(
    (sum, rec) => sum + (parseFloat(rec.totalPrice) || 0),
    0
  );

  const currentInventoryPurchaseValue = supplies.reduce((sum, sup) => {
    const m = computeSupplyPurchaseMetrics(sup);
    return sum + m.totalPrice;
  }, 0);

  const totalInvestedInSupplies =
    totalSupplyPurchasesAmount > 0
      ? totalSupplyPurchasesAmount
      : currentInventoryPurchaseValue;

  const grossProfitVsSupplies = totalSold - totalInvestedInSupplies;

  const totalCashSales = sales
    .filter((s) => s.paymentMethod === "Efectivo")
    .reduce((acc, s) => acc + s.total, 0);

  const totalDigitalSales = totalSold - totalCashSales;

  const totalReinvestments = financial.reinvestments.reduce(
    (sum, r) => sum + (parseFloat(r.amount) || 0),
    0
  );

  const pendingEmployeePay = financial.employees.reduce((sum, emp) => {
    return (
      sum +
      emp.payDates
        .filter((pd) => !pd.paid)
        .reduce((s, pd) => s + (parseFloat(pd.amount) || 0), 0)
    );
  }, 0);

  const paidEmployeePay = financial.employees.reduce((sum, emp) => {
    return (
      sum +
      emp.payDates
        .filter((pd) => pd.paid)
        .reduce((s, pd) => s + (parseFloat(pd.amount) || 0), 0)
    );
  }, 0);

  const pendingOtherDebts = financial.otherDebts
    .filter((d) => !d.paid)
    .reduce((sum, d) => sum + (parseFloat(d.amount) || 0), 0);

  const paidOtherDebts = financial.otherDebts
    .filter((d) => d.paid)
    .reduce((sum, d) => sum + (parseFloat(d.amount) || 0), 0);

  const totalPaymentsMade = paidEmployeePay + paidOtherDebts;
  const totalPendingDebtsAndSalaries = pendingEmployeePay + pendingOtherDebts;

  const scheduledPendingPayments = [
    ...financial.employees.flatMap((emp) =>
      emp.payDates
        .filter((pd) => !pd.paid && (parseFloat(pd.amount) || 0) > 0)
        .map((pd) => ({
          uid: `emp-${emp.id}-${pd.id}`,
          kind: "Salario",
          title: `${emp.name} — ${pd.label}`,
          subtitle: pd.note || `Inicio: ${emp.startDate}`,
          dueDate: pd.dueDate || "9999-12-31",
          amount: parseFloat(pd.amount) || 0,
          onMarkPaid: () => toggleEmployeePayment(emp.id, pd.id),
        }))
    ),
    ...financial.otherDebts
      .filter((d) => !d.paid && (parseFloat(d.amount) || 0) > 0)
      .map((d) => ({
        uid: `debt-${d.id}`,
        kind: d.type || "Otro",
        title: d.concept,
        subtitle: "Pago programado",
        dueDate: d.date || "9999-12-31",
        amount: parseFloat(d.amount) || 0,
        onMarkPaid: () => toggleDebtPaid(d.id),
      })),
  ].sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  const pendingObservationsCount = sales.filter(
    (s) => s.observationStatus === "pending" && s.observation
  ).length;

  const netCashInDrawer =
    totalCashSales - totalReinvestments - totalPaymentsMade;

  const availableCash = totalSold - totalReinvestments - totalPaymentsMade;

  const goalTarget = parseFloat(financial.goal) || 7000;
  const netTowardGoal =
    totalSold -
    totalPendingDebtsAndSalaries -
    totalReinvestments -
    totalPaymentsMade;
  const remainingForGoal = Math.max(0, goalTarget - netTowardGoal);
  const goalProgressPct = Math.min(
    100,
    Math.max(0, (netTowardGoal / (goalTarget || 1)) * 100)
  );

  // --- EXPORTAR EXCEL CON INVERSIÓN, GANANCIAS Y TENDENCIA ---
  const exportToExcel = () => {
    if (!window.XLSX) {
      alert("La librería Excel aún está cargando. Intenta de nuevo en unos segundos.");
      return;
    }
    const XLSX = window.XLSX;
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
          Concepto: "Total Vendido (Ganancia Bruta / Ingresos)",
          Monto_USD: Number(totalSold.toFixed(2)),
        },
        {
          Concepto: "Total Invertido en Materiales e Insumos",
          Monto_USD: Number(totalInvestedInSupplies.toFixed(2)),
        },
        {
          Concepto: "Diferencia (Total Vendido - Invertido en Insumos)",
          Monto_USD: Number(grossProfitVsSupplies.toFixed(2)),
        },
        {
          Concepto: "Reinversiones / Gastos Operativos",
          Monto_USD: Number(totalReinvestments.toFixed(2)),
        },
        {
          Concepto: "Pagos Realizados (Salarios y Deudas Pagadas)",
          Monto_USD: Number(totalPaymentsMade.toFixed(2)),
        },
        {
          Concepto: "Deudas y Salarios Pendientes",
          Monto_USD: Number(totalPendingDebtsAndSalaries.toFixed(2)),
        },
        {
          Concepto: "Resultado Neto hacia Meta",
          Monto_USD: Number(netTowardGoal.toFixed(2)),
        },
      ]),
      "Resumen_Inversion_Ganancias"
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
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat =
      categoryFilter === "Todos" || p.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const getSupplyName = (id) =>
    supplies.find((s) => s.id === id)?.name || id;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-800">
      <datalist id="categorias-existentes">
        {availableCategories.map((cat) => (
          <option key={cat} value={cat} />
        ))}
      </datalist>

      <datalist id="tipos-deuda-existentes">
        {availableDebtTypes.map((tp) => (
          <option key={tp} value={tp} />
        ))}
      </datalist>

      {/* MODAL PARA EDITAR / REGISTRAR COMPRA DE INSUMO */}
      {editingSupply && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveEditedSupply}
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 space-y-4"
          >
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Editar / Registrar Compra de Insumo
                </h3>
                <p className="text-xs text-slate-500">
                  Stock actual: <strong>{editingSupply.stock}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingSupply(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Nombre del insumo
                </label>
                <input
                  type="text"
                  required
                  value={editSupName}
                  onChange={(e) => setEditSupName(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-xl text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Tipo
                </label>
                <select
                  value={editSupType}
                  onChange={(e) => setEditSupType(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-xl text-sm bg-white"
                >
                  <option value="Materia Prima">Materia Prima</option>
                  <option value="Empaques">Empaques</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Modo de actualización
                </label>
                <select
                  value={editSupMode}
                  onChange={(e) => setEditSupMode(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-xl text-sm bg-white font-semibold"
                >
                  <option value="add">Sumar compra al stock actual</option>
                  <option value="set">Fijar stock total directo</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Fecha de compra
                </label>
                <input
                  type="date"
                  value={editSupDate}
                  onChange={(e) => setEditSupDate(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-xl text-sm"
                />
              </div>
            </div>

            {editSupMode === "add" ? (
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Unidades compradas
                  </label>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    value={editSupUnitsBought}
                    onChange={(e) => setEditSupUnitsBought(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded-xl text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Trae cada unidad
                  </label>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    value={editSupQtyPerUnit}
                    onChange={(e) => setEditSupQtyPerUnit(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded-xl text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Precio por unidad ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={editSupUnitPrice}
                    onChange={(e) => setEditSupUnitPrice(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded-xl text-sm font-bold"
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Stock total directo
                </label>
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={editSupDirectStock}
                  onChange={(e) => setEditSupDirectStock(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-xl text-sm font-bold"
                />
              </div>
            )}

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-600">Piezas de esta compra:</span>
                <span className="font-extrabold text-slate-900">
                  {editAddedPieces}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Precio total de compra:</span>
                <span className="font-extrabold text-blue-800">
                  ${editTotalPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Costo por pieza:</span>
                <span className="font-bold text-slate-800">
                  ${editCostPerPiece.toFixed(4)}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingSupply(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-sm font-bold"
              >
                Guardar Insumo
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL PARA EDITAR PAGO PROGRAMADO / DEUDA */}
      {editingDebt && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveEditedDebt}
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4"
          >
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Editar Pago Programado / Deuda
                </h3>
                <p className="text-xs text-slate-500">
                  Modifica el tipo, concepto, fecha o monto
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingDebt(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Tipo
                </label>
                <input
                  type="text"
                  required
                  list="tipos-deuda-existentes"
                  value={editDebtType}
                  onChange={(e) => setEditDebtType(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Concepto
                </label>
                <input
                  type="text"
                  required
                  value={editDebtConcept}
                  onChange={(e) => setEditDebtConcept(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Fecha
                  </label>
                  <input
                    type="date"
                    required
                    value={editDebtDate}
                    onChange={(e) => setEditDebtDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Monto ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={editDebtAmount}
                    onChange={(e) => setEditDebtAmount(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-sm font-bold text-right"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingDebt(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-sm font-bold"
              >
                Guardar Cambios
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL DE CONTRASEÑA */}
      {pendingAction && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handlePasswordSubmit}
            className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-sm w-full p-6 space-y-4"
          >
            <div className="flex items-center gap-2 text-blue-800 font-bold text-lg">
              <Lock size={20} />
              <span>
                {pendingAction === "financial"
                  ? "Acceso a Financiero"
                  : pendingAction === "deleteSale"
                  ? "Desbloquear Eliminación de Ventas"
                  : pendingAction === "editSale"
                  ? "Desbloquear Edición de Ventas"
                  : pendingAction === "reviewObservation"
                  ? "Validar Observación"
                  : pendingAction === "deleteProduct"
                  ? "Desbloquear Eliminación de Producto"
                  : pendingAction === "deleteSupply"
                  ? "Desbloquear Eliminación de Insumo"
                  : pendingAction === "reviewInvUpdate"
                  ? "Aprobación del Propietario"
                  : "Desbloquear Modificación de Inventario"}
              </span>
            </div>
            <p className="text-sm text-slate-600">
              {pendingAction === "financial"
                ? "Ingresa la contraseña del dueño para acceder al panel financiero."
                : pendingAction === "deleteSale"
                ? "Ingresa la contraseña del dueño para eliminar ventas y devolver su stock."
                : pendingAction === "editSale"
                ? "Ingresa la contraseña del dueño para modificar ventas registradas."
                : pendingAction === "reviewObservation"
                ? "Ingresa la contraseña del dueño para revisar y aprobar esta observación."
                : pendingAction === "deleteProduct"
                ? "Ingresa la contraseña del dueño para eliminar productos del menú."
                : pendingAction === "deleteSupply"
                ? "Ingresa la contraseña del dueño para eliminar insumos del inventario."
                : pendingAction === "reviewInvUpdate"
                ? "Ingresa la contraseña del propietario para revisar y aprobar la actualización de inventario."
                : "Ingresa la contraseña del dueño para modificar productos, insumos, precios o stock."}
            </p>
            <input
              type="password"
              autoFocus
              placeholder="Contraseña"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {passwordError && (
              <p className="text-xs text-red-600 font-semibold">
                {passwordError}
              </p>
            )}
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={clearPendingState}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-blue-800 text-white text-sm font-semibold hover:bg-blue-900"
              >
                Entrar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL PARA QUE EL VENDEDOR ESCRIBA OBSERVACIÓN EN UNA VENTA */}
      {obsSaleTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveSellerObservation}
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4"
          >
            <div className="flex justify-between items-center border-b pb-3">
              <div className="flex items-center gap-2 text-amber-600">
                <Lightbulb size={22} />
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Observación de Venta ({obsSaleTarget.saleTxId || "TRX"})
                  </h3>
                  <p className="text-xs text-slate-500">
                    {obsSaleTarget.date} · Total: $
                    {Number(obsSaleTarget.total).toFixed(2)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setObsSaleTarget(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Comentario u observación del vendedor
              </label>
              <textarea
                rows={4}
                autoFocus
                required
                placeholder="Ej. El cliente pidió cambio de sabor, se entregó producto extra, error en cobro..."
                value={obsTextInput}
                onChange={(e) => setObsTextInput(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Esta nota quedará marcada hasta que el dueño la valide o
                apruebe.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setObsSaleTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-sm font-bold flex items-center gap-1.5"
              >
                <Lightbulb size={16} /> Guardar Observación
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL PARA QUE EL DUEÑO VALIDE, CAMBIE O APRUEBE LA OBSERVACIÓN */}
      {reviewObsSaleTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => handleApproveAndResolveObservation(e, false)}
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 space-y-4"
          >
            <div className="flex justify-between items-center border-b pb-3">
              <div className="flex items-center gap-2 text-blue-800">
                <Lightbulb size={22} className="text-amber-500" />
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Validar Observación ({reviewObsSaleTarget.saleTxId || "TRX"})
                  </h3>
                  <p className="text-xs text-slate-500">
                    {reviewObsSaleTarget.date} · Total: $
                    {Number(reviewObsSaleTarget.total).toFixed(2)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReviewObsSaleTarget(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-700">
              <span className="font-bold">Productos de la venta: </span>
              {reviewObsSaleTarget.items
                .map((i) => `${i.qty}x ${i.name}`)
                .join(", ")}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Observación registrada (puedes editarla antes de aprobar)
              </label>
              <textarea
                rows={3}
                value={reviewObsTextInput}
                onChange={(e) => setReviewObsTextInput(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setReviewObsSaleTarget(null)}
                className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={(e) => handleApproveAndResolveObservation(e, true)}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold flex items-center gap-1"
              >
                <Pencil size={14} /> Aprobar y Modificar Venta
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-bold flex items-center gap-1"
              >
                <Check size={15} /> Aprobar y Quitar Aviso
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL PARA EDITAR PRODUCTO Y SUS INSUMOS VINCULADOS */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveEditedProduct}
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Editar Producto e Insumos Vinculados
                </h3>
                <p className="text-xs text-slate-500">
                  Define qué insumos ocupa por cada 1 unidad vendida de este
                  producto.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Nombre del producto
                </label>
                <input
                  type="text"
                  required
                  value={editProdName}
                  onChange={(e) => setEditProdName(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Categoría (elige o escribe)
                </label>
                <input
                  type="text"
                  required
                  list="categorias-existentes"
                  value={editProdCategory}
                  onChange={(e) => setEditProdCategory(e.target.value)}
                  placeholder="Elige o escribe una categoría"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Precio ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={editProdPrice}
                  onChange={(e) => setEditProdPrice(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-sm font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Stock / Disponibilidad
                </label>
                <input
                  type="number"
                  value={editProdStock}
                  onChange={(e) => setEditProdStock(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-sm font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Descripción (opcional)
              </label>
              <input
                type="text"
                value={editProdDesc}
                onChange={(e) => setEditProdDesc(e.target.value)}
                placeholder="Ingredientes o detalle del producto"
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-sm"
              />
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-slate-700 flex items-center gap-1.5">
                  <Layers size={15} className="text-blue-700" /> Insumos que
                  ocupa este producto (por unidad)
                </span>
              </div>

              <div className="flex flex-wrap gap-2 items-end">
                <div className="flex-1 min-w-[180px]">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Insumo
                  </label>
                  <select
                    value={editSelectedSupplyId}
                    onChange={(e) => setEditSelectedSupplyId(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white text-sm"
                  >
                    {supplies.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} (Disp: {s.stock})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="w-28">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Cantidad / ud
                  </label>
                  <input
                    type="number"
                    step="any"
                    min="0.01"
                    value={editSelectedSupplyQty}
                    onChange={(e) => setEditSelectedSupplyQty(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white text-sm font-semibold"
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addSupplyToRecipe(
                      editProdRecipe,
                      setEditProdRecipe,
                      editSelectedSupplyId,
                      editSelectedSupplyQty
                    )
                  }
                  className="bg-blue-700 hover:bg-blue-800 text-white px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1"
                >
                  <Plus size={15} /> Vincular Insumo
                </button>
              </div>

              {editProdRecipe.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Sin insumos personalizados: al vender descontará la regla base
                  si es Minutas o Licuados, o solo su stock propio.
                </p>
              ) : (
                <div className="space-y-2">
                  {editProdRecipe.map((r) => (
                    <div
                      key={r.supplyId}
                      className="flex justify-between items-center gap-2 bg-white p-2.5 rounded-lg border border-slate-200 text-sm"
                    >
                      <span className="font-semibold text-slate-800">
                        {getSupplyName(r.supplyId)}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500">Ocupa:</span>
                        <input
                          type="number"
                          step="any"
                          min="0"
                          value={r.qty}
                          onChange={(e) =>
                            updateRecipeItemQty(
                              editProdRecipe,
                              setEditProdRecipe,
                              r.supplyId,
                              e.target.value
                            )
                          }
                          className="w-20 p-1 border border-slate-300 rounded text-right text-xs font-bold"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            removeSupplyFromRecipe(
                              editProdRecipe,
                              setEditProdRecipe,
                              r.supplyId
                            )
                          }
                          className="text-red-600 hover:bg-red-50 p-1 rounded"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-sm font-bold"
              >
                Guardar Producto
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL PARA MODIFICAR UNA VENTA */}
      {editingSale && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveEditedSale}
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Modificar Venta ({editingSale.saleTxId || "TRX"})
                </h3>
                <p className="text-xs text-slate-500">
                  Registrada el {editingSale.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingSale(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-2.5">
              <label className="block text-xs font-bold uppercase text-slate-500">
                Cantidades por producto (0 elimina el producto de la venta)
              </label>
              {editSaleItems.map((it) => (
                <div
                  key={it.id}
                  className="flex justify-between items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-slate-800">
                      {it.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      ${Number(it.price).toFixed(2)} c/u · {it.category}
                    </p>
                  </div>
                  <input
                    type="number"
                    min="0"
                    value={it.qty}
                    onChange={(e) =>
                      handleUpdateEditItemQty(it.id, e.target.value)
                    }
                    className="w-20 p-1.5 border border-slate-300 rounded-lg bg-white text-right font-bold"
                  />
                  <div className="w-20 text-right font-bold text-sm text-slate-900">
                    $
                    {(
                      Number(it.price) * (parseInt(it.qty, 10) || 0)
                    ).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Método de Pago
                </label>
                <select
                  value={editSaleMethod}
                  onChange={(e) => setEditSaleMethod(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-sm font-semibold"
                >
                  <option value="Efectivo">Efectivo</option>
                  <option value="Transferencia">Transferencia</option>
                  <option value="Tarjeta">Tarjeta</option>
                </select>
              </div>

              {editSaleMethod === "Efectivo" && (
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Efectivo recibido ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={editSaleCashGiven}
                    onChange={(e) => setEditSaleCashGiven(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-sm font-bold text-right"
                  />
                </div>
              )}

              {(editSaleMethod === "Transferencia" ||
                editSaleMethod === "Tarjeta") && (
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Ref. bancaria / tarjeta
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. REF-948271"
                    value={editSaleTxCode}
                    onChange={(e) => setEditSaleTxCode(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-sm font-semibold"
                  />
                </div>
              )}
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex justify-between items-center">
              <span className="font-bold text-slate-700">Nuevo Total:</span>
              <span className="text-xl font-extrabold text-blue-800">
                ${editedSaleTotal.toFixed(2)}
              </span>
            </div>

            {editSaleMethod === "Efectivo" && (
              <div className="flex justify-between items-center text-sm px-1">
                <span className="text-slate-600 font-medium">Cambio:</span>
                <span className="font-extrabold text-green-700">
                  $
                  {editedChangeAmount > 0
                    ? editedChangeAmount.toFixed(2)
                    : "0.00"}
                </span>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingSale(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-sm font-bold"
              >
                Guardar Cambios
              </button>
            </div>
          </form>
        </div>
      )}

      {/* VENTANA EMERGENTE VENDEDOR: ACTUALIZAR INVENTARIO (SIN CONTRASEÑA) */}
      {updateInvModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmitVendorInventoryUpdate}
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-4xl w-full max-h-[90vh] flex flex-col"
          >
            <div className="p-5 border-b flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Actualizar Inventario — Registro de Vendedor
                </h3>
                <p className="text-xs text-slate-500">
                  Coloca lo actual en cada insumo y el nombre del vendedor.
                  Requerirá aprobación del propietario para contar en el
                  inventario actual.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setUpdateInvModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5 border-b bg-slate-50 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nombre del vendedor *
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  placeholder="Nombre del vendedor..."
                  value={invVendorName}
                  onChange={(e) => setInvVendorName(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-xl bg-white text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Fecha del conteo
                </label>
                <input
                  type="date"
                  required
                  value={invUpdateDate}
                  onChange={(e) => setInvUpdateDate(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-xl bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nota / Observación
                </label>
                <input
                  type="text"
                  placeholder="Ej. Conteo de cierre o turno"
                  value={invUpdateNote}
                  onChange={(e) => setInvUpdateNote(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-xl bg-white text-sm"
                />
              </div>
            </div>

            <div className="p-5 overflow-y-auto flex-1">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-slate-100 border-b text-xs uppercase text-slate-600 sticky top-0">
                  <tr>
                    <th className="p-2.5">Material / Insumo</th>
                    <th className="p-2.5">Stock actual</th>
                    <th className="p-2.5">Lo actual</th>
                    <th className="p-2.5">Diferencia (+ / -)</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {supplies.map((sup) => {
                    const rawVal = invDraftInputs[sup.id] ?? "";
                    const hasVal =
                      rawVal !== "" && !Number.isNaN(parseFloat(rawVal));
                    const actualNum = hasVal
                      ? Math.max(0, parseFloat(rawVal))
                      : null;
                    const diffNum = hasVal ? actualNum - sup.stock : null;

                    return (
                      <tr key={sup.id} className="hover:bg-slate-50">
                        <td className="p-2.5">
                          <p className="font-semibold text-slate-900">
                            {sup.name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {sup.type}
                          </p>
                        </td>
                        <td className="p-2.5 font-bold text-slate-700">
                          {sup.stock}
                        </td>
                        <td className="p-2.5">
                          <input
                            type="number"
                            step="any"
                            min="0"
                            placeholder="—"
                            value={rawVal}
                            onChange={(e) =>
                              setInvDraftInputs({
                                ...invDraftInputs,
                                [sup.id]: e.target.value,
                              })
                            }
                            className="w-28 p-1.5 border border-slate-300 rounded-lg bg-white font-semibold"
                          />
                        </td>
                        <td className="p-2.5">
                          {diffNum === null ? (
                            <span className="text-xs text-slate-400">—</span>
                          ) : (
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                                diffNum > 0
                                  ? "bg-emerald-100 text-emerald-800"
                                  : diffNum < 0
                                  ? "bg-red-100 text-red-800"
                                  : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {formatSignedDelta(diffNum)}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t bg-slate-50 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setUpdateInvModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium hover:bg-white"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-bold"
              >
                Guardar y Enviar a Aprobación
              </button>
            </div>
          </form>
        </div>
      )}

      {/* VENTANA EMERGENTE PROPIETARIO: APROBAR ACTUALIZACIÓN DE INVENTARIO */}
      {reviewingInvUpdate && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleApproveInventoryUpdate}
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-4xl w-full max-h-[90vh] flex flex-col"
          >
            <div className="p-5 border-b flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Aprobar Actualización de Inventario
                </h3>
                <p className="text-xs text-slate-500">
                  Vendedor: <strong>{reviewingInvUpdate.vendorName}</strong> ·
                  Fecha: {reviewingInvUpdate.date} · Enviado:{" "}
                  {reviewingInvUpdate.submittedAt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewingInvUpdate(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            {reviewingInvUpdate.note && (
              <div className="px-5 py-2.5 bg-amber-50 border-b border-amber-200 text-xs text-amber-950">
                <strong>Nota del vendedor:</strong> {reviewingInvUpdate.note}
              </div>
            )}

            <div className="p-5 overflow-y-auto flex-1">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-slate-100 border-b text-xs uppercase text-slate-600 sticky top-0">
                  <tr>
                    <th className="p-2.5">Insumo</th>
                    <th className="p-2.5">Stock en sistema</th>
                    <th className="p-2.5">Lo actual (editable)</th>
                    <th className="p-2.5">Diferencia (+ / -)</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {reviewingInvUpdate.items.map((it) => {
                    const liveSup = supplies.find((s) => s.id === it.supplyId);
                    const baseStock = liveSup ? liveSup.stock : it.currentStock;
                    const rawVal =
                      reviewActualMap[it.supplyId] ?? String(it.actualStock);
                    const parsedVal = parseFloat(rawVal);
                    const finalActual =
                      !Number.isNaN(parsedVal) && parsedVal >= 0
                        ? parsedVal
                        : it.actualStock;
                    const diffVal = finalActual - baseStock;

                    return (
                      <tr key={it.supplyId} className="hover:bg-slate-50">
                        <td className="p-2.5 font-semibold text-slate-900">
                          {it.name}
                        </td>
                        <td className="p-2.5 font-bold text-slate-700">
                          {baseStock}
                        </td>
                        <td className="p-2.5">
                          <input
                            type="number"
                            step="any"
                            min="0"
                            value={rawVal}
                            onChange={(e) =>
                              setReviewActualMap({
                                ...reviewActualMap,
                                [it.supplyId]: e.target.value,
                              })
                            }
                            className="w-28 p-1.5 border border-slate-300 rounded-lg bg-white font-bold"
                          />
                        </td>
                        <td className="p-2.5">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                              diffVal > 0
                                ? "bg-emerald-100 text-emerald-800"
                                : diffVal < 0
                                ? "bg-red-100 text-red-800"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {formatSignedDelta(diffVal)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t bg-slate-50 flex flex-wrap justify-between items-center gap-2">
              <button
                type="button"
                onClick={() => handleRejectPendingInvUpdate(reviewingInvUpdate)}
                className="px-4 py-2 rounded-xl border border-red-300 bg-red-50 text-red-700 hover:bg-red-100 text-xs font-bold"
              >
                Rechazar Registro
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setReviewingInvUpdate(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium hover:bg-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center gap-1.5"
                >
                  <ShieldCheck size={16} /> Aprobar y Aplicar al Inventario
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* HEADER */}
      <header className="bg-blue-800 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap justify-between items-center gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              🍧 Minutas el Chele
            </h1>
            <p className="text-xs text-blue-200">
              Ventas, Inventario Diario y Control Financiero
            </p>
          </div>

          <nav className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab("pos")}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === "pos"
                  ? "bg-white text-blue-800 shadow"
                  : "bg-blue-900/70 hover:bg-blue-700"
              }`}
            >
              <ShoppingCart size={17} /> Ventas
            </button>

            <button
              onClick={() => setActiveTab("inventory")}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === "inventory"
                  ? "bg-white text-blue-800 shadow"
                  : "bg-blue-900/70 hover:bg-blue-700"
              }`}
            >
              <Package size={17} /> Inventario
              {pendingInvUpdates.length > 0 && (
                <span className="ml-1 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-400 text-slate-950">
                  {pendingInvUpdates.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("history")}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === "history"
                  ? "bg-white text-blue-800 shadow"
                  : "bg-blue-900/70 hover:bg-blue-700"
              }`}
            >
              <History size={17} /> Historial Ventas ({sales.length})
              {pendingObservationsCount > 0 && (
                <span className="ml-1 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-400 text-slate-950">
                  <Lightbulb size={11} /> {pendingObservationsCount}
                </span>
              )}
            </button>

            <button
              onClick={() =>
                financialUnlocked
                  ? setActiveTab("financial")
                  : openPasswordModal("financial")
              }
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === "financial"
                  ? "bg-amber-400 text-slate-950 shadow"
                  : "bg-blue-900/70 hover:bg-blue-700 text-amber-200"
              }`}
            >
              {financialUnlocked ? <Unlock size={16} /> : <Lock size={16} />}
              Financiero
            </button>
          </nav>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl w-full mx-auto p-4 flex-1">
        {/* 1. VENTAS */}
        {activeTab === "pos" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* CATÁLOGO DE PRODUCTOS */}
            <div
              className={`${
                cart.length > 0 ? "lg:col-span-7" : "lg:col-span-9"
              } space-y-4 transition-all`}
            >
              <div className="flex flex-wrap gap-3 items-center justify-between">
                <div className="relative flex-1 min-w-[220px]">
                  <Search
                    className="absolute left-3 top-3 text-slate-400"
                    size={19}
                  />
                  <input
                    type="text"
                    placeholder="Buscar producto..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {["Todos", ...availableCategories].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                        categoryFilter === cat
                          ? "bg-blue-700 text-white border-blue-700"
                          : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  cart.length > 0 ? "xl:grid-cols-3" : "md:grid-cols-3"
                } gap-4`}
              >
                {filteredProducts.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => addToCart(product)}
                    disabled={product.stock <= 0}
                    className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between min-h-[135px] ${
                      product.stock > 0
                        ? "bg-white border-slate-200 hover:border-blue-600 hover:shadow-md active:scale-[0.99]"
                        : "bg-slate-200 border-slate-300 opacity-60 cursor-not-allowed"
                    }`}
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
                        {product.category}
                      </span>
                      <h3 className="font-bold text-slate-900 mt-1.5">
                        {product.name}
                      </h3>
                      {product.description && (
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                          {product.description}
                        </p>
                      )}
                    </div>

                    <div className="flex justify-between items-center w-full pt-3 mt-2 border-t border-slate-100">
                      <span className="text-lg font-extrabold text-blue-800">
                        ${product.price.toFixed(2)}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                          product.stock > 20
                            ? "bg-green-100 text-green-800"
                            : product.stock > 0
                            ? "bg-amber-100 text-amber-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {product.stock > 0
                          ? `Stock: ${product.stock}`
                          : "Agotado"}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* BLOQUE DERECHO: ORDEN DE VENTA ARRIBA + TECLADO POS ABAJO */}
            <div
              className={`${
                cart.length > 0 ? "lg:col-span-5" : "lg:col-span-3"
              } flex flex-col gap-4 items-stretch sticky top-4`}
            >
              {/* VENTANA ORDEN DE VENTA (ARRIBA DEL LADO DERECHO AL SELECCIONAR PRODUCTO) */}
              {cart.length > 0 && (
                <div className="w-full bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b pb-2.5 mb-2.5">
                      <div>
                        <h2 className="text-base font-bold">Orden de Venta</h2>
                        <p className="text-[11px] font-semibold text-blue-700">
                          ID próximo: {generateNextSaleTxId()}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setCart([]);
                          setSelectedCartItemId(null);
                          setKeypadBuffer("");
                        }}
                        className="text-xs text-red-600 font-medium hover:underline"
                      >
                        Limpiar
                      </button>
                    </div>

                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1 mb-3">
                      {cart.map((item) => {
                        const isSelected = item.id === selectedCartItemId;
                        return (
                          <div
                            key={item.id}
                            onClick={() => {
                              setSelectedCartItemId(item.id);
                              if (keypadMode === "qty") setKeypadBuffer("");
                            }}
                            className={`flex justify-between items-center p-2 rounded-xl border cursor-pointer transition ${
                              isSelected
                                ? "bg-blue-50/70 border-blue-400"
                                : "bg-slate-50 border-slate-100"
                            }`}
                          >
                            <div className="flex-1 pr-2 min-w-0">
                              <p className="font-semibold text-xs text-slate-800 truncate">
                                {item.name}
                              </p>
                              <p className="text-[11px] text-slate-500">
                                ${item.price.toFixed(2)} c/u
                              </p>
                            </div>

                            <div
                              className="flex items-center gap-1"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                onClick={() => updateCartQty(item.id, -1)}
                                className="p-1 bg-slate-200 rounded-lg hover:bg-slate-300"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="font-bold w-5 text-center text-xs">
                                {item.qty}
                              </span>
                              <button
                                onClick={() => updateCartQty(item.id, 1)}
                                className="p-1 bg-slate-200 rounded-lg hover:bg-slate-300"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            <div className="w-14 text-right font-bold text-xs text-slate-900">
                              ${(item.price * item.qty).toFixed(2)}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border-t pt-3 space-y-3">
                    <div className="flex justify-between items-center text-lg font-extrabold">
                      <span>Total:</span>
                      <span className="text-blue-800">
                        ${cartTotal.toFixed(2)}
                      </span>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1.5">
                        Método de Pago
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { id: "Efectivo", icon: DollarSign },
                          { id: "Transferencia", icon: ArrowRightLeft },
                          { id: "Tarjeta", icon: CreditCard },
                        ].map(({ id, icon: Icon }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setPaymentMethod(id)}
                            className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl border text-[11px] font-semibold transition ${
                              paymentMethod === id
                                ? "bg-blue-50 border-blue-700 text-blue-800"
                                : "border-slate-200 text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            <Icon size={14} className="mb-0.5" />
                            {id}
                          </button>
                        ))}
                      </div>
                    </div>

                    {paymentMethod === "Efectivo" && (
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5">
                        <div className="flex justify-between items-center gap-2">
                          <label className="text-xs font-medium text-slate-700">
                            Efectivo recibido ($):
                          </label>
                          <input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            value={cashGiven}
                            onChange={(e) => {
                              setCashGiven(e.target.value);
                              if (keypadMode === "cash") {
                                setKeypadBuffer(e.target.value);
                              }
                            }}
                            className="w-24 text-right font-bold p-1 rounded-lg border border-slate-300 bg-white text-sm"
                          />
                        </div>
                        <div className="flex justify-between items-center pt-1 border-t border-slate-200">
                          <span className="text-xs font-medium text-slate-600">
                            Cambio:
                          </span>
                          <span
                            className={`text-base font-extrabold ${
                              changeAmount < 0
                                ? "text-red-600"
                                : "text-green-700"
                            }`}
                          >
                            $
                            {changeAmount > 0
                              ? changeAmount.toFixed(2)
                              : "0.00"}
                          </span>
                        </div>
                      </div>
                    )}

                    {(paymentMethod === "Transferencia" ||
                      paymentMethod === "Tarjeta") && (
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
                        <label className="block text-[11px] font-bold uppercase text-slate-600">
                          Referencia ({paymentMethod})
                        </label>
                        <input
                          type="text"
                          placeholder="Código o referencia"
                          value={transactionCode}
                          onChange={(e) => setTransactionCode(e.target.value)}
                          className="w-full p-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold"
                        />
                      </div>
                    )}

                    <button
                      onClick={handleCompleteSale}
                      disabled={cart.length === 0}
                      className="w-full py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-slate-300 text-white font-bold rounded-xl shadow text-sm transition"
                    >
                      Guardar Venta
                    </button>

                    {saleSuccess && (
                      <div className="flex items-center justify-center gap-1.5 text-green-800 bg-green-100 p-2 rounded-xl text-xs font-semibold">
                        <CheckCircle2 size={15} /> ¡Venta guardada!
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TECLADO POS EN PANTALLA (ABAJO DE LA ORDEN DE VENTA DEL LADO DERECHO) */}
              <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-3 bg-slate-50 border-b border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase text-slate-500">
                      Teclado POS
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                      {keypadMode === "cash" ? "Efectivo" : "Cantidad"}
                    </span>
                  </div>
                  <div className="bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 text-right">
                    <div className="text-[10px] text-slate-400">
                      {keypadMode === "cash"
                        ? "Monto recibido ($)"
                        : "Cantidad ítem"}
                    </div>
                    <div className="text-base font-extrabold text-slate-900">
                      {keypadMode === "cash"
                        ? keypadBuffer
                          ? `$${keypadBuffer}`
                          : "$0.00"
                        : keypadBuffer || "0"}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-px bg-slate-200">
                  {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0"].map(
                    (digit) => (
                      <button
                        key={digit}
                        type="button"
                        onClick={() => handlePosKeypadPress(digit)}
                        className="bg-white hover:bg-slate-50 active:bg-slate-100 py-2.5 font-extrabold text-sm text-slate-800"
                      >
                        {digit}
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    onClick={handlePosKeypadBackspace}
                    className="bg-white hover:bg-red-50 active:bg-red-100 py-2.5 font-extrabold text-xs text-red-600"
                  >
                    ⌫
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-px bg-slate-200 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => handleSwitchKeypadMode("cash")}
                    className={`py-2 text-[11px] font-bold transition ${
                      keypadMode === "cash"
                        ? "bg-blue-700 text-white"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    Efectivo
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchKeypadMode("qty")}
                    className={`py-2 text-[11px] font-bold transition ${
                      keypadMode === "qty"
                        ? "bg-blue-700 text-white"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    Cant.
                  </button>
                  <button
                    type="button"
                    onClick={handlePosKeypadClear}
                    className="bg-slate-50 hover:bg-slate-100 py-2 text-[11px] font-bold text-slate-600"
                  >
                    Limpiar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. INVENTARIO DIARIO Y MODIFICACIONES PROTEGIDAS */}
        {activeTab === "inventory" && (
          <div className="space-y-4">
            {/* BLOQUE COMPACTO: Inventario Diario y Control de Stock */}
            <div className="bg-white px-4 py-3 rounded-xl shadow-sm border border-slate-200 flex flex-wrap justify-between items-center gap-2.5">
              <div>
                <h2 className="text-sm font-bold text-slate-900 leading-tight">
                  Inventario Diario y Control de Stock
                </h2>
                <p className="text-[11px] text-slate-500">
                  Actualización de conteo diario con aprobación del propietario y
                  reporte Excel.
                </p>
                {importFeedback && (
                  <p className="text-[11px] font-bold text-blue-700 mt-0.5">
                    {importFeedback}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={handleImportExcel}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={handleTriggerImportExcel}
                  className="flex items-center gap-1 bg-blue-700 hover:bg-blue-800 text-white px-2.5 py-1.5 rounded-lg text-xs font-semibold transition"
                >
                  {!priceAndStockUnlocked && <Lock size={12} />}
                  <Upload size={13} /> Importar Excel
                </button>

                <button
                  type="button"
                  onClick={openUpdateInventoryModal}
                  className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-2.5 py-1.5 rounded-lg text-xs font-bold transition"
                >
                  <ClipboardCheck size={14} /> Actualizar inventario
                </button>

                <button
                  type="button"
                  onClick={() =>
                    priceAndStockUnlocked
                      ? setPriceAndStockUnlocked(false)
                      : openPasswordModal("priceAndStock")
                  }
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    priceAndStockUnlocked
                      ? "bg-amber-100 border-amber-400 text-amber-900"
                      : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {priceAndStockUnlocked ? (
                    <Unlock size={13} />
                  ) : (
                    <Lock size={13} />
                  )}
                  {priceAndStockUnlocked ? "Desbloqueado" : "Desbloquear"}
                </button>

                <button
                  type="button"
                  onClick={exportToExcel}
                  className="flex items-center gap-1 bg-slate-800 hover:bg-slate-900 text-white px-2.5 py-1.5 rounded-lg text-xs font-semibold transition"
                >
                  <Download size={13} /> Exportar Excel
                </button>
              </div>
            </div>

            {/* ACTUALIZACIONES PENDIENTES DE APROBACIÓN DEL PROPIETARIO */}
            {pendingInvUpdates.length > 0 && (
              <div className="bg-amber-50/80 p-5 rounded-2xl shadow-sm border border-amber-300 space-y-4">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <div className="flex items-center gap-2 text-amber-950">
                    <ShieldCheck size={22} className="text-amber-600" />
                    <div>
                      <h3 className="font-bold">
                        Actualizaciones Pendientes de Aprobación del Propietario
                        ({pendingInvUpdates.length})
                      </h3>
                      <p className="text-xs text-amber-800">
                        Estos conteos aún NO se suman ni restan al inventario
                        actual hasta que el propietario los apruebe.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {pendingInvUpdates.map((pend) => (
                    <div
                      key={pend.id}
                      className="p-4 rounded-xl border border-amber-300 bg-white space-y-2.5"
                    >
                      <div className="flex flex-wrap justify-between items-center gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-100 text-blue-900 font-extrabold">
                            <UserCheck size={13} /> Vendedor: {pend.vendorName}
                          </span>
                          <span className="font-bold text-slate-700">
                            Fecha: {pend.date}
                          </span>
                          <span className="text-slate-500">
                            · Enviado: {pend.submittedAt}
                          </span>
                        </div>

                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleRequestReviewPendingInv(pend)}
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                          >
                            {!priceAndStockUnlocked && <Lock size={12} />}
                            <Check size={14} /> Revisar y Aprobar
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRejectPendingInvUpdate(pend)}
                            className="px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 text-xs font-bold"
                          >
                            Rechazar
                          </button>
                        </div>
                      </div>

                      {pend.note && (
                        <p className="text-xs text-slate-600 italic">
                          Nota: {pend.note}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2 pt-1">
                        {pend.items.map((it, idx) => (
                          <span
                            key={`${pend.id}-${idx}`}
                            className="text-xs bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg font-medium"
                          >
                            <strong>{it.name}:</strong> actual {it.currentStock}{" "}
                            → reportado{" "}
                            <span className="font-bold text-slate-900">
                              {it.actualStock}
                            </span>{" "}
                            <span
                              className={`font-extrabold ${
                                it.diff > 0
                                  ? "text-emerald-700"
                                  : it.diff < 0
                                  ? "text-red-700"
                                  : "text-slate-600"
                              }`}
                            >
                              ({formatSignedDelta(it.diff)})
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Productos del Menú */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <h3 className="font-bold text-slate-800">
                Productos del Menú e Insumos Vinculados
              </h3>

              <form
                onSubmit={handleAddProduct}
                className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3"
              >
                <div className="flex flex-wrap gap-3 items-end">
                  <div className="flex-1 min-w-[180px]">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Nombre
                    </label>
                    <input
                      type="text"
                      required
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      placeholder="Nombre del producto"
                      className="w-full p-2 border rounded-lg bg-white text-sm"
                    />
                  </div>
                  <div className="w-44">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Categoría (elige o escribe)
                    </label>
                    <input
                      type="text"
                      required
                      list="categorias-existentes"
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      placeholder="Ej. Minutas, Bebidas..."
                      className="w-full p-2 border rounded-lg bg-white text-sm"
                    />
                  </div>
                  <div className="w-28">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Precio ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(e.target.value)}
                      placeholder="2.00"
                      className="w-full p-2 border rounded-lg bg-white text-sm"
                    />
                  </div>
                  <div className="w-32">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Stock Inicial
                    </label>
                    <input
                      type="number"
                      value={newProdStock}
                      onChange={(e) => setNewProdStock(e.target.value)}
                      placeholder={
                        newProdCategory === "Minutas"
                          ? "400"
                          : newProdCategory === "Licuados"
                          ? "600"
                          : "100"
                      }
                      className="w-full p-2 border rounded-lg bg-white text-sm"
                    />
                  </div>
                  <div className="flex-1 min-w-[160px]">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Descripción
                    </label>
                    <input
                      type="text"
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      placeholder="Detalle opcional"
                      className="w-full p-2 border rounded-lg bg-white text-sm"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 space-y-2">
                  <label className="block text-xs font-bold uppercase text-slate-600">
                    ¿Qué insumos ocupa este producto? (se restarán al vender)
                  </label>
                  <div className="flex flex-wrap gap-2 items-end">
                    <div className="flex-1 min-w-[200px]">
                      <select
                        value={newSelectedSupplyId}
                        onChange={(e) => setNewSelectedSupplyId(e.target.value)}
                        className="w-full p-2 border rounded-lg bg-white text-sm"
                      >
                        {supplies.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} (Disp: {s.stock})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="w-28">
                      <input
                        type="number"
                        step="any"
                        min="0.01"
                        value={newSelectedSupplyQty}
                        onChange={(e) => setNewSelectedSupplyQty(e.target.value)}
                        placeholder="Cant."
                        className="w-full p-2 border rounded-lg bg-white text-sm"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (!priceAndStockUnlocked) {
                          openPasswordModal("priceAndStock");
                          return;
                        }
                        addSupplyToRecipe(
                          newProdRecipe,
                          setNewProdRecipe,
                          newSelectedSupplyId,
                          newSelectedSupplyQty
                        );
                      }}
                      className="bg-slate-800 hover:bg-slate-900 text-white px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1"
                    >
                      {!priceAndStockUnlocked && <Lock size={12} />}
                      <Plus size={14} /> Agregar Insumo
                    </button>
                  </div>

                  {newProdRecipe.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {newProdRecipe.map((r) => (
                        <span
                          key={r.supplyId}
                          className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-900 text-xs font-semibold px-2.5 py-1 rounded-lg"
                        >
                          {r.qty}x {getSupplyName(r.supplyId)}
                          <button
                            type="button"
                            onClick={() =>
                              removeSupplyFromRecipe(
                                newProdRecipe,
                                setNewProdRecipe,
                                r.supplyId
                              )
                            }
                            className="text-red-600 hover:text-red-800"
                          >
                            <X size={13} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1"
                  >
                    {!priceAndStockUnlocked && <Lock size={14} />}
                    <Plus size={16} /> Agregar Producto al Menú
                  </button>
                </div>
              </form>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-slate-50 border-b text-xs uppercase text-slate-500">
                    <tr>
                      <th className="p-3">Producto</th>
                      <th className="p-3">Insumos Vinculados</th>
                      <th className="p-3">Precio ($)</th>
                      <th className="p-3">Stock / Disp.</th>
                      <th className="p-3 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {products.map((prod) => (
                      <tr key={prod.id} className="hover:bg-slate-50">
                        <td className="p-3">
                          <p className="font-semibold text-slate-900">
                            {prod.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {prod.category}
                          </p>
                        </td>
                        <td className="p-3">
                          {Array.isArray(prod.recipe) &&
                          prod.recipe.length > 0 ? (
                            <div className="flex flex-wrap gap-1">
                              {prod.recipe.map((r) => (
                                <span
                                  key={r.supplyId}
                                  className="text-xs bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md font-medium"
                                >
                                  {r.qty}x {getSupplyName(r.supplyId)}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="text-xs text-slate-400">
                              Base por categoría
                            </span>
                          )}
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-1.5">
                            <span className="text-slate-400">$</span>
                            <input
                              type="number"
                              step="0.01"
                              readOnly={!priceAndStockUnlocked}
                              onClick={() => {
                                if (!priceAndStockUnlocked)
                                  openPasswordModal("priceAndStock");
                              }}
                              value={prod.price}
                              onChange={(e) =>
                                handleProtectedPriceChange(
                                  prod.id,
                                  e.target.value
                                )
                              }
                              className={`w-24 p-1.5 border rounded-lg font-bold ${
                                priceAndStockUnlocked
                                  ? "bg-white border-amber-400"
                                  : "bg-slate-100 border-slate-200 cursor-pointer"
                              }`}
                            />
                            {!priceAndStockUnlocked && (
                              <Lock size={14} className="text-slate-400" />
                            )}
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              readOnly={!priceAndStockUnlocked}
                              onClick={() => {
                                if (!priceAndStockUnlocked)
                                  openPasswordModal("priceAndStock");
                              }}
                              value={prod.stock}
                              onChange={(e) =>
                                handleProtectedStockChange(
                                  prod.id,
                                  e.target.value
                                )
                              }
                              className={`w-24 p-1.5 border rounded-lg font-bold ${
                                priceAndStockUnlocked
                                  ? "bg-white border-amber-400"
                                  : "bg-slate-100 border-slate-200 cursor-pointer"
                              }`}
                            />
                            {!priceAndStockUnlocked && (
                              <Lock size={14} className="text-slate-400" />
                            )}
                          </div>
                        </td>
                        <td className="p-3 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleRequestEditProduct(prod)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100"
                            >
                              {!priceAndStockUnlocked && <Lock size={12} />}
                              <Pencil size={13} /> Editar
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(prod)}
                              className="inline-flex items-center gap-1 text-red-600 hover:bg-red-50 px-2 py-1.5 rounded-lg text-xs font-bold"
                            >
                              {!priceAndStockUnlocked && <Lock size={12} />}
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* MATERIALES E INSUMOS: FORMULARIO A LA IZQUIERDA + TABLA A LA DERECHA */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-2 border-b pb-3">
                <div>
                  <h3 className="font-bold text-slate-800 text-base">
                    Materiales e Insumos (Empaques y Materia Prima)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Panel de compra/creación a la izquierda vinculado al stock e
                    historial de precios para el Excel.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-3 py-1.5 rounded-xl bg-slate-100 font-bold text-slate-800">
                    Invertido en Insumos: ${totalInvestedInSupplies.toFixed(2)}
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-emerald-50 font-bold text-emerald-800">
                    Vendido: ${totalSold.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* COLUMNA IZQUIERDA: COMPRA / CREACIÓN DE INSUMO */}
                <form
                  onSubmit={handleAddSupply}
                  className="lg:col-span-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 lg:sticky lg:top-4"
                >
                  <h4 className="text-sm font-bold text-slate-900">
                    Registrar Insumo / Compra
                  </h4>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Nombre del insumo *
                    </label>
                    <input
                      type="text"
                      required
                      value={newSupplyName}
                      onChange={(e) => setNewSupplyName(e.target.value)}
                      placeholder="Ej. Pajillas con emboltorio"
                      className="w-full p-2 border rounded-lg bg-white text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Tipo
                      </label>
                      <select
                        value={newSupplyType}
                        onChange={(e) => setNewSupplyType(e.target.value)}
                        className="w-full p-2 border rounded-lg bg-white text-sm"
                      >
                        <option value="Materia Prima">Materia Prima</option>
                        <option value="Empaques">Empaques</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Fecha
                      </label>
                      <input
                        type="date"
                        value={newSupplyDate}
                        onChange={(e) => setNewSupplyDate(e.target.value)}
                        className="w-full p-2 border rounded-lg bg-white text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Unidades compradas
                      </label>
                      <input
                        type="number"
                        step="any"
                        min="0"
                        value={newUnitsBought}
                        onChange={(e) => setNewUnitsBought(e.target.value)}
                        placeholder="2"
                        className="w-full p-2 border rounded-lg bg-white text-sm font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Trae cada unidad
                      </label>
                      <input
                        type="number"
                        step="any"
                        min="0"
                        value={newQtyPerUnit}
                        onChange={(e) => setNewQtyPerUnit(e.target.value)}
                        placeholder="500"
                        className="w-full p-2 border rounded-lg bg-white text-sm font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Precio x unidad ($)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={newUnitPrice}
                        onChange={(e) => setNewUnitPrice(e.target.value)}
                        placeholder="3.98"
                        className="w-full p-2 border rounded-lg bg-white text-sm font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Stock inicial directo (opcional, si difiere del cálculo)
                    </label>
                    <input
                      type="number"
                      step="any"
                      min="0"
                      value={newSupplyStockOverride}
                      onChange={(e) => setNewSupplyStockOverride(e.target.value)}
                      placeholder={`Auto: ${newCalculatedPieces}`}
                      className="w-full p-2 border rounded-lg bg-white text-sm"
                    />
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Total unidades:</span>
                      <span className="font-extrabold text-slate-900">
                        {newSupplyStockOverride !== "" &&
                        !Number.isNaN(parseFloat(newSupplyStockOverride))
                          ? Math.max(0, parseFloat(newSupplyStockOverride))
                          : newCalculatedPieces}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Precio total:</span>
                      <span className="font-extrabold text-blue-800">
                        ${newCalculatedTotalPrice.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Costo por pieza:</span>
                      <span className="font-bold text-slate-800">
                        ${newCalculatedCostPerPiece.toFixed(4)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white px-4 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5"
                  >
                    {!priceAndStockUnlocked && <Lock size={14} />}
                    <Plus size={16} /> Guardar y Vincular al Inventario
                  </button>
                </form>

                {/* COLUMNA DERECHA: LISTADO DE INSUMOS */}
                <div className="lg:col-span-8 overflow-x-auto max-h-[540px] border border-slate-200 rounded-2xl">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead className="bg-slate-50 border-b text-[11px] uppercase text-slate-500 sticky top-0">
                      <tr>
                        <th className="p-2.5">Detalle</th>
                        <th className="p-2.5">Compra (Uds × Trae)</th>
                        <th className="p-2.5">Precio Ud.</th>
                        <th className="p-2.5">Precio Total</th>
                        <th className="p-2.5">Total disp.</th>
                        <th className="p-2.5 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {supplies.map((sup) => {
                        const m = computeSupplyPurchaseMetrics(sup);
                        return (
                          <tr key={sup.id} className="hover:bg-slate-50">
                            <td className="p-2.5">
                              <p className="font-semibold text-slate-900">
                                {sup.name}
                              </p>
                              <p className="text-[11px] text-slate-500">
                                {sup.type}
                                {m.costPerPiece > 0 &&
                                  ` · $${m.costPerPiece.toFixed(4)}/ud`}
                              </p>
                            </td>
                            <td className="p-2.5 text-slate-700 whitespace-nowrap">
                              {m.unitsBought > 0 ? (
                                <span className="font-semibold">
                                  {m.unitsBought} × {m.qtyPerUnit}
                                </span>
                              ) : (
                                <span className="text-slate-400">—</span>
                              )}
                            </td>
                            <td className="p-2.5 font-semibold text-slate-800 whitespace-nowrap">
                              {m.unitPrice > 0
                                ? `$${m.unitPrice.toFixed(2)}`
                                : "—"}
                            </td>
                            <td className="p-2.5 font-bold text-blue-800 whitespace-nowrap">
                              {m.totalPrice > 0
                                ? `$${m.totalPrice.toFixed(2)}`
                                : "—"}
                            </td>
                            <td className="p-2.5 font-extrabold text-slate-900 whitespace-nowrap">
                              {sup.stock}
                            </td>
                            <td className="p-2.5 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleRequestEditSupply(sup)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100"
                                >
                                  {!priceAndStockUnlocked && (
                                    <Lock size={11} />
                                  )}
                                  <Pencil size={12} /> Editar/Compra
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteSupply(sup)}
                                  className="inline-flex items-center gap-1 text-red-600 hover:bg-red-50 px-2 py-1 rounded-lg text-xs font-bold"
                                >
                                  {!priceAndStockUnlocked && (
                                    <Lock size={11} />
                                  )}
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* HISTORIAL DE COMPRAS DE INSUMOS Y TENDENCIA DE PRECIOS */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">
                      Historial de Compras de Insumos y Tendencia de Precios
                    </h4>
                    <p className="text-xs text-slate-500">
                      Compara cada compra con la anterior para ver si subió o
                      bajó el precio y exportar lo invertido vs ganado.
                    </p>
                  </div>
                </div>

                {supplyPurchases.length === 0 ? (
                  <p className="text-xs text-slate-400 py-2">
                    Aún no hay compras de insumos registradas. Usa el panel
                    izquierdo para registrar una compra.
                  </p>
                ) : (
                  <div className="overflow-x-auto max-h-64 border border-slate-200 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-slate-50 border-b uppercase text-slate-500 sticky top-0">
                        <tr>
                          <th className="p-2.5">Fecha</th>
                          <th className="p-2.5">Insumo</th>
                          <th className="p-2.5">Unidades × Trae</th>
                          <th className="p-2.5">Precio Ud.</th>
                          <th className="p-2.5">Total Compra</th>
                          <th className="p-2.5">Tendencia</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {supplyPurchases.map((rec) => (
                          <tr key={rec.id} className="hover:bg-slate-50">
                            <td className="p-2.5 text-slate-600 whitespace-nowrap">
                              {rec.date}
                            </td>
                            <td className="p-2.5 font-semibold text-slate-900">
                              {rec.supplyName}
                            </td>
                            <td className="p-2.5 text-slate-700 whitespace-nowrap">
                              {rec.unitsBought} × {rec.qtyPerUnit} (
                              {rec.totalPieces} uds)
                            </td>
                            <td className="p-2.5 font-bold text-slate-800 whitespace-nowrap">
                              ${Number(rec.unitPrice || 0).toFixed(2)}
                            </td>
                            <td className="p-2.5 font-extrabold text-blue-800 whitespace-nowrap">
                              ${Number(rec.totalPrice || 0).toFixed(2)}
                            </td>
                            <td className="p-2.5 whitespace-nowrap">
                              {rec.priceTrend === "Subió" ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-100 text-red-800 font-extrabold">
                                  <TrendingUp size={12} /> Subió +$
                                  {Math.abs(rec.priceDiff || 0).toFixed(2)} (
                                  {(rec.pricePctChange || 0).toFixed(1)}%)
                                </span>
                              ) : rec.priceTrend === "Bajó" ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold">
                                  <TrendingDown size={12} /> Bajó -$
                                  {Math.abs(rec.priceDiff || 0).toFixed(2)} (
                                  {Math.abs(rec.pricePctChange || 0).toFixed(1)}
                                  %)
                                </span>
                              ) : rec.priceTrend === "Igual" ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold">
                                  <MinusIcon size={12} /> Igual ($0.00)
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 font-semibold">
                                  Primera compra
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* Historial de Actualizaciones de Inventario Aprobadas */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <h3 className="font-bold text-slate-800">
                Historial de Actualizaciones de Inventario (Aprobadas)
              </h3>

              {inventoryLogs.length === 0 ? (
                <p className="text-sm text-slate-400 py-4">
                  Aún no hay actualizaciones aprobadas. Usa{" "}
                  <strong>Actualizar inventario</strong> y luego aprueba el
                  registro desde el propietario.
                </p>
              ) : (
                <div className="space-y-3">
                  {inventoryLogs.map((log) => (
                    <div
                      key={log.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2"
                    >
                      <div className="flex flex-wrap justify-between items-center gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-2 font-bold text-slate-800">
                          <Calendar size={14} className="text-blue-700" />
                          <span>Fecha: {log.date}</span>
                          {log.vendorName && (
                            <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                              Vendedor: {log.vendorName}
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            Aprobado
                          </span>
                        </div>
                        <span className="text-slate-500">
                          Registrado: {log.recordedAt}
                        </span>
                      </div>

                      {log.note && (
                        <p className="text-xs text-slate-600 italic">
                          Nota: {log.note}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2 pt-1">
                        {log.items.map((it, idx) => (
                          <span
                            key={`${log.id}-${idx}`}
                            className="text-xs bg-white border border-slate-200 px-2.5 py-1 rounded-lg font-medium"
                          >
                            <strong>{it.name}:</strong> {it.previousStock} →{" "}
                            <span className="text-blue-800 font-bold">
                              {it.newStock}
                            </span>{" "}
                            ({formatSignedDelta(it.delta)})
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3. HISTORIAL DE VENTAS */}
        {activeTab === "history" && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap justify-between items-center gap-4">
              <div>
                <h2 className="text-lg font-bold">Historial de Ventas</h2>
                <p className="text-2xl font-extrabold text-green-700 mt-1">
                  Total Vendido: ${totalSold.toFixed(2)}
                </p>
                {pendingObservationsCount > 0 && (
                  <p className="text-xs font-bold text-amber-700 flex items-center gap-1 mt-1">
                    <Lightbulb size={14} /> Hay {pendingObservationsCount}{" "}
                    observación(es) pendiente(s) de validación por el dueño.
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    salesEditUnlocked
                      ? setSalesEditUnlocked(false)
                      : openPasswordModal("editSale")
                  }
                  className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold border transition ${
                    salesEditUnlocked
                      ? "bg-amber-100 border-amber-400 text-amber-900"
                      : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {salesEditUnlocked ? (
                    <Unlock size={16} />
                  ) : (
                    <Lock size={16} />
                  )}
                  {salesEditUnlocked
                    ? "Edición Desbloqueada"
                    : "Desbloquear Edición"}
                </button>

                <button
                  onClick={exportToExcel}
                  className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold"
                >
                  <Download size={17} /> Exportar Reporte Excel
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-x-auto">
              {sales.length === 0 ? (
                <p className="text-center text-slate-400 py-10">
                  No hay ventas registradas todavía.
                </p>
              ) : (
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-slate-50 border-b text-xs uppercase text-slate-500">
                    <tr>
                      <th className="p-4">ID Transacción</th>
                      <th className="p-4">Fecha y Hora</th>
                      <th className="p-4">Productos</th>
                      <th className="p-4">Pago</th>
                      <th className="p-4">Total</th>
                      <th className="p-4">Cambio</th>
                      <th className="p-4">Observación</th>
                      <th className="p-4 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {sales.map((sale, idx) => {
                      const txIdLabel = formatSaleTxId(sale, sales.length - idx);
                      const hasPendingObs =
                        sale.observationStatus === "pending" && sale.observation;

                      return (
                        <tr
                          key={sale.id}
                          className={
                            hasPendingObs
                              ? "bg-amber-50/70 hover:bg-amber-50"
                              : "hover:bg-slate-50"
                          }
                        >
                          <td className="p-4 whitespace-nowrap">
                            <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg bg-slate-800 text-white">
                              {txIdLabel}
                            </span>
                          </td>
                          <td className="p-4 text-slate-500 whitespace-nowrap">
                            {sale.date}
                            {sale.editedAt && (
                              <span className="block text-[11px] text-amber-700">
                                Editada: {sale.editedAt}
                              </span>
                            )}
                          </td>
                          <td className="p-4 font-medium">
                            {sale.items
                              .map((i) => `${i.qty}x ${i.name}`)
                              .join(", ")}
                          </td>
                          <td className="p-4">
                            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                              {sale.paymentMethod}
                            </span>
                            {(sale.paymentMethod === "Transferencia" ||
                              sale.paymentMethod === "Tarjeta") &&
                              sale.transactionCode && (
                                <span className="block text-[11px] text-slate-600 font-semibold mt-1">
                                  Ref: {sale.transactionCode}
                                </span>
                              )}
                          </td>
                          <td className="p-4 font-extrabold text-slate-900">
                            ${sale.total.toFixed(2)}
                          </td>
                          <td className="p-4 text-slate-600">
                            {sale.paymentMethod === "Efectivo"
                              ? `$${sale.change.toFixed(2)}`
                              : "-"}
                          </td>
                          <td className="p-4 max-w-xs">
                            {hasPendingObs ? (
                              <div className="bg-amber-100 border border-amber-300 rounded-xl p-2.5 space-y-1.5">
                                <div className="flex items-start gap-1.5 text-amber-950 text-xs">
                                  <Lightbulb
                                    size={15}
                                    className="text-amber-600 shrink-0 mt-0.5"
                                  />
                                  <span className="font-medium">
                                    {sale.observation}
                                  </span>
                                </div>
                                <div className="flex flex-wrap gap-1.5 pt-0.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleRequestReviewObservation({
                                        ...sale,
                                        saleTxId: txIdLabel,
                                      })
                                    }
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-green-700 hover:bg-green-800 text-white text-[11px] font-bold"
                                  >
                                    {!salesEditUnlocked && <Lock size={11} />}
                                    <Check size={12} /> Validar / Aprobar
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      openSellerObservationModal({
                                        ...sale,
                                        saleTxId: txIdLabel,
                                      })
                                    }
                                    className="px-2 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 text-[11px] font-semibold hover:bg-amber-50"
                                  >
                                    Editar nota
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  openSellerObservationModal({
                                    ...sale,
                                    saleTxId: txIdLabel,
                                  })
                                }
                                title="Agregar observación"
                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-amber-400 hover:bg-amber-50 text-xs font-semibold text-slate-600 hover:text-amber-800 transition"
                              >
                                <Lightbulb
                                  size={15}
                                  className="text-amber-500"
                                />
                                <span>Observar</span>
                              </button>
                            )}
                          </td>
                          <td className="p-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  handleRequestEditSale({
                                    ...sale,
                                    saleTxId: txIdLabel,
                                  })
                                }
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100"
                              >
                                {!salesEditUnlocked && <Lock size={13} />}
                                <Pencil size={13} /> Modificar
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleRequestDeleteSale({
                                    ...sale,
                                    saleTxId: txIdLabel,
                                  })
                                }
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 text-xs font-bold text-red-700 hover:bg-red-100"
                              >
                                {!salesEditUnlocked && <Lock size={13} />}
                                <Trash2 size={13} /> Eliminar
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* 4. FINANCIERO */}
        {activeTab === "financial" && financialUnlocked && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap justify-between items-center gap-4">
              <div className="flex items-center gap-2.5">
                <Wallet className="text-blue-800" size={24} />
                <div>
                  <h2 className="text-lg font-bold">Control Financiero</h2>
                  <p className="text-xs text-slate-500">
                    Meta general, pagos programados pendientes, salarios de
                    empleados, deudas y reinversión
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setFinancialUnlocked(false);
                  setActiveTab("pos");
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <EyeOff size={16} /> Bloquear
              </button>
            </div>

            {/* BLOQUE DEDICADO A LA META GENERAL ($7,000) */}
            <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white p-6 rounded-2xl shadow-md space-y-4">
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div className="flex items-center gap-2.5">
                  <Target className="text-amber-300" size={26} />
                  <div>
                    <h3 className="text-lg font-bold">
                      Meta General del Negocio
                    </h3>
                    <p className="text-xs text-blue-200">
                      Resultado neto tras restar deudas, reinversiones y pagos
                      en general
                    </p>
                  </div>
                </div>

                <div className="bg-blue-950/60 px-3.5 py-2 rounded-xl border border-blue-700">
                  <label className="block text-[11px] uppercase text-blue-200 font-semibold">
                    Objetivo Meta ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={financial.goal}
                    onChange={(e) =>
                      setFinancial({
                        ...financial,
                        goal: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="bg-transparent text-lg font-extrabold text-amber-300 w-32 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-sm">
                <div className="bg-white/10 p-3 rounded-xl">
                  <p className="text-xs text-blue-200">Total Vendido</p>
                  <p className="text-lg font-bold mt-0.5">
                    +${totalSold.toFixed(2)}
                  </p>
                </div>

                <div className="bg-white/10 p-3 rounded-xl">
                  <p className="text-xs text-blue-200">(-) Deudas Pendientes</p>
                  <p className="text-lg font-bold text-red-300 mt-0.5">
                    -${totalPendingDebtsAndSalaries.toFixed(2)}
                  </p>
                </div>

                <div className="bg-white/10 p-3 rounded-xl">
                  <p className="text-xs text-blue-200">(-) Reinversión</p>
                  <p className="text-lg font-bold text-amber-200 mt-0.5">
                    -${totalReinvestments.toFixed(2)}
                  </p>
                </div>

                <div className="bg-white/10 p-3 rounded-xl">
                  <p className="text-xs text-blue-200">(-) Pagos Realizados</p>
                  <p className="text-lg font-bold text-orange-200 mt-0.5">
                    -${totalPaymentsMade.toFixed(2)}
                  </p>
                </div>

                <div className="bg-white text-slate-900 p-3 rounded-xl shadow">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Resultado Neto Meta
                  </p>
                  <p
                    className={`text-xl font-extrabold mt-0.5 ${
                      netTowardGoal >= 0 ? "text-emerald-700" : "text-red-600"
                    }`}
                  >
                    ${netTowardGoal.toFixed(2)}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Falta para meta: ${remainingForGoal.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs text-blue-100">
                  <span>Progreso hacia ${goalTarget.toFixed(2)}</span>
                  <span>{goalProgressPct.toFixed(1)}%</span>
                </div>
                <div className="w-full h-2.5 bg-blue-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 transition-all"
                    style={{ width: `${goalProgressPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Indicadores de Efectivo y Reinversión */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <p className="text-xs font-bold uppercase text-slate-500">
                  Ingresos en Efectivo
                </p>
                <p className="mt-1 text-2xl font-extrabold text-slate-900">
                  ${totalCashSales.toFixed(2)}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Transferencia/Tarjeta: ${totalDigitalSales.toFixed(2)}
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <p className="text-xs font-bold uppercase text-slate-500">
                  (-) Reinversión Restada de Efectivo
                </p>
                <p className="mt-1 text-2xl font-extrabold text-amber-700">
                  -${totalReinvestments.toFixed(2)}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Se descuenta directo del efectivo ingresado
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <p className="text-xs font-bold uppercase text-slate-500">
                  Efectivo Neto en Caja
                </p>
                <p
                  className={`mt-1 text-2xl font-extrabold ${
                    netCashInDrawer >= 0 ? "text-emerald-700" : "text-red-600"
                  }`}
                >
                  ${netCashInDrawer.toFixed(2)}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Efectivo ingresado − reinversión − pagos
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <p className="text-xs font-bold uppercase text-slate-500">
                  Saldo Total Disponible
                </p>
                <p
                  className={`mt-1 text-2xl font-extrabold ${
                    availableCash > 0 ? "text-blue-800" : "text-slate-600"
                  }`}
                >
                  ${availableCash.toFixed(2)}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {availableCash > 0
                    ? "Hay dinero disponible para cubrir pagos"
                    : "Sin saldo positivo disponible aún"}
                </p>
              </div>
            </div>

            {/* CALENDARIO DE PAGOS PROGRAMADOS PENDIENTES */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <div className="flex items-center gap-2">
                  <Clock className="text-amber-600" size={20} />
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Pagos Programados Pendientes (Salarios y Compromisos)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Todos los pagos pendientes ordenados por fecha con su
                      monto a cubrir
                    </p>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 px-3.5 py-1.5 rounded-xl text-right">
                  <span className="block text-[11px] font-bold uppercase text-amber-800">
                    Total Pendiente Programado
                  </span>
                  <span className="text-lg font-extrabold text-amber-950">
                    ${totalPendingDebtsAndSalaries.toFixed(2)}
                  </span>
                </div>
              </div>

              {scheduledPendingPayments.length === 0 ? (
                <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 p-4 rounded-xl font-semibold">
                  ¡No hay pagos programados pendientes! Todo está al día.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-slate-50 border-b text-xs uppercase text-slate-500">
                      <tr>
                        <th className="p-3">Fecha Programada</th>
                        <th className="p-3">Tipo</th>
                        <th className="p-3">Concepto</th>
                        <th className="p-3">Monto a Pagar</th>
                        <th className="p-3">Disponibilidad</th>
                        <th className="p-3 text-right">Acción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {scheduledPendingPayments.map((item) => {
                        const hasFunds = availableCash >= item.amount;
                        return (
                          <tr key={item.uid} className="hover:bg-slate-50">
                            <td className="p-3 font-bold text-slate-800 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5">
                                <Calendar
                                  size={14}
                                  className="text-blue-700"
                                />
                                {item.dueDate === "9999-12-31"
                                  ? "Sin fecha"
                                  : item.dueDate}
                              </span>
                            </td>
                            <td className="p-3">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                  item.kind === "Salario"
                                    ? "bg-blue-100 text-blue-800"
                                    : "bg-red-100 text-red-800"
                                }`}
                              >
                                {item.kind}
                              </span>
                            </td>
                            <td className="p-3">
                              <p className="font-semibold text-slate-900">
                                {item.title}
                              </p>
                              <p className="text-xs text-slate-500">
                                {item.subtitle}
                              </p>
                            </td>
                            <td className="p-3 font-extrabold text-slate-900">
                              ${item.amount.toFixed(2)}
                            </td>
                            <td className="p-3">
                              {hasFunds ? (
                                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg">
                                  ✓ Fondos disponibles
                                </span>
                              ) : (
                                <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg">
                                  Faltan $
                                  {Math.max(
                                    0,
                                    item.amount - Math.max(0, availableCash)
                                  ).toFixed(2)}
                                </span>
                              )}
                            </td>
                            <td className="p-3 text-right">
                              <button
                                type="button"
                                onClick={item.onMarkPaid}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                              >
                                Marcar Pagado
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* SALARIOS DE EMPLEADOS */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Salarios de Empleados
                  </h3>
                  <p className="text-xs text-slate-500">
                    Pendiente salarios: ${pendingEmployeePay.toFixed(2)} ·
                    Pagado salarios: ${paidEmployeePay.toFixed(2)}
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleAddEmployeeSalary}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 items-end"
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Nombre Empleado
                  </label>
                  <input
                    type="text"
                    required
                    value={newEmpName}
                    onChange={(e) => setNewEmpName(e.target.value)}
                    placeholder="Nombre correcto"
                    className="w-full p-2 border rounded-lg bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Período / Etiqueta
                  </label>
                  <input
                    type="text"
                    required
                    value={newEmpPayLabel}
                    onChange={(e) => setNewEmpPayLabel(e.target.value)}
                    placeholder="Ej. Pago 1 (Quincena)"
                    className="w-full p-2 border rounded-lg bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Fecha de Pago
                  </label>
                  <input
                    type="date"
                    required
                    value={newEmpDueDate}
                    onChange={(e) => setNewEmpDueDate(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Nota (opcional)
                  </label>
                  <input
                    type="text"
                    value={newEmpNote}
                    onChange={(e) => setNewEmpNote(e.target.value)}
                    placeholder="Ej. Pago por día / turno"
                    className="w-full p-2 border rounded-lg bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Monto ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    required
                    value={newEmpAmount}
                    onChange={(e) => setNewEmpAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full p-2 border rounded-lg bg-white text-sm"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white px-3.5 py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-1"
                  >
                    <Plus size={16} /> Agregar
                  </button>
                </div>
              </form>

              {financial.employees.length === 0 ? (
                <p className="text-sm text-slate-400 py-2">
                  No hay empleados registrados aún. Agrega cada empleado con su
                  nombre correcto arriba.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {financial.employees.map((emp) => (
                    <div
                      key={emp.id}
                      className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-bold text-slate-900 text-base">
                            {emp.name}
                          </h4>
                          <p className="text-xs text-slate-500">
                            Inicio: {emp.startDate}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteEmployee(emp)}
                          title="Eliminar empleado"
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="space-y-2">
                        {emp.payDates.map((pd) => (
                          <div
                            key={pd.id}
                            className="bg-white p-3 rounded-xl border border-slate-200 flex flex-wrap justify-between items-center gap-2"
                          >
                            <div>
                              <p className="text-sm font-bold text-slate-800">
                                {pd.label}
                              </p>
                              <p className="text-xs text-slate-500">
                                Fecha: {pd.dueDate}
                                {pd.note ? ` · ${pd.note}` : ""}
                              </p>
                            </div>

                            <div className="flex items-center gap-2.5">
                              <span className="font-extrabold text-slate-900">
                                ${Number(pd.amount).toFixed(2)}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  toggleEmployeePayment(emp.id, pd.id)
                                }
                                className={`px-3 py-1 rounded-lg text-xs font-bold ${
                                  pd.paid
                                    ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                                    : "bg-amber-100 text-amber-900 border border-amber-300"
                                }`}
                              >
                                {pd.paid ? "Pagado ✓" : "Pendiente"}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* OTROS PAGOS PROGRAMADOS Y DEUDAS */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Otros Pagos Programados y Deudas
                  </h3>
                  <p className="text-xs text-slate-500">
                    Pendiente: ${pendingOtherDebts.toFixed(2)} · Pagado: $
                    {paidOtherDebts.toFixed(2)}
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleAddDebt}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 items-end"
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Tipo
                  </label>
                  <input
                    type="text"
                    required
                    list="tipos-deuda-existentes"
                    value={newDebtType}
                    onChange={(e) => setNewDebtType(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white text-sm"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Concepto
                  </label>
                  <input
                    type="text"
                    required
                    value={newDebtConcept}
                    onChange={(e) => setNewDebtConcept(e.target.value)}
                    placeholder="Ej. Pago a Ever, Servicio..."
                    className="w-full p-2 border rounded-lg bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Fecha
                  </label>
                  <input
                    type="date"
                    required
                    value={newDebtDate}
                    onChange={(e) => setNewDebtDate(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white text-sm"
                  />
                </div>

                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Monto ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      required
                      value={newDebtAmount}
                      onChange={(e) => setNewDebtAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full p-2 border rounded-lg bg-white text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="self-end bg-blue-700 hover:bg-blue-800 text-white px-3.5 py-2 rounded-lg text-sm font-semibold flex items-center gap-1"
                  >
                    <Plus size={16} /> Agregar
                  </button>
                </div>
              </form>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-slate-50 border-b text-xs uppercase text-slate-500">
                    <tr>
                      <th className="p-3">Tipo</th>
                      <th className="p-3">Concepto</th>
                      <th className="p-3">Fecha</th>
                      <th className="p-3">Monto ($)</th>
                      <th className="p-3">Estado</th>
                      <th className="p-3 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {financial.otherDebts.map((debt) => (
                      <tr key={debt.id} className="hover:bg-slate-50">
                        <td className="p-3">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-200 text-slate-800">
                            {debt.type || "Otro"}
                          </span>
                        </td>
                        <td className="p-3 font-semibold text-slate-900">
                          {debt.concept}
                        </td>
                        <td className="p-3 text-slate-600">{debt.date}</td>
                        <td className="p-3 font-extrabold text-slate-900">
                          ${Number(debt.amount).toFixed(2)}
                        </td>
                        <td className="p-3">
                          <button
                            type="button"
                            onClick={() => toggleDebtPaid(debt.id)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold ${
                              debt.paid
                                ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                                : "bg-red-100 text-red-800 border border-red-300"
                            }`}
                          >
                            {debt.paid ? "Pagada ✓" : "Pendiente"}
                          </button>
                        </td>
                        <td className="p-3 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEditDebtModal(debt)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100"
                            >
                              <Pencil size={12} /> Editar
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteDebt(debt)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-red-600 hover:bg-red-50 text-xs font-bold"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* REINVERSIONES */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Reinversiones / Gastos Operativos
                </h3>
                <p className="text-xs text-slate-500">
                  Total reinvertido: ${totalReinvestments.toFixed(2)}
                </p>
              </div>

              <form
                onSubmit={handleAddReinvestment}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 items-end"
              >
                <div className="lg:col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Concepto
                  </label>
                  <input
                    type="text"
                    required
                    value={newReinvConcept}
                    onChange={(e) => setNewReinvConcept(e.target.value)}
                    placeholder="Ej. Compra de fruta, hielo, vasos..."
                    className="w-full p-2 border rounded-lg bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Categoría
                  </label>
                  <input
                    type="text"
                    list="categorias-existentes"
                    value={newReinvCategory}
                    onChange={(e) => setNewReinvCategory(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Fecha
                  </label>
                  <input
                    type="date"
                    required
                    value={newReinvDate}
                    onChange={(e) => setNewReinvDate(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white text-sm"
                  />
                </div>

                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Monto ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      required
                      value={newReinvAmount}
                      onChange={(e) => setNewReinvAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full p-2 border rounded-lg bg-white text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="self-end bg-amber-500 hover:bg-amber-600 text-slate-950 px-3.5 py-2 rounded-lg text-sm font-bold flex items-center gap-1"
                  >
                    <Plus size={16} /> Registrar
                  </button>
                </div>
              </form>

              {financial.reinvestments.length === 0 ? (
                <p className="text-sm text-slate-400 py-2">
                  No hay reinversiones registradas aún.
                </p>
              ) : (
                <div className="divide-y border border-slate-200 rounded-xl overflow-hidden">
                  {financial.reinvestments.map((reinv) => (
                    <div
                      key={reinv.id}
                      className="p-3.5 bg-white flex flex-wrap justify-between items-center gap-2 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          {reinv.concept}
                        </p>
                        <p className="text-xs text-slate-500">
                          {reinv.category} · {reinv.date}
                        </p>
                      </div>
                      <span className="font-extrabold text-amber-700">
                        -${Number(reinv.amount).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}