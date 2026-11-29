"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { IconArrowRight, IconClose } from "@/components/icons";
import type { BoardGroup, Division, DivisionUnit, ImageAsset } from "@/content/types";

type OrgChartProps = {
  period: string;
  decreeNumber: string;
  decreeDate: string;
  decreeLocation: string;
  executiveChair: {
    name: string;
    role: string;
    photo: ImageAsset;
  };
  advisoryBoards: BoardGroup[];
  divisions: Division[];
};

type SelectedNode =
  | { type: "board"; board: BoardGroup }
  | { type: "chairman" }
  | { type: "division"; division: Division; index: number }
  | { type: "unit"; division: Division; divisionIndex: number; unit: DivisionUnit };

export function OrgChart({
  period,
  decreeNumber,
  decreeDate,
  decreeLocation,
  executiveChair,
  advisoryBoards,
  divisions,
}: OrgChartProps) {
  const [selected, setSelected] = useState<SelectedNode | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const isBoardSelected = (title: string) =>
    selected?.type === "board" && selected.board.title === title;
  const isChairmanSelected = selected?.type === "chairman";
  const isDivisionSelected = (name: string) =>
    selected?.type === "division" && selected.division.name === name;
  const isUnitSelected = (divName: string, unitName: string) =>
    selected?.type === "unit" &&
    selected.division.name === divName &&
    selected.unit.name === unitName;

  return (
    <div>
      {/* BINGKAI ATAS: Dewan Pembina, Dewan Pengawas, dan Ketua DKM */}
      <div className="mx-auto max-w-2xl rounded-3xl border border-brand-900/15 bg-white/80 p-4 shadow-xs sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          {advisoryBoards.map((board) => {
            const active = isBoardSelected(board.title);
            return (
              <button
                key={board.title}
                type="button"
                onClick={() => setSelected({ type: "board", board })}
                className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${
                  active
                    ? "bg-brand-950 text-white ring-2 ring-gold-400"
                    : "bg-brand-700 text-white hover:bg-brand-900"
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-snug">{board.title} DKM Syamsul Ulum</p>
                  <p className="mt-0.5 text-[11px] tabular-nums text-white/75">
                    {board.members.length + 2} Pengurus · Klik detail
                  </p>
                </div>
                <IconArrowRight className="size-4 shrink-0 text-gold-400" />
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex justify-center">
          <button
            type="button"
            onClick={() => setSelected({ type: "chairman" })}
            className={`flex w-full max-w-sm items-center gap-3.5 rounded-2xl px-4 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${
              isChairmanSelected
                ? "bg-brand-950 text-white ring-2 ring-gold-400"
                : "bg-brand-900 text-white hover:bg-brand-950"
            }`}
          >
            <div className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-white/10 ring-1 ring-gold-400/60">
              <Image
                src={executiveChair.photo.src}
                alt={executiveChair.photo.alt}
                fill
                sizes="44px"
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-extrabold leading-snug">{executiveChair.role}</p>
              <p className="truncate text-xs text-white/80">{executiveChair.name}</p>
            </div>
            <IconArrowRight className="size-4 shrink-0 text-gold-400" />
          </button>
        </div>
      </div>

      {/* GARIS CABANG KOMANDO KE 5 KOLOM DIVISI */}
      <div aria-hidden className="mx-auto h-7 w-0.5 bg-brand-900/25" />
      <div aria-hidden className="hidden h-0.5 bg-brand-900/25 lg:mx-[10%] lg:block" />

      {/* 5 KOLOM DIVISI & UNIT BERTUMPUK KE BAWAH (PERSIS POSTER) */}
      <div className="grid gap-4 lg:grid-cols-5 lg:gap-3">
        {divisions.map((division, divIdx) => {
          const divActive = isDivisionSelected(division.name);
          return (
            <div key={division.name} className="flex flex-col">
              {/* Garis vertikal dari batang utama ke kolom divisi (desktop) */}
              <div aria-hidden className="mx-auto hidden h-6 w-0.5 bg-brand-900/25 lg:block" />

              <div className="flex h-full flex-col rounded-3xl border border-brand-900/15 bg-white/70 p-2.5">
                {/* HEADER DIVISI (Hijau) */}
                <button
                  type="button"
                  onClick={() =>
                    setSelected({ type: "division", division, index: divIdx })
                  }
                  className={`flex min-h-24 w-full flex-col items-center justify-center rounded-2xl px-3 py-3.5 text-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${
                    divActive
                      ? "bg-brand-950 text-white ring-2 ring-gold-400"
                      : "bg-brand-700 text-white hover:bg-brand-900"
                  }`}
                >
                  <div className="relative mb-2 size-10 overflow-hidden rounded-full bg-white/15 ring-2 ring-gold-400/70">
                    <Image
                      src={division.chairPhoto.src}
                      alt={division.chairPhoto.alt}
                      fill
                      sizes="40px"
                      className="object-cover object-top"
                    />
                  </div>
                  <p className="text-xs font-extrabold leading-snug text-balance">
                    {division.name}
                  </p>
                </button>

                {/* DAFTAR UNIT BERTUMPUK KE BAWAH */}
                <div className="mt-2.5 flex flex-1 flex-col gap-2">
                  {division.units.map((unit) => {
                    const unitActive = isUnitSelected(division.name, unit.name);
                    return (
                      <button
                        key={unit.name}
                        type="button"
                        onClick={() =>
                          setSelected({
                            type: "unit",
                            division,
                            divisionIndex: divIdx,
                            unit,
                          })
                        }
                        className={`flex w-full items-center justify-center rounded-2xl px-3 py-3 text-center text-xs font-semibold leading-snug transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${
                          unitActive
                            ? "bg-brand-900 text-white shadow-sm ring-2 ring-gold-400"
                            : "bg-white text-brand-900 ring-1 ring-brand-900/10 hover:bg-brand-100/70 hover:ring-brand-700/40"
                        }`}
                      >
                        {unit.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* PANEL MELAYANG DI TENGAH (CENTERED MODAL) */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Detail pengurus DKM Syamsul Ulum"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Tutup panel detail"
            onClick={() => setSelected(null)}
            className="fixed inset-0 bg-brand-950/50 backdrop-blur-[2px]"
          />

          {/* Konten Panel */}
          <div className="relative z-10 flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-ink/10">
            {/* Header Panel */}
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 bg-brand-900 px-6 py-5 text-white">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wider text-gold-400 uppercase">
                  {selected.type === "board" && "Dewan DKM"}
                  {selected.type === "chairman" && "Pengurus Harian"}
                  {selected.type === "division" &&
                    `Divisi ${selected.index + 1} · ${selected.division.units.length} Unit`}
                  {selected.type === "unit" && selected.division.name}
                </p>
                <h3 className="mt-1 text-lg font-extrabold leading-snug text-white">
                  {selected.type === "board" && `${selected.board.title} DKM Syamsul Ulum`}
                  {selected.type === "chairman" && executiveChair.role}
                  {selected.type === "division" && selected.division.name}
                  {selected.type === "unit" && selected.unit.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup panel"
                onClick={() => setSelected(null)}
                className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-gold-400"
              >
                <IconClose className="size-5" />
              </button>
            </div>

            {/* Body Panel (Scrollable) */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {selected.type === "board" && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 rounded-2xl bg-cream p-4">
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-brand-100">
                        <Image
                          src={selected.board.chairPhoto.src}
                          alt={selected.board.chairPhoto.alt}
                          fill
                          sizes="64px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-brand-700">
                          Ketua {selected.board.title}
                        </p>
                        <p className="mt-0.5 font-bold leading-snug text-brand-900">
                          {selected.board.chair}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl bg-cream p-4">
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-brand-100">
                        <Image
                          src={selected.board.secretaryPhoto.src}
                          alt={selected.board.secretaryPhoto.alt}
                          fill
                          sizes="64px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-brand-700">
                          Sekretaris {selected.board.title}
                        </p>
                        <p className="mt-0.5 font-bold leading-snug text-brand-900">
                          {selected.board.secretary}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold tracking-wider text-ink/55 uppercase">
                      Anggota ({selected.board.members.length})
                    </p>
                    <ol className="mt-3 divide-y divide-ink/10 text-sm text-ink/85">
                      {selected.board.members.map((member, i) => (
                        <li key={member} className="flex items-baseline gap-3 py-2.5">
                          <span className="font-mono text-xs font-semibold tabular-nums text-brand-700">
                            {i + 1}.
                          </span>
                          <span>{member}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              {selected.type === "chairman" && (
                <div className="space-y-6">
                  <div className="mx-auto w-48">
                    <div className="relative aspect-square overflow-hidden rounded-3xl bg-brand-100 ring-2 ring-gold-400">
                      <Image
                        src={executiveChair.photo.src}
                        alt={executiveChair.photo.alt}
                        fill
                        sizes="192px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-extrabold text-brand-900">{executiveChair.name}</p>
                    <p className="mt-1 text-sm font-medium text-brand-700">{executiveChair.role}</p>
                    <p className="mt-1 text-xs tabular-nums text-ink/60">{period}</p>
                  </div>
                  <div className="rounded-2xl bg-cream p-4 text-xs leading-relaxed text-ink/75">
                    <p className="font-bold text-brand-900">SK Nomor: {decreeNumber}</p>
                    <p className="mt-1">
                      Ditetapkan di {decreeLocation}, {decreeDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-ink/55 uppercase">
                      Membawahi {divisions.length} Divisi
                    </p>
                    <div className="mt-3 space-y-2">
                      {divisions.map((div, idx) => (
                        <button
                          key={div.name}
                          type="button"
                          onClick={() =>
                            setSelected({ type: "division", division: div, index: idx })
                          }
                          className="flex w-full items-center justify-between gap-3 rounded-2xl bg-cream px-4 py-3 text-left text-sm font-semibold text-brand-900 transition-colors hover:bg-brand-100"
                        >
                          <span>{div.name}</span>
                          <IconArrowRight className="size-4 shrink-0 text-brand-700" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selected.type === "division" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-4 rounded-2xl bg-cream p-4">
                    <div className="relative size-18 shrink-0 overflow-hidden rounded-2xl bg-brand-100">
                      <Image
                        src={selected.division.chairPhoto.src}
                        alt={selected.division.chairPhoto.alt}
                        fill
                        sizes="72px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-brand-700">Ketua Divisi</p>
                      <p className="mt-0.5 text-base font-bold leading-snug text-brand-900">
                        {selected.division.chair}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold tracking-wider text-ink/55 uppercase">
                      Daftar Unit ({selected.division.units.length})
                    </p>
                    <div className="mt-3 space-y-2">
                      {selected.division.units.map((unit) => (
                        <button
                          key={unit.name}
                          type="button"
                          onClick={() =>
                            setSelected({
                              type: "unit",
                              division: selected.division,
                              divisionIndex: selected.index,
                              unit,
                            })
                          }
                          className="flex w-full items-center justify-between gap-3 rounded-2xl bg-cream px-4 py-3.5 text-left transition-colors hover:bg-brand-100"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-brand-900">{unit.name}</p>
                            {unit.chair && (
                              <p className="mt-0.5 truncate text-xs text-ink/65">
                                Ketua: {unit.chair}
                              </p>
                            )}
                            {unit.note && (
                              <p className="mt-0.5 text-xs font-medium text-brand-700">
                                {unit.note}
                              </p>
                            )}
                          </div>
                          <IconArrowRight className="size-4 shrink-0 text-brand-700" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selected.type === "unit" && (
                <div className="space-y-6">
                  <button
                    type="button"
                    onClick={() =>
                      setSelected({
                        type: "division",
                        division: selected.division,
                        index: selected.divisionIndex,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:text-brand-900"
                  >
                    ← Kembali ke {selected.division.name}
                  </button>

                  {selected.unit.note && (
                    <div className="rounded-2xl bg-cream p-4">
                      <p className="text-xs text-ink/60">Keterangan</p>
                      <p className="mt-1 text-base font-bold text-brand-900">
                        {selected.unit.note}
                      </p>
                    </div>
                  )}

                  {selected.unit.chair && (
                    <div className="space-y-3 rounded-2xl bg-cream p-4 text-sm">
                      <div>
                        <p className="text-xs font-semibold text-brand-700">Ketua</p>
                        <p className="mt-0.5 font-bold text-brand-900">{selected.unit.chair}</p>
                      </div>

                      {selected.unit.viceChairs &&
                        selected.unit.viceChairs.map((vc, vcIdx) => (
                          <div key={vc} className="border-t border-ink/10 pt-3">
                            <p className="text-xs font-semibold text-brand-700">
                              {selected.unit.viceChairs && selected.unit.viceChairs.length > 1
                                ? `Wakil ${vcIdx + 1}`
                                : "Wakil"}
                            </p>
                            <p className="mt-0.5 font-bold text-brand-900">{vc}</p>
                          </div>
                        ))}

                      {selected.unit.secretary && (
                        <div className="border-t border-ink/10 pt-3">
                          <p className="text-xs font-semibold text-brand-700">Sekretaris</p>
                          <p className="mt-0.5 font-bold text-brand-900">
                            {selected.unit.secretary}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {selected.unit.members && selected.unit.members.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-ink/55 uppercase">
                        Anggota ({selected.unit.members.length})
                      </p>
                      <ol className="mt-3 divide-y divide-ink/10 text-sm text-ink/85">
                        {selected.unit.members.map((member, mIdx) => (
                          <li key={member} className="flex items-baseline gap-3 py-2.5">
                            <span className="font-mono text-xs font-semibold tabular-nums text-brand-700">
                              {mIdx + 1}.
                            </span>
                            <span>{member}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
