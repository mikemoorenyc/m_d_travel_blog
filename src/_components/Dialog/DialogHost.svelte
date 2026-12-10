<!-- DialogHost.svelte -->
<script lang="ts">
  import Button, { type ButtonModifiers } from "../Button.svelte";
import ModalBackDrop from "../ModalBackDrop.svelte";
  import { dialogState, respond } from "./dialog-store.svelte";

</script>

{#if dialogState.open}
  <ModalBackDrop>
    <div class="relative bg-bg border-2 rounded-2xl mx-gutter max-w-2xl">
        <div class="px-6 py-5">
            <h2 class="text-xl leading-7">{dialogState.title||dialogState.message}</h2>
            {#if dialogState.title}<p>{dialogState.message}</p>{/if}
        </div>
        <div class="flex justify-end px-5 py-4 border-t">
            {#if dialogState.type === "confirm"}
                <Button modifiers={["sm","secondary"]} label="Cancel" onclick={() => respond(false)}></Button>
                <div class="w-2"></div>
            {/if}
            <Button label="OK" onclick={() => respond(true)} modifiers={dialogState.caution?["sm","caution"]:["sm"]}></Button>

        </div>

    </div>
  </ModalBackDrop>
{/if}
