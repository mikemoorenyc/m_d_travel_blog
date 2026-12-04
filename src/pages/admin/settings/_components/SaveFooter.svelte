<script lang="ts">
    import Button from "@/_components/Button.svelte"
    import ModalBackDrop from "@/_components/ModalBackDrop.svelte";
    type TProps = {
      removeSaveWarning:()=>void,
      saveText:string,
      saveAction:()=>void,
      saving:boolean
    }
    let{removeSaveWarning,saveText,saveAction,saving} = $props();
</script>

<div class="flex mt-5">
    <Button  label={saveText} modifiers={["big"]} disabled={saving} onclick={saveAction}></Button>
    <div class="w-2"></div>
    <Button onclick={()=> {
      removeSaveWarning();
      window.location.href = window.location.href;
    }} label="Cancel" modifiers={["big","secondary"]}></Button>
</div>

{#if saving}
	<ModalBackDrop closeFunction={()=>{}}>
	    <div class="bg-bg border-2 p-5 text-xl">
			Saving ...
		</div>
	</ModalBackDrop>
{/if}
