<script lang="ts">
    import { type TMainSettings } from "@/schema/settings";
    import {actions} from "astro:actions"
    import FormContainer from "@/_components/admin/FormContainer.svelte"
    import { untrack } from "svelte";
    import TextInput from "@/_components/TextInput.svelte";
    import EmojiSelector from "@/_components/admin/EmojiSelector.svelte";
    import { useSaveWarning } from "@/_lib/UseSaveWarning.svelte";
    import SaveFooter from "./SaveFooter.svelte";
    import ModalBackDrop from "@/_components/ModalBackDrop.svelte";
    import {alert,confirm} from "@/_components/Dialog/dialog-store.svelte"
    type TProps = {
      settings:TMainSettings,

    }


    let {settings,}:TProps = $props();
    let baseValues = untrack(()=>{return {...settings}});
    let formValues = $state(baseValues);
    let formState = $state<"idle"|"saving"|"error"|"success">("idle")
    let error = $state<null|string>(null);
    let success = $state(false);
    const warning = useSaveWarning(()=>JSON.stringify(formValues))


    const save = async () => {
      const payload = $state.snapshot(formValues);
      formState = "saving";
      const update = await actions.settings.updateMainSettings(payload);
      if(update.error) {
        formState = "error"
        console.log(update.error);
        error = update.error.message
        return ;
      }
      formState="idle"
     // formState = "success";
      warning.removeSaveWarning();
      await alert({message:"Settings saved successfully ✅"})
      window.location.href=window.location.href;

    }







</script>

    <form onsubmit={save}>
        {#if error}
            <div class={`${success?"bg-for":"bg-caution"} text-bg py-2 px-4 rounded-sm mb-4`}>
               {#if success}  ✅ Settings updated {/if}
               {#if error} ❌ {error} {/if}
            </div>
        {/if}

        <FormContainer label="Site title" formId="siteTitle">
            <TextInput id="siteTitle" bind:currentValue={formValues.siteTitle}/>
        </FormContainer>
        <FormContainer label="Site tagline" formId="siteTagline">
            <TextInput id="siteTagline" bind:currentValue={formValues.siteTagline}/>
        </FormContainer>
        <FormContainer label="Site description" formId="siteDescription">
            <TextInput type="textarea" id="siteDescription" bind:currentValue={formValues.siteDescription}/>
        </FormContainer>
        <FormContainer label="Site emoji" formId="siteEmoji">
            <EmojiSelector currentEmoji={formValues.siteEmoji} onSelect={(emoji)=> {
              formValues.siteEmoji=emoji
            }} />
            <input type="hidden" bind:value={formValues.siteEmoji} id="siteEmoji" name="siteEmoji" />
        </FormContainer>
        <FormContainer label="" formId="">
            <SaveFooter saving={formState=="saving"} saveText="Save settings" saveAction={save} removeSaveWarning={warning.removeSaveWarning} />
        </FormContainer>

    </form>
    {#if formState == "success"}
        <ModalBackDrop closeFunction={()=>{}}>
            <div class="bg-bg border-2 p-5 text-xl">
			 ✅ Settings updated
		</div>
        </ModalBackDrop>
    {/if}
