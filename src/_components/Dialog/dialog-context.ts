import { createContext } from 'svelte';
export type TDialogRequestParams = {
  message: string, title?: string,caution?:boolean
}
export type TDialogApi = {
  alert: (request:TDialogRequestParams) => Promise<boolean>,
  confirm: (request:TDialogRequestParams)=>Promise<boolean>
}

export const [getDialogContext, setDialogContext] = createContext<TDialogApi>();

export function useDialog() {
  const context = getDialogContext();
  if (!context) {
    throw new Error("useDialog must be used inside DialogProvider");
  }
  const { confirm, alert } = context;
  return {confirm,alert}
}
