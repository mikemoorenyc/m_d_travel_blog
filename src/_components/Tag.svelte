<script lang="ts">
    import type { Snippet } from "svelte";

    type TProps = {
      label:string,
      icon?:Snippet,
      clickAction?:()=>void,
      dismissAction?:()=>void,
    }
    let {label,icon,clickAction,dismissAction}:TProps=$props();
</script>


<svelte:element type={clickAction?"button":undefined} this={clickAction?"button":"div"} class="border inline-flex h-6 rounded-3xl items-center overflow-hidden mr-1 mb-1 max-w-full">
    <div class={`flex-1 max-w-40 truncate text-xs font-mono px-2 ${(dismissAction?"pr-0.5":"")}`}>{label}</div>
    {#if dismissAction&&!clickAction}
        <button class="flex items-center justify-center size-6 hover:bg-for hover:text-bg rounded-3xl" aria-label="dismiss" type="button" onclick={(e)=>{e.preventDefault(); dismissAction()}}>
            <span class="icon-[carbon--close] size-4"></span>
        </button>
    {/if}
</svelte:element>
