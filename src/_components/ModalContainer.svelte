<script lang="ts">
    import {type Snippet } from "svelte";
    import ModalBackDrop from "@/_components/ModalBackDrop.svelte"
    type TProps = {
      closeFunction?:()=>void
      closeWithX?:boolean,
      bottomContent?:Snippet,
      title?:string,
      message:string,

    }
    let {closeFunction,closeWithX,bottomContent,title,message}:TProps = $props();
</script>

<ModalBackDrop closeFunction={closeFunction}>
  <div class="relative bg-bg border-2 rounded-2xl mx-gutter max-w-2xl">
      <div class="px-6 py-5">
          <h2 class="text-xl leading-7">{title||message}</h2>
          {#if title}<p>{message}</p>{/if}
      </div>
      {#if bottomContent}
          <div class=" px-5 py-4 border-t">
             {@render bottomContent()}
          </div>
      {/if}


  </div>
</ModalBackDrop>
