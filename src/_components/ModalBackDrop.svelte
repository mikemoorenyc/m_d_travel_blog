<script lang="ts">
    import { onMount } from "svelte";
    import type { Snippet } from "svelte";
    import Portal from "svelte-portal"
    type TProps = {
      children:Snippet;
      closeFunction?:()=>void;
    }
    let{children,closeFunction}:TProps = $props();
    onMount(()=> {
      const escPush = (e:KeyboardEvent) => {
        console.log("ddsd")
        if(e.code == "Escape"&&closeFunction) {
          closeFunction();
        }
      }
      document.querySelector("html")?.classList.add("modal-open")
      window.addEventListener("keydown",escPush);
      return () => {
        document.querySelector("html")?.classList.remove("modal-open")
        window.removeEventListener("keydown",escPush);
      }
    })

</script>

<Portal target="#modal-container">
    <div class={` fixed inset-0 z-10 bg-[rgb(from_var(--bg)_r_g_b/75%)] flex items-center justify-center`} >
        <button aria-label="Close" onclick={closeFunction?(e)=>{e.preventDefault(); closeFunction()}:undefined} class={"absolute inset-0"}></button>
        {@render children()}
    </div>
</Portal>

<style>
    :global(html.modal-open) {
        overflow:hidden;
    }
</style>
