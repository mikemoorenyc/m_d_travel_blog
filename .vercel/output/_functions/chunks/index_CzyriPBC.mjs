import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate } from "./sequence_BW1_B4ia.mjs";
import { t as createAstro } from "./compiler_zLlqCl9S.mjs";
import { n as createComponent, t as $$BaseLayout } from "./BaseLayout_n0U4kVRH.mjs";
import { B as ensure_array_like, F as attr_class, H as escape_html, V as attr } from "./server_Deji5V8Z.mjs";
import { t as actions } from "./_astro_actions_CMPPZXck.mjs";
// src/pages/admin/settings/_components/SettingsForm.svelte
function SettingsForm($$renderer) {
	$$renderer.push(`<div>asdfasf</div>`);
}
// src/assets/adminSideNav.ts
var adminSideNav_default = [
	{
		url: "/admin/posts",
		title: "Posts",
		pageSlug: "posts",
		icon: "icon-[carbon--document]"
	},
	{
		url: "/admin/trips",
		title: "Trips",
		pageSlug: "trips",
		icon: "icon-[carbon--earth]"
	},
	{
		url: "/admin/tags",
		title: "Tags",
		pageSlug: "tags",
		icon: "icon-[carbon--tag]"
	},
	{
		url: "/admin/settings",
		title: "Main Settings",
		pageSlug: "settings",
		icon: "icon-[carbon--settings]"
	}
];
// src/_components/Header1.svelte
function Header1($$renderer, $$props) {
	let { children } = $$props;
	$$renderer.push(`<h1 class="font-headline font-bold text-4xl leading-10">`);
	children($$renderer);
	$$renderer.push(`<!----></h1>`);
}
// src/_layouts/AdminUI.svelte
function AdminUI($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { settings, pageSlug, children, pageTitle } = $$props;
		$$renderer.push(`<header class="border-b-2 py-1 px-2 flex items-center"><button aria-label="open menu" id="nav-menu-button"><span class="icon icon-[carbon--menu] size-8"></span></button> <div class="font-mono text-sm flex-1 ml-2">${escape_html(settings.siteTitle)} - Admin</div></header> <div><nav${attr_class(`fixed inset-0 bg-bg p-gutter hidden md:flex not-[.closed]:flex closed`)}><div class="flex-1 mr-2"><a class="text-lg block mb-8" href="/admin/settings">${escape_html(`${settings.siteTitle} - Admin`)}</a> <div class="section"><!--[-->`);
		const each_array = ensure_array_like(adminSideNav_default);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let n = each_array[i];
			$$renderer.push(`<div class="mb-2"><a${attr("href", n.url)}${attr_class(`${n.pageSlug == pageSlug ? "underline" : ""} flex items-center `)}><span${attr_class(`icon ${n.icon} mr-2`)}></span> <span class="flex-1">${escape_html(n.title)}</span></a></div>`);
		}
		$$renderer.push(`<!--]--></div> <div class="h-8"></div> <div class="section"><div class="mb-2"><a href="../">Go to site</a></div> <div class="mb-2"><a href="../" id="nav-signout-button">Signout</a></div></div></div> <button aria-label="Close Menu" id="menu-close-button" class="size-10 flex items-center justify-center border rounded-full"><span class="icon icon-[carbon--close] size-6"></span></button></nav> <div class="p-gutter">`);
		Header1($$renderer, {
			children: ($$renderer) => {
				$$renderer.push(`<!---->${escape_html(pageTitle)}`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		children($$renderer);
		$$renderer.push(`<!----></div></div>`);
	});
}
// src/pages/admin/settings/index.astro
var settings_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const { data, error } = await Astro.callAction(actions.settings.getMainSettings, "");
	if (error) {
		console.log(error.message);
		throw error;
	}
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "pageTitle": `Main settings - Admin` }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AdminUI", AdminUI, {
		"client:load": true,
		"settings": data,
		"pageSlug": "settings",
		"pageTitle": "Main settings",
		"client:component-hydration": "load",
		"client:component-path": "@/_layouts/AdminUI.svelte",
		"client:component-export": "default"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SettingsForm", SettingsForm, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/home/admin/web-dev/m_d_travel_blog/src/pages/admin/settings/_components/SettingsForm.svelte",
		"client:component-export": "default"
	})}` })}` })}`;
}, "/home/admin/web-dev/m_d_travel_blog/src/pages/admin/settings/index.astro", void 0);
var $$file = "/home/admin/web-dev/m_d_travel_blog/src/pages/admin/settings/index.astro";
var $$url = "/admin/settings";
// \0virtual:astro:page:src/pages/admin/settings/index@_@astro
var page = () => settings_exports;
export { page };
