<!-- DialogHost.svelte -->
<script lang="ts">
  import Button, { type ButtonModifiers } from "../Button.svelte";
import ModalBackDrop from "../ModalBackDrop.svelte";
import ModalContainer from "@/_components/ModalContainer.svelte"
  import { dialogState, respond } from "./dialog-store.svelte";

</script>
{#snippet bottomContent()}
    <div class="flex justify-end ">
        {#if dialogState.type === "confirm"}
            <Button modifiers={["sm","secondary"]} label="Cancel" onclick={() => respond(false)}></Button>
            <div class="w-2"></div>
        {/if}
        <Button label="OK" onclick={() => respond(true)} modifiers={dialogState.caution?["sm","caution"]:["sm"]}></Button>

    </div>
{/snippet}
{#if dialogState.open}
    <ModalContainer {bottomContent} title={dialogState.title} message={dialogState.message}>

    </ModalContainer>

{/if}
