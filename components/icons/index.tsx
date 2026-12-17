// Ikon web MSU: satu ikon, satu lampu, satu gerak.
// - Grid 24, sudut tegas seperti bingkai jendela MSU.
// - `solid` bidang tebal, `thin` garis tipis, `light` satu cahaya emas. Sama seperti judul: tebal bertemu tipis.
// - Geraknya ada di app/icons.css dan menyala saat tautan atau tombol pembungkusnya disentuh atau difokus.
// Ikon baru mengikuti tiga aturan itu dan didaftarkan di /komponen.

type IconProps = React.SVGProps<SVGSVGElement>;
export type Icon = (props: IconProps) => React.JSX.Element;

function Svg({ name, className = "", children, ...props }: IconProps & { name: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`icon icon-${name} ${className}`} {...props}>
      {children}
    </svg>
  );
}

export const IconArrowRight: Icon = (props) => (
  <Svg name="arrow" {...props}>
    <path className="thin shaft" d="M3 12H19.6" />
    <path className="solid head" d="M12.6 5.4H15.5L21.4 12L15.5 18.6H12.6L18.5 12Z" />
  </Svg>
);

export const IconArrowUpRight: Icon = (props) => (
  <Svg name="arrow-up" {...props}>
    <path className="thin" d="M5 19L17.4 6.6" />
    <path className="solid" d="M7.6 4.6H19.4V16.4H17.1V6.9H7.6Z" />
  </Svg>
);

export const IconMosque: Icon = (props) => (
  <Svg name="mosque" {...props}>
    <path className="thin" d="M12 1V4M4.6 12.5V21M19.4 12.5V21M1.8 21.4H22.2" />
    <path className="solid" d="M12 3.2L17 7.4H7ZM7.4 8.6H16.6L22.4 12.6H1.6Z" />
    <path className="light side" d="M6.6 19V16.5L7.8 15.3L9 16.5V19ZM15 19V16.5L16.2 15.3L17.4 16.5V19Z" />
    <path className="light" d="M10.3 21V16.4L12 14.6L13.7 16.4V21Z" />
  </Svg>
);

export const IconCalendar: Icon = (props) => (
  <Svg name="calendar" {...props}>
    <path className="thin" d="M3.6 8V20.9H20.4V8" />
    <path className="solid" d="M3 4.4H6.7V2.2H8.7V4.4H15.3V2.2H17.3V4.4H21V9.2H3Z" />
    <path className="solid dates" d="M11.2 13H12.8V14.6H11.2ZM15.7 13H17.3V14.6H15.7ZM6.7 17H8.3V18.6H6.7ZM11.2 17H12.8V18.6H11.2Z" />
    <path className="light day" d="M5.7 15.2V12.9L7.5 11.1L9.3 12.9V15.2Z" />
  </Svg>
);

export const IconClock: Icon = (props) => (
  <Svg name="clock" {...props}>
    <circle className="thin" cx="12" cy="12" r="8.7" />
    <path className="solid hour" d="M10.9 6.6H13.1V13.1H10.9Z" />
    <path className="thin minute" d="M12 12L16 14.6" />
    <circle className="light sun-mark" cx="18.2" cy="5.8" r="2.5" />
  </Svg>
);

export const IconLocation: Icon = (props) => (
  <Svg name="location" {...props}>
    <ellipse className="thin ripple" cx="12" cy="20.6" rx="6" ry="1.9" />
    <g className="pin">
      <path className="solid" fillRule="evenodd" d="M12 20.4C12 20.4 4.9 14 4.9 8.6A7.1 7.1 0 0 1 19.1 8.6C19.1 14 12 20.4 12 20.4ZM9.4 11.8H14.6V7.6L12 5L9.4 7.6Z" />
      <path className="light" d="M9.4 11.8V7.6L12 5L14.6 7.6V11.8Z" />
    </g>
  </Svg>
);

export const IconQuran: Icon = (props) => (
  <Svg name="quran" {...props}>
    <path className="thin" d="M5.4 21.6L12 16.4L18.6 21.6" />
    <path className="solid" d="M12.4 5.6C10 3.8 6.6 3.1 2.4 3.5V14.6C6.6 14.2 10 14.9 12.4 16.6Z" />
    <path className="thin" d="M12 5.6C14.4 3.9 17.6 3.4 21.4 3.7V14.6C17.6 14.3 14.4 14.9 12 16.4" />
    <path className="thin page" d="M12 5.6C14.4 3.9 17.6 3.4 21.4 3.7V14.6C17.6 14.3 14.4 14.9 12 16.4" />
    <path className="light" d="M16.7 6.6L18.9 8.8L16.7 11L14.5 8.8Z" />
  </Svg>
);

export const IconDonation: Icon = (props) => (
  <Svg name="donation" {...props}>
    <circle className="light coin" cx="12" cy="6.9" r="3.9" />
    <path className="solid" d="M2.2 9.6H21.8V12.6H2.2Z" />
    <path className="solid" fillRule="evenodd" d="M3.8 13.8H20.2V22H3.8ZM10.2 20.2H13.8V17.5L12 15.8L10.2 17.5Z" />
    <path className="light inside" d="M10.2 20.2V17.5L12 15.8L13.8 17.5V20.2Z" />
  </Svg>
);

