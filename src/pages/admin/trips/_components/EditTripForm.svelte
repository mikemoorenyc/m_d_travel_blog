<script lang="ts">
    import { actions } from "astro:actions";

    import Button from "@/_components/Button.svelte";

    import EmojiSelector from "@/_components/admin/EmojiSelector.svelte";
    import { useSaveWarning } from "@/_lib/UseSaveWarning.svelte";
    import FormContainer from "@/_components/admin/FormContainer.svelte";
    import TextInput from "@/_components/TextInput.svelte";
    import type { TTrip } from "@/schema/trips";
    import { untrack } from "svelte";
    import generateSlug from "@/_lib/generateSlug"
    type TProps = {
      trip:TTrip,
      isNew: boolean,
      slugs:{id:string,slug:string}[],
      url:string
    }
    let {trip,isNew,slugs,url}:TProps = $props();
    let formData = $state(untrack(()=>{
      let fd = {...trip};
      fd.tagline = fd.tagline??"";
      return fd;

    }))
    const sluggers = $derived.by(()=> {
      if(isNew) return slugs.map(s=>s.slug);
      return  slugs.filter(s => s.slug!==trip.slug).map(s=>s.slug)
    })
    $effect(()=> {
      formData.slug = generateSlug(formData.title,sluggers);
    })
    const warning = useSaveWarning(()=>JSON.stringify({...formData,...{slug:""}}))
    let formState = $state<"idle"|"saving"|"success">("idle")
    const sendData = async () => {
      formState = "saving"
      let formValues = untrack(()=>$state.snapshot(formData));
      console.log(formValues);
      if(isNew) {
        const newItem = await actions.trips.createTrip(formValues);
        if(newItem.error) {
          alert(String(newItem.error))
          return
        }
        warning.removeSaveWarning();
        window.location.href=`${url}/admin/trips/${newItem.data.id}`
      } else {

      }
    }

</script>

<div class="md:flex">

    <div class="flex-1">
        <FormContainer label="Trip title" formId="title">
            <TextInput errored={formData.title.length<1} required={true} id="title" type="text" bind:currentValue={formData.title}></TextInput>
            <div class="mt-1 text-sm leading-4.5 tracking-wide">{`${url}/trips/${formData.slug}`}</div>
        </FormContainer>
        <FormContainer label="Tagline" formId="tagline">
            <TextInput required={false} id="tagline" type="text" bind:currentValue={formData.tagline}></TextInput>
        </FormContainer>
        <FormContainer label="Emoji" formId="emoji">
            <EmojiSelector currentEmoji={formData.emoji} onSelect={(e:string)=>{formData.emoji=e}} />
        </FormContainer>
        <FormContainer label="Color" formId="color">
            <TextInput required={true} id="color" type="color" bind:currentValue={formData.color}></TextInput>
        </FormContainer>
    </div>
    <div class="md:w-60 md:ml-gutter">
        <Button label="Save draft" modifiers={["full-w"]} onclick={sendData} disabled={formState!=="idle"}></Button>
    </div>
</div>
