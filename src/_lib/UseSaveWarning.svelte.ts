export function useSaveWarning(getCurrent: () => string, initValue: string = getCurrent()) {
  const initial = initValue; // captured once, like useRef
  const isEdited = $derived(initial !== getCurrent());

  const beforeunload = (e: BeforeUnloadEvent) => {
    if (!import.meta.env.PROD) {
      e.preventDefault();
    }
  };

  $effect(() => {
    if (!isEdited) return;
    window.addEventListener('beforeunload', beforeunload);
    return () => window.removeEventListener('beforeunload', beforeunload);
  });

  return {
    get isEdited() {
      return isEdited;
    },
    removeSaveWarning: () => window.removeEventListener('beforeunload', beforeunload),
    beforeunload
  };
}
