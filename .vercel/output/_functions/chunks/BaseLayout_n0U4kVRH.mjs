import { A as renderHead, N as addAttribute, O as renderTemplate, Qt as AstroError, T as renderSlot, jt as InvalidComponentArgs } from "./sequence_BW1_B4ia.mjs";
import { t as createAstro } from "./compiler_zLlqCl9S.mjs";
import { t as actions } from "./_astro_actions_CMPPZXck.mjs";
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function validateArgs(args) {
	if (args.length !== 3) return false;
	if (!args[0] || typeof args[0] !== "object") return false;
	return true;
}
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = (...args) => {
		if (!validateArgs(args)) throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(...args);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// src/_layouts/BaseLayout.astro
createAstro("https://astro.build");
var $$BaseLayout = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseLayout;
	const { pageTitle, meta } = Astro.props;
	const { data, error } = await Astro.callAction(actions.settings.getMainSettings, "");
	if (error) throw new Error(`${error.code}: ${error.message}`);
	const descriptionText = meta || data.siteDescription;
	return renderTemplate`<html lang="en" class="bg-bg text-for"><head><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Sofia+Sans:ital,wght@0,1..1000;1,1..1000&family=Source+Code+Pro:ital,wght@0,200..900;1,200..900&display=swap" rel="stylesheet"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">${descriptionText && renderTemplate`<meta name="description"${addAttribute(descriptionText, "content")} itemprop="description">`}<link rel="icon"${addAttribute("/api/logo.svg", "href")} type="image/svg+xml"><meta name="generator"${addAttribute(Astro.generator, "content")}><title>
            ${`${pageTitle ? `${pageTitle} - ` : ""}${data.siteTitle}${data.siteTagline ? ` - ${data.siteTagline}` : ""}`}
        </title>${renderHead($$result)}</head><body class="">${renderSlot($$result, $$slots["default"])}<div id="modal-container"></div></body></html>`;
}, "/home/admin/web-dev/m_d_travel_blog/src/_layouts/BaseLayout.astro", void 0);
export { createComponent as n, $$BaseLayout as t };
