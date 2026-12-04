import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate } from "./sequence_BW1_B4ia.mjs";
import "./compiler_zLlqCl9S.mjs";
import { n as createComponent, t as $$BaseLayout } from "./BaseLayout_n0U4kVRH.mjs";
import "./server_Deji5V8Z.mjs";
import { i as TextInput, n as Button, r as Label, t as $$SignInContainer } from "./SignInContainer_BNeW9jEo.mjs";
// src/pages/auth/_component/SignInForm.svelte
function SignInForm($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let email = "";
		let password = "";
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<form>`);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div class="h-4"></div> `);
			Label($$renderer, {
				id: "email",
				label: "Email address"
			});
			$$renderer.push(`<!----> `);
			TextInput($$renderer, {
				id: "email",
				required: true,
				type: "email",
				placeholder: "",
				get currentValue() {
					return email;
				},
				set currentValue($$value) {
					email = $$value;
					$$settled = false;
				}
			});
			$$renderer.push(`<!----> <div class="h-4"></div> `);
			Label($$renderer, {
				id: "password",
				label: "Password"
			});
			$$renderer.push(`<!----> `);
			TextInput($$renderer, {
				id: "password",
				required: true,
				type: "password",
				placeholder: "",
				get currentValue() {
					return password;
				},
				set currentValue($$value) {
					password = $$value;
					$$settled = false;
				}
			});
			$$renderer.push(`<!----> <div class="h-4"></div> `);
			Button($$renderer, {
				label: "Sign in",
				disabled: false
			});
			$$renderer.push(`<!----></form> <br/> <button>Sign out</button>`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
// src/pages/auth/sign-in.astro
var sign_in_exports = /* @__PURE__ */ __exportAll({
	default: () => $$SignIn,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
var $$SignIn = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SignInContainer", $$SignInContainer, { "title": "Sign in" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SignInForm", SignInForm, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/home/admin/web-dev/m_d_travel_blog/src/pages/auth/_component/SignInForm.svelte",
		"client:component-export": "default"
	})}` })}` })}`;
}, "/home/admin/web-dev/m_d_travel_blog/src/pages/auth/sign-in.astro", void 0);
var $$file = "/home/admin/web-dev/m_d_travel_blog/src/pages/auth/sign-in.astro";
var $$url = "/auth/sign-in";
// \0virtual:astro:page:src/pages/auth/sign-in@_@astro
var page = () => sign_in_exports;
export { page };
