export const $ = (id) => document.getElementById(id);

export function setMsg(text, type = "") {
  const el = $("msg");
  el.textContent = text || "";
  el.className = "msg " + (type || "");
}
