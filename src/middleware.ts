import { auth } from "@/utils/auth";
import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  //STatic page
  if (context.isPrerendered) {
      return next()
  }
  //Not an admin page
  if (!context.url.pathname.toLowerCase().startsWith("/admin")) {
    return next();
  }
  try {

    const isAuthed = await auth.api
          .getSession({
              headers: context.request.headers,
          })
    if (isAuthed) {
            context.locals.user = isAuthed.user;
            context.locals.session = isAuthed.session;
    } else {
            context.locals.user = null;
            context.locals.session = null;
        }
    if (isAuthed) {
      return next()
    } else {
      return context.redirect('/auth/sign-in');
    }



  } catch (err) {
    console.log(err);
    return context.redirect('/auth/sign-in');
  }


});
