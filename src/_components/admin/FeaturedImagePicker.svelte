<script lang="ts">
    import Button from "../Button.svelte";
    import Label from "../Label.svelte";
    import {alert,confirm} from "@/_components/Dialog/dialog-store.svelte"
    import { uploadImage } from "@/_lib/uploadImage.svelte";
    type TProps = {
      featured_image_url?:string,

      imageUploaded:(f:File)=>void
      removeImage:()=>void
    }
    let {featured_image_url,imageUploaded,removeImage}:TProps = $props();
    let localUrl= $state("")
    let fileInput:HTMLInputElement;
    let imgURL = $derived(featured_image_url||localUrl)
    const newImage = async(e:HTMLInputElement) => {
      const {data,error} = await uploadImage(e);
      if(error) {
        await alert({message:error.message})
        return ;
      }
      localUrl = data?.localUrl
      imageUploaded(data.file)
      fileInput.files=null;
      fileInput.value=""
    }
</script>

<div class="mb-2 mt-4">
    <Label id="featured_image_id" label={"Featured image"}></Label>
</div>

	<div class={`aspect-video border ${!imgURL?"border-dotted":""} flex items-center justify-center rounded-lg relative overflow-hidden group`}>
	{#if !imgURL}
	    <div class="text-center">
			<div class="icon-[carbon--image] size-12"></div><br/>
			<Button label={"Upload image"} modifiers={["sm"]} onclick={()=> {
			fileInput.click();
			}}></Button>
		</div>
		{:else}
		    <img src={imgURL} alt={'A depitiction of this trip'} class="w-full h-full block object-cover object-center absolute" />
			<div class="relative hidden group-hover:block">
			<Button style={"position:relative"} label={"Change image"} modifiers={["sm"]} onclick={()=> {
			fileInput.click();
			}}></Button>
			</div>


		{/if}

	</div>
	{#if imgURL}
	    <button onclick={(e)=>{e.preventDefault();removeImage()}} class="text-caution underline font-mono text-sm ">Remove image</button>
	{/if}

<input type="file" class="hidden" bind:this={fileInput} accept="image/*" onchange={(e)=>{newImage(e.currentTarget)}}/>
