<script lang="ts">
    import Portal from "svelte-portal"
    type TProps = {
      container:HTMLElement,
      text:string
    }
    let toolTipOpen = $state(false);
    let {container,text}:TProps = $props();
    $effect(()=> {
      if(!container) return ;
      let check :ReturnType<typeof setTimeout> | undefined;
      const mouseEnter = ()=> {
        check = setTimeout(()=> {
          toolTipOpen=true
        },1000)
      }
      const mouseLeave = () => {
        toolTipOpen=false;
        clearTimeout(check)
      }
      container.addEventListener("mouseenter",mouseEnter)
      container.addEventListener("mouseleave",mouseLeave)
      window.addEventListener("scroll",mouseLeave);
      window.addEventListener("resize",mouseLeave)
      return () => {
        clearTimeout(check);
        container.removeEventListener("mouseenter",mouseEnter);
        container.removeEventListener("mouseleave",mouseLeave);
        window.removeEventListener("scroll",mouseLeave);
        window.removeEventListener("resize",mouseLeave)
      }
    })
</script>

{#if toolTipOpen}
	<Portal target="#tooltip-container">
	    <div class="bg-bg fixed left-75 top-75">
			{text}
		</div>
	</Portal>
{/if}
