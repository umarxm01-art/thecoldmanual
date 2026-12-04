import React from "react";

/* One small icon set for the portal: 20 x 20, 1.6 stroke, round ends. */
const P = {
  home: '<path d="M3.5 9 10 3.5 16.5 9v7a1 1 0 0 1-1 1h-3.5v-5h-4v5H4.5a1 1 0 0 1-1-1z"/>',
  flag: '<path d="M5 17V3.5M5 4h9l-2 3.5 2 3.5H5"/>',
  book: '<path d="M4 4.5h5a2 2 0 0 1 2 2V16a1.5 1.5 0 0 0-1.5-1.5H4zM16 4.5h-5a2 2 0 0 0-2 2V16a1.5 1.5 0 0 1 1.5-1.5H16z"/>',
  chat: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3H5.5A1.5 1.5 0 0 1 4 11.5z"/>',
  chats: '<path d="M3 5.2A1.2 1.2 0 0 1 4.2 4h7.6A1.2 1.2 0 0 1 13 5.2v4.6A1.2 1.2 0 0 1 11.8 11H7l-3 2.5V11h.2A1.2 1.2 0 0 1 3 9.8z"/><path d="M15 7.5h.8A1.2 1.2 0 0 1 17 8.7v4.6a1.2 1.2 0 0 1-1.2 1.2H16V17l-3-2.5H9.5"/>',
  mic: '<rect x="7.5" y="3" width="5" height="9" rx="2.5"/><path d="M5 10a5 5 0 0 0 10 0M10 15v2.5"/>',
  check: '<path d="M4 10.5l3.5 3.5L16 5.5"/>',
  ask: '<circle cx="10" cy="10" r="6.5"/><path d="M8.2 8a1.9 1.9 0 1 1 2.6 1.8c-.5.2-.8.6-.8 1.1v.6M10 13.8v.2"/>',
  user: '<circle cx="10" cy="7" r="3"/><path d="M4 17c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5"/>',
  mail: '<rect x="3" y="5" width="14" height="10.5" rx="1.5"/><path d="m3.5 6 6.5 5 6.5-5"/>',
  phone: '<path d="M6.5 3.5h-2a1 1 0 0 0-1 1.1c.5 6.3 5.6 11.4 11.9 11.9a1 1 0 0 0 1.1-1v-2a1 1 0 0 0-.8-1l-2.4-.5a1 1 0 0 0-1 .4l-.8 1a8.6 8.6 0 0 1-4-4l1-.8a1 1 0 0 0 .4-1l-.5-2.4a1 1 0 0 0-1-.7z"/>',
  video: '<rect x="3" y="5.5" width="10" height="9" rx="1.5"/><path d="m13 9 4-2.5v7L13 11"/>',
  repeat: '<path d="M14.5 4.5 16.5 6.5 14.5 8.5"/><path d="M4 10V9a2.5 2.5 0 0 1 2.5-2.5h10M5.5 15.5 3.5 13.5 5.5 11.5"/><path d="M16 10v1a2.5 2.5 0 0 1-2.5 2.5h-10"/>',
  calendar: '<rect x="3.5" y="4.5" width="13" height="12" rx="1.5"/><path d="M3.5 8.5h13M7 3v3M13 3v3M7.5 12l1.8 1.8 3.4-3.4"/>',
  tag: '<path d="M3.5 4.5v5l7 7 6-6-7-7h-5a1 1 0 0 0-1 1z"/><circle cx="7" cy="7.5" r="1.2"/>',
  send: '<path d="M16.5 3.5 3.5 9l5 2 2 5z"/><path d="m8.5 11 8-7.5"/>',
  trophy: '<path d="M6.5 3.5h7v4a3.5 3.5 0 0 1-7 0z"/><path d="M6.5 5H4a2.5 2.5 0 0 0 2.6 3M13.5 5H16a2.5 2.5 0 0 1-2.6 3M10 11v3M7 16.5h6M8 14h4"/>',
  tool: '<path d="M12.5 3.8a3.5 3.5 0 0 0-4.3 4.6L3.8 12.8a1.5 1.5 0 1 0 2.1 2.1L10.3 10.5a3.5 3.5 0 0 0 4.6-4.3L13 8 11.5 7.5 11 6z"/>',
  chart: '<path d="M3.5 16.5h13M6 13.5v-3M10 13.5v-7M14 13.5v-5"/>',
  link: '<path d="M8.5 11.5a3 3 0 0 0 4.2 0l2.6-2.6a3 3 0 0 0-4.2-4.2l-1 1M11.5 8.5a3 3 0 0 0-4.2 0l-2.6 2.6a3 3 0 0 0 4.2 4.2l1-1"/>',
  pen: '<path d="M4 16l.8-3.2L13 4.6a1.4 1.4 0 0 1 2 0l.4.4a1.4 1.4 0 0 1 0 2L7.2 15.2z"/><path d="M11.8 5.8l2.4 2.4"/>',
  lock: '<rect x="4.5" y="9" width="11" height="8" rx="1.5"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/>',
  spark: '<path d="M10 3v3M10 14v3M3 10h3M14 10h3M5.2 5.2l2 2M12.8 12.8l2 2M5.2 14.8l2-2M12.8 7.2l2-2"/>',
  target: '<circle cx="10" cy="10" r="6.5"/><circle cx="10" cy="10" r="3.5"/><circle cx="10" cy="10" r=".8"/>'
};
export function Icon({ k, className }) {
  return <svg className={"ico" + (className ? " " + className : "")} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: P[k] || P.spark }} />;
}
/* the icon for each kind of job in the plan */
export const JOB_ICON = { l: "book", t: "tool", d: "mic", r: "chat", s: "chart", p: "link" };
/* the icon for each of the five goals, in order */
export const GOAL_ICON = ["tag", "send", "chats", "calendar", "trophy"];
export const CHANNEL_ICON = { emails: "mail", dms: "chat", dials: "phone", looms: "video", fu: "repeat", convos: "chats", booked: "calendar" };
