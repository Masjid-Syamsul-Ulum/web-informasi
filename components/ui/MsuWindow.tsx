type MsuWindowProps = {
  size?: "large" | "small";
  children?: React.ReactNode;
};

/**
 * Jendela gedung MSU yang menyala: kaca, kisi, dan bingkai krem.
 * Isi (logo, ikon) tampil di kaca bagian bawah. Bungkus dengan elemen berkelas `window` dan `data-size`
 * yang sama, lalu atur terang lampunya lewat variabel CSS --level (0 sampai 1).
 */
export function MsuWindow({ size = "large", children }: MsuWindowProps) {
  return (
    <>
      <span aria-hidden className="window-glass">
        {children}
      </span>
      {size === "large" ? (
        <svg aria-hidden viewBox="0 0 200 340" className="window-frame">
          <path className="lattice" strokeWidth="4" d="M29 138H171M100 34V138M29 96V258M171 96V258" />
          <path className="lattice" strokeWidth="2.5" d="M64 64V138M136 64V138M44 88H156M29 113H171" />
          <path className="moulding" strokeWidth="4" d="M25 261H175" />
          <path className="moulding" strokeWidth="6" d="M22 90V338M178 90V338" />
          <path className="moulding" strokeWidth="10" d="M12 97L100 20L188 97" />
        </svg>
      ) : (
        <svg aria-hidden viewBox="0 0 100 226" className="window-frame">
          <path className="lattice" strokeWidth="2.5" d="M17 92H83M50 26V92M18 62V196M82 62V196M18 72H82" />
          <path className="moulding" strokeWidth="3" d="M14 198H86" />
          <path className="moulding" strokeWidth="4" d="M13 55V224M87 55V224" />
          <path className="moulding" strokeWidth="7" d="M6 59L50 15L94 59" />
        </svg>
      )}
    </>
  );
}
