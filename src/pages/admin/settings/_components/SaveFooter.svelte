<script lang="ts">
    import Button from "@/_components/Button.svelte"
    import ModalBackDrop from "@/_components/ModalBackDrop.svelte";
    import ModalContainer from "@/_components/ModalContainer.svelte";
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
    <ModalContainer message="Saving ...">

    </ModalContainer>

{/if}
