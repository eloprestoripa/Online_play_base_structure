// Router por hash (#/mazos) — compatible con GitHub Pages.
// Cada ruta es una función mount(container, params) que devuelve opcionalmente una función unmount().
export class Router {
  constructor(container, routes) { this.container = container; this.routes = routes; this.unmount = null; }
  start() { window.addEventListener("hashchange", () => this.render()); this.render(); }
  render() {
    const [path, qs] = (location.hash.slice(1) || "/").split("?");
    const mount = this.routes[path] || this.routes["/"];
    try { this.unmount?.(); } catch (e) { console.error("unmount falló", e); }
    this.container.innerHTML = "";
    this.unmount = mount(this.container, Object.fromEntries(new URLSearchParams(qs))) || null;
  }
}

