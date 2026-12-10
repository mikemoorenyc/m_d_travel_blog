<script lang="ts">
    import type { Snippet } from "svelte";

    type TProps = {
      items: {
        title:string,
        url:string,
        status:string,
        extraData?:Snippet[]
        }[],
      colHeads?:string[]
    }
    let {items,colHeads}:TProps = $props();
</script>

<ul class="max-w-5xl border-t border-dashed">
    {#each items as i }
	<li class="py-1 border-b border-dashed flex">
	    <div class="flex-1">
			<a class="font-bold block hover:underline text-lg" href={i.url}>{i.title}</a>
			<div>
			    {i.status}
			</div>
		</div>
	</li>
    {/each}
</ul>
