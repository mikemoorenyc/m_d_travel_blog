export type TToast = {
  id: string,
  message: string,
  buttonLabel?: string,
  buttonAction?: () => void,
  timestamp: Date,
  caution?:boolean
}

export const toastState = $state<{
  toasts: TToast[]
}>({toasts:[]});

export const addToast = (toast: TToast) => {

  toastState.toasts = [...[toast],...toastState.toasts];
}
export const removeToast = (id: string) => {
  toastState.toasts= toastState.toasts.filter(t => t.id !== id);
}




//export const toasts = toastsInternal.sort((a,b)=>a.timestamp.getTime() - b.timestamp.getTime())
