import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { t as auth } from "./auth_fsRS3n-C.mjs";
// src/pages/api/auth/[...all].ts
var ____all__exports = /* @__PURE__ */ __exportAll({
	ALL: () => ALL,
	prerender: () => false
});
var ALL = async (ctx) => {
	return auth.handler(ctx.request);
};
// \0virtual:astro:page:src/pages/api/auth/[...all]@_@ts
var page = () => ____all__exports;
export { page };
