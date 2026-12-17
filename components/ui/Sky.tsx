/**
 * Langit yang menyambungkan dua suasana: `to="cream"` pagi (malam ke siang), `to="night"` senja (siang ke malam).
 * Taruh di antara section gelap dan terang. Paling banyak satu pagi dan satu senja per halaman.
 * Boleh diisi satu hal yang berdiri di cakrawala, misalnya BuildingLine.
 */
export function Sky({ to, children }: { to: "cream" | "night"; children?: React.ReactNode }) {
  return (
    <div className={`relative flex items-end justify-center overflow-hidden ${children ? "min-h-[24rem] sm:min-h-[30rem]" : "min-h-72 sm:min-h-80"} ${to === "cream" ? "sky-dawn" : "sky-dusk"}`}>{children}</div>
  );
}
