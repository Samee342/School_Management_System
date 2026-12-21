import React from 'react'

const shapes = {
  home: <><path d="m3 10 9-7 9 7M5 9v11h5v-6h4v6h5V9" /></>,
  school: <><path d="M2 9h20L12 3zM3 21h18M6 10v10m4-10v10m4-10v10m4-10v10" /></>,
  onboard: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M12 8v8m-4-4h8" /></>,
  layers: <path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5" />,
  tag: <><path d="M3 13 13 3h7a1 1 0 0 1 1 1v7L11 21z" /><circle cx="17" cy="7" r=".7" /></>,
  invoice: <><path d="M14 21H5V3h14v10m-11-5h8m-8 4h8m-8 4h4m4 3h6m-3-3v6" /></>,
  chart: <><path d="M4 21v-6m5 6V11m5 10V7m5 14V3" /></>,
  palette: <><path d="M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 1-3.7c-.7-.5-.4-2.3.7-2.3H18a3 3 0 0 0 3-3 9 9 0 0 0-9-9Z" /><path d="M7.3 11h.1m2.2-3.4h.1m4.3-.8h.1m3.3 3.2h.1" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18m-9-9a13 13 0 0 1 0 18 13 13 0 0 1 0-18Z" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-15a3 3 0 0 1 0 6m2 3a4 4 0 0 1 3 4v2" /></>,
  support: <><path d="M3 14v-2a9 9 0 0 1 18 0v6a3 3 0 0 1-3 3h-3" /><rect x="3" y="12" width="4" height="6" rx="1" /><rect x="17" y="12" width="4" height="6" rx="1" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M9 3h6l.6 2.4 2 .9 2.3-.7 2.1 3.8-1.7 1.7v2l1.7 1.7-2.1 3.8-2.3-.7-2 .9L15 21H9l-.6-2.2-2-.9-2.3.7L2 14.8l1.7-1.7v-2L2 9.4l2.1-3.8 2.3.7 2-.9z" /></>,
  laptop: <><path d="M4 4h16v13H4zm0 13-2 3h20l-2-3" /></>,
  coins: <><ellipse cx="8" cy="10" rx="5" ry="2.5" /><path d="M3 10v8c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-8m-10 4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5" /><ellipse cx="16" cy="5.5" rx="5" ry="2.5" /><path d="M21 5.5v8c0 1.4-2.2 2.5-5 2.5h-3m8-6.5c0 1.4-2.2 2.5-5 2.5h-3" /></>,
  bell: <path d="M18 8a6 6 0 0 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8m-8 11a2 2 0 0 0 4 0" />,
  chevron: <path d="m7 10 5 5 5-5" />,
  plus: <path d="M12 5v14m-7-7h14" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  'sidebar-close': <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16m7-12-3 4 3 4" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
  graduation: <path d="m2 9 10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5m4-2v6" />,
  award: <><path d="m12 2 2.4 1.1 2.6.2 1.2 2.3 1.9 1.7-.5 2.5.5 2.6-1.9 1.7-1.2 2.3-2.6.2-2.4 1.1-2.4-1.1-2.6-.2-1.2-2.3-1.9-1.7.5-2.6-.5-2.5 1.9-1.7 1.2-2.3 2.6-.2z" /><path d="m8 16-2 6 4-2 2 2 1.2-4.5m2.8-1.5 2 6-4-2" /></>,
  check: <path d="m4 12 5 5L20 6" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18" /></>,
  pause: <><circle cx="12" cy="12" r="9" /><path d="M10 8v8m4-8v8" /></>,
  play: <><circle cx="12" cy="12" r="9" /><path d="m10 8 6 4-6 4z" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.3" /><path d="m15 15 5 5" /></>,
  reset: <path d="M20 4v6h-6m6 0a8 8 0 1 0 0 4" />,
  more: <><circle cx="12" cy="5" r=".9" /><circle cx="12" cy="12" r=".9" /><circle cx="12" cy="19" r=".9" /></>,
  left: <path d="m15 6-6 6 6 6" />,
  right: <path d="m9 6 6 6-6 6" />,
  download: <path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4" />,
  verified: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
}

export function Icon({ name, size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>
}
