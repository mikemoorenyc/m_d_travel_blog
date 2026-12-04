import { Qt as AstroError, bt as ActionCalledFromServerError, ft as fetchStateSymbol } from "./sequence_BW1_B4ia.mjs";
import { C as createActionsProxy, i as getAction, w as createGetActionPath } from "./server_Deji5V8Z.mjs";
createGetActionPath({
	baseUrl: "/",
	shouldAppendTrailingSlash: true
});
var actions = createActionsProxy({ handleAction: async (param, path, context) => {
	const state = context ? Reflect.get(context, fetchStateSymbol) : void 0;
	if (!state) throw new AstroError(ActionCalledFromServerError);
	const action = await getAction(state.manifest, path);
	if (!action) throw new Error(`Action not found: ${path}`);
	return action.bind(context)(param);
} });
export { actions as t };
