import type { TDialogRequestParams } from "./dialog-context";

export const dialogState = $state({
  open: false,
  type: "confirm" as "alert" | "confirm",
  title: "",
  message: "",
  caution: false,
});

let resolver: ((v: boolean) => void) | null = null;

function request(type: "alert" | "confirm", p: TDialogRequestParams) {
  resolver?.(false); // settle any dialog that's already open
  return new Promise<boolean>((resolve) => {
    resolver = resolve;
    Object.assign(dialogState, {
      open: true, type,
      title: p.title ?? "",
      message: p.message,
      caution: p.caution ?? false,
    });
  });
}

export function respond(result: boolean) {

  dialogState.open = false;
  resolver?.(result);
  resolver = null;
}

export const confirm = (p: TDialogRequestParams) => request("confirm", p);
export const alert = (p: TDialogRequestParams) => request("alert", p)
