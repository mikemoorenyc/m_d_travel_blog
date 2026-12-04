<script lang="ts">
    import type { Snippet } from "svelte";
    import Label from "@/_components/Label.svelte"
    type TProps = {
      children:Snippet,
      label:string,
      formId:string,
      helperText?:string
    }
    let {children,label,formId,helperText}:TProps = $props();
</script>

<div class="mb-8 md:flex">
    <Label extraClass="md:mt-2 md:w-50 text-sm uppercase mb-1 block " label={label} id={formId}/>

    <div class=" col-span-4 flex-1">
      {@render children()}
      {#if helperText}
           <div class="mt-1 text-xs uppercase">{helperText}</div>
      {/if}
    </div>

</div>
