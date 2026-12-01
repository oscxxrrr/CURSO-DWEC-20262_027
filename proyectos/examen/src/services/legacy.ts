// @author Oscar Martinez
// @fecha 20/11/2026
// @modelo A
// Bloque A · Código heredado con 5 errores de tipo.
// Corrige cada error SIN usar any, as ni // @ts-ignore, y deja encima de cada
// corrección un comentario de una línea que explique el motivo.

export interface Hiker {
  name: string;
  age: number;
  email: string; // tenia ? y no se permiten.
}

export const guide: Hiker = {
  name: "Lucía",
  age: 23,
  email: "luicia@gmail.com"
  // le faltaba rellenar todos los datos del objeto Hiker
};

export const groupSize: number = Number("12"); // o quitarle las comillas para que sea un numero directamente ya que le estabamos pasando un string

export function emailDomain(hiker: Hiker): string {
  return hiker.email.split("@")[1];
}

export function totalAge(hikers: Hiker[]): number {
  return hikers.reduce((sum, hiker) => sum + hiker.age);
}

export function hikerLabel(hiker: Hiker) { // no estabamos especificando su prototipado
  return `${hiker.name} (${hiker.age} años)`;
}
