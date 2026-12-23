const shapes = {
  folder: <path d="M1 4h8v2h13v13h-2v2H3v-2H1zm2 2v3h17V8H8V6zm0 5v8h17v-8z" fillRule="evenodd"/>,
  github: <path d="M12 .6C5.6.6.4 5.8.4 12.2c0 5.1 3.3 9.5 7.9 11 .58.11.8-.25.8-.56v-2.17c-3.23.7-3.92-1.37-3.92-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.78 2.72 1.27 3.38.98.1-.75.4-1.27.74-1.56-2.58-.29-5.29-1.28-5.29-5.73 0-1.27.46-2.3 1.2-3.11-.12-.3-.52-1.48.11-3.08 0 0 .98-.31 3.2 1.2a11 11 0 0 1 5.81 0c2.22-1.51 3.19-1.2 3.19-1.2.64 1.6.24 2.78.12 3.08.74.81 1.2 1.84 1.2 3.11 0 4.46-2.73 5.43-5.32 5.72.42.36.79 1.07.79 2.15v3.18c0 .31.21.67.8.55 4.6-1.53 7.9-5.87 7.9-11C23.6 5.8 18.4.6 12 .6Z"/>,
  pin: <path fillRule="evenodd" d="M8 1h8v2h3v3h2v8h-2v3h-3v3h-2v2h-4v-2H8v-3H5v-3H3V6h2V3h3zm0 2v2H7v2H5v6h2v3h3v3h4v-3h3v-3h2V7h-2V5h-1V3zM10 8h4v4h-4z"/>,
  mouse: <path fillRule="evenodd" d="M8 0h8v2h3v3h2v14h-2v3h-3v2H8v-2H5v-3H3V5h2V2h3zm0 2v2H6v2H5v12h2v2h1v2h8v-2h2v-2h1V6h-1V4h-2V2zM11 5h2v5h-2z"/>,
  mail: <path fillRule="evenodd" d="M1 4h22v16H1zm2 2v1h2v2h3v2h3v2h2v-2h3V9h3V7h2V6zm0 3v9h18V9h-2v2h-3v2h-2v2h-4v-2H8v-2H5V9z"/>,
  copy: <path fillRule="evenodd" d="M2 2h14v4H4v10H2zm5 5h15v15H7zm2 2v11h11V9z"/>,
  check: <path d="M2 11h3v3h3v3h2v-3h3v-3h3V8h3V5h3v5h-3v3h-3v3h-3v3h-3v2H7v-3H4v-3H2z"/>,
  book: <path fillRule="evenodd" d="M4 2h16v20H4v-2H2V4h2zm2 2v11h12V4zM4 17v2h2v1h12v-3zM8 7h8v2H8z"/>,
  globe: <g fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></g>,
  medium: <><ellipse cx="6.5" cy="12" rx="6.2" ry="6.4"/><ellipse cx="17" cy="12" rx="3.1" ry="6"/><ellipse cx="22.5" cy="12" rx="1.1" ry="5.4"/></>,
};

export function Icon({name, size = 20}: {name: keyof typeof shapes, size?: number}) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">{shapes[name]}</svg>;
}
