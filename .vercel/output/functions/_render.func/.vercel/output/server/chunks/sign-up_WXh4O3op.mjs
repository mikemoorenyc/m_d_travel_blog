import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate } from "./sequence_BW1_B4ia.mjs";
import "./compiler_zLlqCl9S.mjs";
import { n as createComponent, t as $$BaseLayout } from "./BaseLayout_n0U4kVRH.mjs";
import "./server_Deji5V8Z.mjs";
import { i as TextInput, n as Button, r as Label, t as $$SignInContainer } from "./SignInContainer_BNeW9jEo.mjs";
// src/pages/auth/_component/SignUpForm.svelte
function SignUpForm($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let email = "";
		let password = "";
		let passwordConfirm = "";
		let name = "";
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<form>`);
			Label($$renderer, {
				id: "name",
				label: "Full name"
			});
			$$renderer.push(`<!----> `);
			TextInput($$renderer, {
				id: "name",
				placeholder: "Your first & last name",
				get currentValue() {
					return name;
				},
				set currentValue($$value) {
					name = $$value;
					$$settled = false;
				}
			});
			$$renderer.push(`<!----> <div class="h-4"></div> `);
			Label($$renderer, {
				id: "email",
				label: "Email address"
			});
			$$renderer.push(`<!----> `);
			TextInput($$renderer, {
				id: "email",
				type: "email",
				placeholder: "aa@aa.aa",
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
				type: "password",
				placeholder: "must be 12 characters long",
				get currentValue() {
					return password;
				},
				set currentValue($$value) {
					password = $$value;
					$$settled = false;
				}
			});
			$$renderer.push(`<!----> <div class="h-4"></div> `);
			Label($$renderer, {
				id: "passwordConfirm",
				label: "Confirm password"
			});
			$$renderer.push(`<!----> `);
			TextInput($$renderer, {
				id: "passwordConfirm",
				type: "password",
				placeholder: "must match password",
				get currentValue() {
					return passwordConfirm;
				},
				set currentValue($$value) {
					passwordConfirm = $$value;
					$$settled = false;
				}
			});
			$$renderer.push(`<!----> <div class="h-4"></div> `);
			Button($$renderer, { label: "Sign up" });
			$$renderer.push(`<!----></form>`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
// src/pages/auth/sign-up.astro
var sign_up_exports = /* @__PURE__ */ __exportAll({
	default: () => $$SignUp,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
var $$SignUp = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SignInContainer", $$SignInContainer, { "title": "Sign up" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SignupForm", SignUpForm, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/home/admin/web-dev/m_d_travel_blog/src/pages/auth/_component/SignUpForm.svelte",
		"client:component-export": "default"
	})}` })}` })}`;
}, "/home/admin/web-dev/m_d_travel_blog/src/pages/auth/sign-up.astro", void 0);
var $$file = "/home/admin/web-dev/m_d_travel_blog/src/pages/auth/sign-up.astro";
var $$url = "/auth/sign-up";
// \0virtual:astro:page:src/pages/auth/sign-up@_@astro
var page = () => sign_up_exports;
export { page };
