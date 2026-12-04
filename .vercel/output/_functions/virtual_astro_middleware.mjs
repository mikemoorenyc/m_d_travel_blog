import { t as auth } from "./chunks/auth_fsRS3n-C.mjs";
import { gt as defineMiddleware, t as sequence } from "./chunks/sequence_BW1_B4ia.mjs";
// src/middleware.ts
var onRequest$1 = defineMiddleware(async (context, next) => {
	if (context.isPrerendered) return next();
	if (!context.url.pathname.toLowerCase().startsWith("/admin")) return next();
	try {
		const isAuthed = await auth.api.getSession({ headers: context.request.headers });
		if (isAuthed) {
			context.locals.user = isAuthed.user;
			context.locals.session = isAuthed.session;
		} else {
			context.locals.user = null;
			context.locals.session = null;
		}
		if (isAuthed) return next();
		else return context.redirect("/auth/sign-in");
	} catch (err) {
		console.log(err);
		return context.redirect("/auth/sign-in");
	}
});
// \0virtual:astro:middleware
var onRequest = sequence(onRequest$1);
export { onRequest };