export const IconCommunity: Icon = (props) => (
  <Svg name="community" {...props}>
    <g className="left">
      <circle className="thin" cx="4.4" cy="9.4" r="2.2" />
      <path className="thin" d="M6.6 20.9H0.9V17.6A3.6 3.6 0 0 1 6.8 14.9" />
    </g>
    <g className="right">
      <circle className="thin" cx="19.6" cy="9.4" r="2.2" />
      <path className="thin" d="M17.4 20.9H23.1V17.6A3.6 3.6 0 0 0 17.2 14.9" />
    </g>
    <path className="solid" d="M7.4 21.5V16.6A4.6 4.6 0 0 1 16.6 16.6V21.5Z" />
    <circle className="light" cx="12" cy="7.4" r="3.1" />
  </Svg>
);

export const IconKey: Icon = (props) => (
  <Svg name="key" {...props}>
    <g className="turn">
      <g className="teeth">
        <path className="solid" d="M11.1 11H12.9V15.6H16.4V17.8H12.9V19.6H15.4V21.8H12.9V23.4H11.1Z" />
      </g>
      <path className="solid" fillRule="evenodd" d="M6.4 12V5.2L12 0.3L17.6 5.2V12ZM8.7 9.8H15.3V6.3L12 3.4L8.7 6.3Z" />
      <path className="light" d="M10.1 8.5V6.9L12 5.2L13.9 6.9V8.5Z" />
    </g>
  </Svg>
);

export const IconStar: Icon = (props) => (
  <Svg name="star" {...props}>
    <path className="thin square" d="M5 5H19V19H5Z" />
    <path className="thin diamond" d="M12 2.1L21.9 12L12 21.9L2.1 12Z" />
    <path className="solid core" d="M12 6.2L17.8 12L12 17.8L6.2 12Z" />
    <circle className="light" cx="12" cy="12" r="2.1" />
  </Svg>
);

export const IconSpeaker: Icon = (props) => (
  <Svg name="speaker" {...props}>
    <g className="horn">
      <path className="thin" d="M6.4 14.6V20.6H9.6V16" />
      <path className="solid" d="M1.6 9H6L14.6 3.6V19.4L6 14H1.6Z" />
    </g>
    <path className="light wave" d="M17 8.6A4 4 0 0 1 17 14.4" />
    <path className="thin wave" d="M19.6 5.6A8.2 8.2 0 0 1 19.6 17.4" />
  </Svg>
);

export const IconPrayerMat: Icon = (props) => (
  <Svg name="mat" {...props}>
    <g className="sheet">
      <path className="thin" d="M5.6 3.4H18.4V20.6H5.6ZM7.4 3.2V1.4M10.5 3.2V1.4M13.5 3.2V1.4M16.6 3.2V1.4M7.4 22.6V20.8M10.5 22.6V20.8M13.5 22.6V20.8M16.6 22.6V20.8" />
      <path className="solid" fillRule="evenodd" d="M8 18.4V9.4L12 5.6L16 9.4V18.4ZM10.6 13L12 11.2L13.4 13L12 14.8Z" />
      <path className="light" d="M10.6 13L12 11.2L13.4 13L12 14.8Z" />
    </g>
  </Svg>
);

export const IconWudu: Icon = (props) => (
  <Svg name="wudu" {...props}>
    <path className="thin" d="M5.4 2.4H12.6M9 2.4V6" />
    <path className="solid" d="M1.8 5.6H12.4C16.2 5.6 18 7.6 18 11.4H13.8C13.8 10.2 13.2 9.6 12 9.6H1.8Z" />
    <path className="light drop" d="M15.9 13.2C17 14.8 17.7 15.8 17.7 16.9A1.8 1.8 0 0 1 14.1 16.9C14.1 15.8 14.8 14.8 15.9 13.2Z" />
    <ellipse className="thin ripple" cx="15.9" cy="21" rx="5" ry="1.6" />
  </Svg>
);

export const IconInstagram: Icon = (props) => (
  <Svg name="instagram" {...props}>
    <rect className="thin" x="3" y="3" width="18" height="18" rx="5.2" />
    <path className="solid lens" fillRule="evenodd" d="M12 6.9A5.1 5.1 0 1 1 12 17.1A5.1 5.1 0 1 1 12 6.9ZM12 9.4A2.6 2.6 0 1 0 12 14.6A2.6 2.6 0 1 0 12 9.4Z" />
    <circle className="light" cx="17.4" cy="6.6" r="1.4" />
  </Svg>
);

export const IconWhatsapp: Icon = (props) => (
  <Svg name="whatsapp" {...props}>
    <path className="thin" d="M21 11.7A8.9 8.9 0 0 1 7.8 19.5L3 21L4.5 16.3A8.9 8.9 0 1 1 21 11.7Z" />
    <path
      className="solid handset"
      d="M8.9 6.9C7.7 7.4 7.1 8.7 7.4 10.2C8.1 13.3 10.6 15.8 13.7 16.5C15.2 16.8 16.5 16.2 17 15L17.2 14.2L14.6 12.7L13.4 13.8C12 13.2 10.7 11.9 10.1 10.5L11.2 9.3L9.7 6.7Z"
    />
  </Svg>
);

export const IconMenu: Icon = (props) => (
  <Svg name="menu" {...props}>
    <path className="thin" d="M3.5 6.6H20.5" />
    <path className="solid" d="M3.5 10.8H20.5V13.2H3.5Z" />
    <path className="thin last" d="M3.5 17.4H13" />
  </Svg>
);

export const IconClose: Icon = (props) => (
  <Svg name="close" {...props}>
    <path className="solid" d="M4.6 6.2L6.2 4.6L19.4 17.8L17.8 19.4Z" />
    <path className="thin" d="M5 19L19 5" />
  </Svg>
);
