import { InviewActive } from "./InviewActive";

export { InviewActive };

// ブラウザでは window.InviewActive としても使えるようにする（SSR や Node では何もしない）
if (typeof window !== "undefined") Object.assign(window, { InviewActive });
