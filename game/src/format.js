// format.js — numbers the ledger shows, formatted the same everywhere.
export function credits(n) { return Math.round(n).toLocaleString('en-US') + ' cr'; }
export function plainNumber(n) { return Math.round(n).toLocaleString('en-US'); }
export function starCount(earned, total) { return '★ ' + earned + ' / ' + total; }
export function percent(n) { return Math.round(n) + '%'; }
export function daysLeft(n) { return n === 1 ? '1 day left' : n + ' days left'; }
export function signed(n) { return (n >= 0 ? '+' : '−') + Math.abs(Math.round(n)); }
export function fuelUnits(n) { return Math.round(n) + ' fuel'; }
export function hullPoints(n) { return Math.round(n) + ' hull'; }
