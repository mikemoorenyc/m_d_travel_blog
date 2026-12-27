<script lang="ts">
    import { onMount, untrack } from "svelte";
    import { type TToast,removeToast } from "./toast-store.svelte";

    const {toast}:{toast:TToast} = $props();
    const buttonAction = $derived(toast.buttonAction);

    onMount(()=> {
      let killer = setTimeout(<Function>()=> {

        removeToast(toast.id);
      },5000)
      return () => {
        clearTimeout(killer);
      }
    })

</script>


    <div class={`inline-flex items-start ${toast.caution?'bg-caution':'bg-for'} text-bg  text-sm  rounded-md mt-2 mr-gutter`}>
        <div class="flex-1 p-3 pr-0">{toast.message}</div>
        {#if buttonAction!==undefined}
            <div class="p-3 pr-0">
                <button class="cursor-pointer underline font-semibold font-sm" onclick={buttonAction?(e)=>{e.preventDefault();buttonAction()}:undefined}>{toast.buttonLabel||"Ok"}</button>
            </div>
        {/if}
        <button aria-label="Close" onclick={(e)=>{e.preventDefault(); removeToast(toast.id)}} class="size-12 flex items-center justify-center">
            <span class="icon-[carbon--close] size-4"></span>
        </button>
    </div>
    <br/>
