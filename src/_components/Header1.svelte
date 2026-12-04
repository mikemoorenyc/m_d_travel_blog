<script lang="ts">
    import type { Snippet } from "svelte";

    type TProps = {
      children:Snippet,
      extraClass?:string
    }
    let {children,extraClass}:TProps = $props();

</script>

<h1 class={`font-headline font-bold text-4xl leading-10 ${extraClass}`}>
    {@render children()}
</h1>
