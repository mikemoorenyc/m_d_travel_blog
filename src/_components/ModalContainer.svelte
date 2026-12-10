<script lang="ts">
    import {type Snippet } from "svelte";
    type TProps = {
      closeFunction?:()=>void
      closeWithX?:boolean,
      bottomContent?:Snippet,
      title?:string
    }
    let {closeFunction,closeWithX,bottomContent,title} = $props();
</script>

<div class="rounded-2xl border-2 bg-bg">

</div>
