"use client";

import React, { useEffect, useMemo, useState } from "react";

export type TipoInsumo = "Empaques" | "Materia Prima" | "Transporte";

export interface InsumoItem {
  id: string;
  nombre: string;
  tipo: TipoInsumo;
  cantidadDisponible: number;
  unidadTrae: number | null;
  precioUnidad: number | null;
  unidadesComprar: number | null;
  precioTotal: number | null;
  estadoPago: "Pagado" | "Pendiente" | "pagado/Pendiente" | null;
  pagadoCon: string | null;
  comentario: string | null;
}

const STORAGE_KEY = "negocio_insumos_stock_v1";
const OWNER_PIN = "1234"; // Cambia esta clave por la tuya

export const INSUMOS_INICIALES: InsumoItem[] = [
  // EMPAQUES
  {
    id: "emp-1",
    nombre: "vasos de licuados (22 onzas)",
    tipo: "Empaques",
    cantidadDisponible: 300,
    unidadTrae: 100,
    precioUnidad: 5.996,
    unidadesComprar: 3,
    precioTotal: 17.988,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "emp-2",
    nombre: "vasos de minutas (16 onzas + tapa)",
    tipo: "Empaques",
    cantidadDisponible: 200,
    unidadTrae: 100,
    precioUnidad: 13.24,
    unidadesComprar: 2,
    precioTotal: 26.48,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "emp-3",
    nombre: "bandeja 11,1x11,1,x6,3",
    tipo: "Empaques",
    cantidadDisponible: 300,
    unidadTrae: 100,
    precioUnidad: 13.92,
    unidadesComprar: 3,
    precioTotal: 41.76,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "emp-4",
    nombre: "stickers (1er pago)",
    tipo: "Empaques",
    cantidadDisponible: 324,
    unidadTrae: 324,
    precioUnidad: 15.75,
    unidadesComprar: 1,
    precioTotal: 15.75,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "emp-5",
    nombre: "stickers (2do pago)",
    tipo: "Empaques",
    cantidadDisponible: 324,
    unidadTrae: 324,
    precioUnidad: 15.75,
    unidadesComprar: 1,
    precioTotal: 15.75,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "emp-6",
    nombre: "tenedores",
    tipo: "Empaques",
    cantidadDisponible: 300,
    unidadTrae: 25,
    precioUnidad: 0.37,
    unidadesComprar: 12,
    precioTotal: 4.44,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "emp-7",
    nombre: "cucharas",
    tipo: "Empaques",
    cantidadDisponible: 300,
    unidadTrae: 25,
    precioUnidad: 0.37,
    unidadesComprar: 12,
    precioTotal: 4.44,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "emp-8",
    nombre: "pajillas sin emboltorio azul",
    tipo: "Empaques",
    cantidadDisponible: 300,
    unidadTrae: null,
    precioUnidad: null,
    unidadesComprar: null,
    precioTotal: null,
    estadoPago: null,
    pagadoCon: null,
    comentario: null,
  },
  {
    id: "emp-9",
    nombre: "pajillas con emboltorio",
    tipo: "Empaques",
    cantidadDisponible: 1000,
    unidadTrae: 500,
    precioUnidad: 3.98,
    unidadesComprar: 2,
    precioTotal: 7.96,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "emp-10",
    nombre: "servilletas",
    tipo: "Empaques",
    cantidadDisponible: 1012,
    unidadTrae: 1012,
    precioUnidad: 10.0,
    unidadesComprar: 1,
    precioTotal: 10.0,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "emp-11",
    nombre: "Bolsas para guardar la fruta picada",
    tipo: "Empaques",
    cantidadDisponible: 200,
    unidadTrae: 100,
    precioUnidad: 1.14,
    unidadesComprar: 2,
    precioTotal: 2.28,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },

  // MATERIA PRIMA
  {
    id: "mp-1",
    nombre: "Jarabes",
    tipo: "Materia Prima",
    cantidadDisponible: 8,
    unidadTrae: 1,
    precioUnidad: 2.75,
    unidadesComprar: 8,
    precioTotal: 22.0,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-2",
    nombre: "Jalea de tamarindo",
    tipo: "Materia Prima",
    cantidadDisponible: 0,
    unidadTrae: null,
    precioUnidad: null,
    unidadesComprar: null,
    precioTotal: 0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-3",
    nombre: "Guineo caja",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 12.0,
    unidadesComprar: 1,
    precioTotal: 12.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-4",
    nombre: "Piña caja",
    tipo: "Materia Prima",
    cantidadDisponible: 5,
    unidadTrae: 5,
    precioUnidad: 11.0,
    unidadesComprar: 1,
    precioTotal: 11.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-5",
    nombre: "Sal 400 gramos",
    tipo: "Materia Prima",
    cantidadDisponible: 4,
    unidadTrae: 1,
    precioUnidad: 0.25,
    unidadesComprar: 4,
    precioTotal: 1.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-6",
    nombre: "Limon caja",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 20.0,
    unidadesComprar: 1,
    precioTotal: 20.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-7",
    nombre: "Chile",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 17.49,
    unidadesComprar: 1,
    precioTotal: 17.49,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-8",
    nombre: "Aiuashte",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 5.0,
    unidadesComprar: 1,
    precioTotal: 5.0,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-9",
    nombre: "Salsa negra",
    tipo: "Materia Prima",
    cantidadDisponible: 3,
    unidadTrae: 1,
    precioUnidad: 1.25,
    unidadesComprar: 3,
    precioTotal: 3.75,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-10",
    nombre: "Salsa perri 420ml",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 1.65,
    unidadesComprar: 1,
    precioTotal: 1.65,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-11",
    nombre: "Tajin 475ml",
    tipo: "Materia Prima",
    cantidadDisponible: 2,
    unidadTrae: 1,
    precioUnidad: 3.5,
    unidadesComprar: 2,
    precioTotal: 7.0,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-12",
    nombre: "Chamoy galon",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 12.0,
    unidadesComprar: 1,
    precioTotal: 12.0,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-13",
    nombre: "Leche condensada 390 ml",
    tipo: "Materia Prima",
    cantidadDisponible: 2,
    unidadTrae: 1,
    precioUnidad: 2.5,
    unidadesComprar: 2,
    precioTotal: 5.0,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-14",
    nombre: "Leche liquida 3785 ml",
    tipo: "Materia Prima",
    cantidadDisponible: 5,
    unidadTrae: 1,
    precioUnidad: 5.7,
    unidadesComprar: 5,
    precioTotal: 28.5,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-15",
    nombre: "Nachos",
    tipo: "Materia Prima",
    cantidadDisponible: 120,
    unidadTrae: 12,
    precioUnidad: 1.5,
    unidadesComprar: 10,
    precioTotal: 15.0,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-16",
    nombre: "Hielo",
    tipo: "Materia Prima",
    cantidadDisponible: 400,
    unidadTrae: 100,
    precioUnidad: 2.5,
    unidadesComprar: 4,
    precioTotal: 10.0,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-17",
    nombre: "Gomita libra",
    tipo: "Materia Prima",
    cantidadDisponible: 3,
    unidadTrae: 1,
    precioUnidad: 3.0,
    unidadesComprar: 3,
    precioTotal: 9.0,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-18",
    nombre: "Mango caja",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 25.0,
    unidadesComprar: 1,
    precioTotal: 25.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-19",
    nombre: "Pepino caja",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 25.0,
    unidadesComprar: 1,
    precioTotal: 25.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-20",
    nombre: "Fresa caja",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 48.0,
    unidadesComprar: 1,
    precioTotal: 48.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-21",
    nombre: "Tomate caja",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 20.0,
    unidadesComprar: 1,
    precioTotal: 20.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-22",
    nombre: "Cebolla caja",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 20.0,
    unidadesComprar: 1,
    precioTotal: 20.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-23",
    nombre: "Cilantro manojo",
    tipo: "Materia Prima",
    cantidadDisponible: 2,
    unidadTrae: 1,
    precioUnidad: 1.0,
    unidadesComprar: 2,
    precioTotal: 2.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-24",
    nombre: "Camaron",
    tipo: "Materia Prima",
    cantidadDisponible: 2000,
    unidadTrae: 40,
    precioUnidad: 2.0,
    unidadesComprar: 50,
    precioTotal: 100.0,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-25",
    nombre: "agua alpina en botella 699ml",
    tipo: "Materia Prima",
    cantidadDisponible: 72,
    unidadTrae: 24,
    precioUnidad: 6.29,
    unidadesComprar: 3,
    precioTotal: 18.87,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-26",
    nombre: "lata sutida soda",
    tipo: "Materia Prima",
    cantidadDisponible: 24,
    unidadTrae: 24,
    precioUnidad: 12.49,
    unidadesComprar: 1,
    precioTotal: 12.49,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-27",
    nombre: "Kolashampan",
    tipo: "Materia Prima",
    cantidadDisponible: 24,
    unidadTrae: 24,
    precioUnidad: 6.49,
    unidadesComprar: 1,
    precioTotal: 6.49,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-28",
    nombre: "lata coca cola soda",
    tipo: "Materia Prima",
    cantidadDisponible: 48,
    unidadTrae: 24,
    precioUnidad: 16.2,
    unidadesComprar: 2,
    precioTotal: 32.4,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-29",
    nombre: "Gas",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 14.0,
    unidadesComprar: 1,
    precioTotal: 14.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-30",
    nombre: "Canela",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 3.0,
    unidadesComprar: 1,
    precioTotal: 3.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
  {
    id: "mp-31",
    nombre: "Escencia de vainilla",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 1.0,
    unidadesComprar: 1,
    precioTotal: 1.0,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "mp-32",
    nombre: "Limon (compra adicional)",
    tipo: "Materia Prima",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 25.0,
    unidadesComprar: 1,
    precioTotal: 25.0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },

  // TRANSPORTE
  {
    id: "tr-1",
    nombre: "Gasolina para viaje 1 de camarones",
    tipo: "Transporte",
    cantidadDisponible: 1,
    unidadTrae: 1,
    precioUnidad: 40.0,
    unidadesComprar: 1,
    precioTotal: 40.0,
    estadoPago: "Pagado",
    pagadoCon: "Financiado",
    comentario: null,
  },
  {
    id: "tr-2",
    nombre: "Gasolina para viaje 2 de camarones",
    tipo: "Transporte",
    cantidadDisponible: 0,
    unidadTrae: null,
    precioUnidad: null,
    unidadesComprar: null,
    precioTotal: 0,
    estadoPago: "Pendiente",
    pagadoCon: "Financiado",
    comentario: "Pendiente",
  },
];

const formatMoney = (val: number | null) =>
  val === null || val === undefined ? "—" : `$${val.toFixed(2)}`;

export default function Page() {
  const [items, setItems] = useState<InsumoItem[]>(INSUMOS_INICIALES);
  const [hydrated, setHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<"inventario" | "financiero">(
    "inventario"
  );
  const [isOwner, setIsOwner] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [filtroTipo, setFiltroTipo] = useState<"Todos" | TipoInsumo>("Todos");
  const [stockDiario, setStockDiario] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignorar errores de almacenamiento local
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignorar errores de almacenamiento local
    }
  }, [items, hydrated]);

  const handleUnlockOwner = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === OWNER_PIN) {
      setIsOwner(true);
      setPinError("");
      setPinInput("");
    } else {
      setPinError("Clave incorrecta");
    }
  };

  const handleLockOwner = () => {
    setIsOwner(false);
    setActiveTab("inventario");
  };

  const handleAjustarStock = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              cantidadDisponible: Math.max(0, item.cantidadDisponible + delta),
            }
          : item
      )
    );
  };

  const handleRegistrarConteoDiario = (id: string) => {
    const conteo = stockDiario[id];
    if (conteo === undefined || Number.isNaN(conteo)) return;
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, cantidadDisponible: Math.max(0, conteo) }
          : item
      )
    );
  };

  const handleResetDatos = () => {
    setItems(INSUMOS_INICIALES);
    window.localStorage.removeItem(STORAGE_KEY);
  };

  const itemsFiltrados = useMemo(() => {
    return items.filter((item) => {
      const matchTipo = filtroTipo === "Todos" || item.tipo === filtroTipo;
      const matchTexto = item.nombre
        .toLowerCase()
        .includes(busqueda.toLowerCase());
      return matchTipo && matchTexto;
    });
  }, [items, filtroTipo, busqueda]);

  const resumenFinanciero = useMemo(() => {
    const totalEmpaques = items
      .filter((i) => i.tipo === "Empaques")
      .reduce((acc, i) => acc + (i.precioTotal ?? 0), 0);

    const totalMateriaPrima = items
      .filter((i) => i.tipo === "Materia Prima")
      .reduce((acc, i) => acc + (i.precioTotal ?? 0), 0);

    const totalTransporte = items
      .filter((i) => i.tipo === "Transporte")
      .reduce((acc, i) => acc + (i.precioTotal ?? 0), 0);

    const totalPagado = items
      .filter((i) => i.estadoPago?.toLowerCase() === "pagado")
      .reduce((acc, i) => acc + (i.precioTotal ?? 0), 0);

    const totalPendiente = items
      .filter((i) => i.estadoPago?.toLowerCase().includes("pendiente"))
      .reduce((acc, i) => acc + (i.precioTotal ?? 0), 0);

    return {
      totalEmpaques,
      totalMateriaPrima,
      totalTransporte,
      totalGeneral: totalEmpaques + totalMateriaPrima + totalTransporte,
      totalPagado,
      totalPendiente,
    };
  }, [items]);

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-6 text-slate-800">
      {/* Encabezado y navegación */}
      <header className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("inventario")}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
              activeTab === "inventario"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Inventario
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("financiero")}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
              activeTab === "financiero"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Financiero (Solo Dueño)
          </button>
        </div>

        {/* Estado de sesión del dueño */}
        {isOwner ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
              Modo Dueño Activo
            </span>
            <button
              type="button"
              onClick={handleResetDatos}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 hover:bg-slate-100"
            >
              Restaurar base Excel
            </button>
            <button
              type="button"
              onClick={handleLockOwner}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 hover:bg-slate-100"
            >
              Bloquear vista dueño
            </button>
          </div>
        ) : (
          <form onSubmit={handleUnlockOwner} className="flex items-center gap-2">
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Clave dueño"
              className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg w-32"
            />
            <button
              type="submit"
              className="px-3 py-1.5 text-sm font-medium bg-slate-800 text-white rounded-lg hover:bg-slate-900"
            >
              Desbloquear
            </button>
            {pinError && (
              <span className="text-xs text-red-600 font-medium">{pinError}</span>
            )}
          </form>
        )}
      </header>

      {/* VISTA INVENTARIO */}
      {activeTab === "inventario" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* COLUMNA IZQUIERDA: Inventario Diario y Control de Stock */}
          <section className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                Inventario Diario y Control de Stock
              </h2>
              <p className="text-xs text-slate-500">
                Ajuste rápido o registro de conteo físico del día.
              </p>
            </div>

            <div className="space-y-2.5 max-h-[70vh] overflow-y-auto pr-1">
              {itemsFiltrados.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-slate-100 bg-slate-50/70"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">
                      {item.nombre}
                    </p>
                    <p className="text-xs text-slate-500">
                      Disp:{" "}
                      <span className="font-bold text-slate-900">
                        {item.cantidadDisponible}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleAjustarStock(item.id, -1)}
                      className="w-7 h-7 rounded bg-white border border-slate-300 text-slate-700 font-bold hover:bg-slate-100"
                      title="Restar 1"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAjustarStock(item.id, 1)}
                      className="w-7 h-7 rounded bg-white border border-slate-300 text-slate-700 font-bold hover:bg-slate-100"
                      title="Sumar 1"
                    >
                      +
                    </button>
                    <input
                      type="number"
                      min={0}
                      placeholder="Conteo"
                      value={stockDiario[item.id] ?? ""}
                      onChange={(e) =>
                        setStockDiario((prev) => ({
                          ...prev,
                          [item.id]: Number(e.target.value),
                        }))
                      }
                      className="w-16 px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => handleRegistrarConteoDiario(item.id)}
                      className="px-2 py-1 text-xs font-medium rounded bg-blue-600 text-white hover:bg-blue-700"
                    >
                      Fijar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* COLUMNA DERECHA: Inventario limpio + Bloque de Materiales e Insumos para el dueño */}
          <div className="lg:col-span-7 space-y-6">
            {/* Buscador y filtro */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-wrap items-center justify-between gap-3">
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar insumo..."
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg flex-1 min-w-[200px]"
              />
              <div className="flex flex-wrap items-center gap-2">
                {(["Todos", "Empaques", "Materia Prima", "Transporte"] as const).map(
                  (tipo) => (
                    <button
                      key={tipo}
                      type="button"
                      onClick={() => setFiltroTipo(tipo)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                        filtroTipo === tipo
                          ? "bg-slate-900 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {tipo}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Tabla limpia de Inventario: SOLO nombre y cantidad disponible */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">
                  Inventario Disponible
                </h2>
                <span className="text-xs text-slate-500">
                  {itemsFiltrados.length} artículos
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                      <th className="py-3 px-4 font-semibold">Nombre</th>
                      <th className="py-3 px-4 font-semibold text-right">
                        Cantidad Disponible
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {itemsFiltrados.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/70">
                        <td className="py-2.5 px-4 font-medium text-slate-800">
                          {item.nombre}
                        </td>
                        <td className="py-2.5 px-4 text-right font-bold text-slate-900">
                          {item.cantidadDisponible}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Bloque completo de Materiales e Insumos (Empaques y Materia Prima) con precios y detalles: SOLO DUEÑO */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Materiales e Insumos (Empaques y Materia Prima) — Detalle y Precios
                  </h2>
                  <p className="text-xs text-slate-500">
                    Información confidencial visible únicamente para el dueño.
                  </p>
                </div>
              </div>

              {!isOwner ? (
                <div className="p-6 text-center bg-slate-50">
                  <p className="text-sm font-medium text-slate-700 mb-1">
                    Detalle de precios, compras y costos oculto para el personal.
                  </p>
                  <p className="text-xs text-slate-500">
                    Ingresa tu clave de dueño arriba para ver el bloque completo con
                    precios y detalles.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 uppercase text-slate-500">
                        <th className="py-2.5 px-3 font-semibold">Detalle</th>
                        <th className="py-2.5 px-3 font-semibold">
                          Compra (Uds × Trae)
                        </th>
                        <th className="py-2.5 px-3 font-semibold text-right">
                          Precio Ud.
                        </th>
                        <th className="py-2.5 px-3 font-semibold text-right">
                          Precio Total
                        </th>
                        <th className="py-2.5 px-3 font-semibold text-right">
                          Total Disp.
                        </th>
                        <th className="py-2.5 px-3 font-semibold">Estado</th>
                        <th className="py-2.5 px-3 font-semibold">Pago</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {itemsFiltrados.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/70">
                          <td className="py-2 px-3">
                            <div className="font-semibold text-slate-800">
                              {item.nombre}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {item.tipo}
                              {item.comentario ? ` • ${item.comentario}` : ""}
                            </div>
                          </td>
                          <td className="py-2 px-3 text-slate-700">
                            {item.unidadesComprar && item.unidadTrae
                              ? `${item.unidadesComprar} × ${item.unidadTrae}`
                              : "—"}
                          </td>
                          <td className="py-2 px-3 text-right font-medium text-slate-700">
                            {formatMoney(item.precioUnidad)}
                          </td>
                          <td className="py-2 px-3 text-right font-bold text-slate-900">
                            {formatMoney(item.precioTotal)}
                          </td>
                          <td className="py-2 px-3 text-right font-bold text-slate-900">
                            {item.cantidadDisponible}
                          </td>
                          <td className="py-2 px-3">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                                item.estadoPago?.toLowerCase() === "pagado"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {item.estadoPago ?? "—"}
                            </span>
                          </td>
                          <td className="py-2 px-3 text-slate-600">
                            {item.pagadoCon ?? "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {/* VISTA FINANCIERO (SOLO DUEÑO) */}
      {activeTab === "financiero" && (
        <div className="space-y-6">
          {!isOwner ? (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 text-center max-w-md mx-auto">
              <h2 className="text-lg font-bold text-slate-900 mb-2">
                Sección Financiera Restringida
              </h2>
              <p className="text-sm text-slate-600">
                Esta información solo puede verla el dueño. Ingresa tu clave en la
                barra superior para acceder.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500 uppercase font-semibold">
                    Empaques
                  </p>
                  <p className="text-xl font-bold text-slate-900 mt-1">
                    {formatMoney(resumenFinanciero.totalEmpaques)}
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500 uppercase font-semibold">
                    Materia Prima
                  </p>
                  <p className="text-xl font-bold text-slate-900 mt-1">
                    {formatMoney(resumenFinanciero.totalMateriaPrima)}
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500 uppercase font-semibold">
                    Transporte
                  </p>
                  <p className="text-xl font-bold text-slate-900 mt-1">
                    {formatMoney(resumenFinanciero.totalTransporte)}
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-emerald-200 shadow-sm">
                  <p className="text-xs text-emerald-700 uppercase font-semibold">
                    Pagado
                  </p>
                  <p className="text-xl font-bold text-emerald-700 mt-1">
                    {formatMoney(resumenFinanciero.totalPagado)}
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm">
                  <p className="text-xs text-amber-700 uppercase font-semibold">
                    Pendiente
                  </p>
                  <p className="text-xl font-bold text-amber-700 mt-1">
                    {formatMoney(resumenFinanciero.totalPendiente)}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900">
                    Desglose Financiero de Insumos y Compras
                  </h2>
                  <span className="text-sm font-bold text-slate-900">
                    Total General: {formatMoney(resumenFinanciero.totalGeneral)}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 uppercase text-slate-500">
                        <th className="py-2.5 px-3 font-semibold">Detalle</th>
                        <th className="py-2.5 px-3 font-semibold">Tipo</th>
                        <th className="py-2.5 px-3 font-semibold">
                          Compra (Uds × Trae)
                        </th>
                        <th className="py-2.5 px-3 font-semibold text-right">
                          Precio Ud.
                        </th>
                        <th className="py-2.5 px-3 font-semibold text-right">
                          Total
                        </th>
                        <th className="py-2.5 px-3 font-semibold">Estado</th>
                        <th className="py-2.5 px-3 font-semibold">Fuente</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {items.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/70">
                          <td className="py-2 px-3 font-medium text-slate-800">
                            {item.nombre}
                          </td>
                          <td className="py-2 px-3 text-slate-600">{item.tipo}</td>
                          <td className="py-2 px-3 text-slate-700">
                            {item.unidadesComprar && item.unidadTrae
                              ? `${item.unidadesComprar} × ${item.unidadTrae}`
                              : "—"}
                          </td>
                          <td className="py-2 px-3 text-right text-slate-700">
                            {formatMoney(item.precioUnidad)}
                          </td>
                          <td className="py-2 px-3 text-right font-bold text-slate-900">
                            {formatMoney(item.precioTotal)}
                          </td>
                          <td className="py-2 px-3">
                            {item.estadoPago ?? "—"}
                          </td>
                          <td className="py-2 px-3 text-slate-600">
                            {item.pagadoCon ?? "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </main>
  );
}