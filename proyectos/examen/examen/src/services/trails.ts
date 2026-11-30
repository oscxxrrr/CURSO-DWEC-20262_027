// @author Oscar Martinez
// @fecha 20/11/2026
// @modelo A
// Datos iniciales (dados en el enunciado). Las fotos están en public/trails/.

import type { Difficulty, Trail } from "../types/trail";

export const DEFAULT_IMAGE = "/trails/default.svg";

export const DIFFICULTIES: readonly Difficulty[] = ["fácil", "media", "difícil"];

export const initialTrails: Trail[] = [
  { id: 1, name: "Caminito del Rey", province: "Málaga", km: 8, elevation: 100, difficulty: "media", image: "/trails/caminito-del-rey.jpg", done: false },
  { id: 2, name: "Los Cahorros de Monachil", province: "Granada", km: 8, elevation: 300, difficulty: "fácil", image: "/trails/los-cahorros.jpg", done: true },
  { id: 3, name: "Río Borosa", province: "Jaén", km: 21, elevation: 600, difficulty: "media", image: "/trails/rio-borosa.jpg", done: false },
  { id: 4, name: "Mulhacén por Capileira", province: "Granada", km: 18, elevation: 1300, difficulty: "difícil", image: "/trails/mulhacen.jpg", done: false },
  { id: 5, name: "Torcal de Antequera", province: "Málaga", km: 3, elevation: 100, difficulty: "fácil", image: "/trails/torcal.jpg", done: true },
  { id: 6, name: "Garganta Verde", province: "Cádiz", km: 5, elevation: 400, difficulty: "media", image: "/trails/garganta-verde.jpg", done: false },
  { id: 7, name: "Pinsapar de Grazalema", province: "Cádiz", km: 12, elevation: 500, difficulty: "media", image: "/trails/pinsapar.jpg", done: false },
  { id: 8, name: "Cerro del Hierro", province: "Sevilla", km: 5, elevation: 150, difficulty: "fácil", image: "/trails/cerro-del-hierro.jpg", done: true },
  { id: 9, name: "Playa de los Genoveses", province: "Almería", km: 10, elevation: 200, difficulty: "fácil", image: "/trails/genoveses.jpg", done: false },
  { id: 10, name: "Río Chillar", province: "Málaga", km: 16, elevation: 400, difficulty: "media", image: "/trails/rio-chillar.jpg", done: false },
  { id: 11, name: "Río Bailón en Zuheros", province: "Córdoba", km: 9, elevation: 350, difficulty: "media", image: "/trails/zuheros.jpg", done: false },
  { id: 12, name: "La Maroma", province: "Málaga", km: 19, elevation: 1500, difficulty: "difícil", image: "/trails/la-maroma.jpg", done: false },
];
