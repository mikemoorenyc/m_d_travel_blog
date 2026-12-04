<script lang="ts">
    import EmojiElement from '../EmojiElement.svelte';

    import ModalBackDrop from '../ModalBackDrop.svelte';

    import Button from '../Button.svelte';
    import Portal from "svelte-portal"

    let emojiContainer:HTMLDivElement;
    type TProps = {
      currentEmoji?:string,
      onSelect:(emoji:string)=>void
    }
    let {currentEmoji,onSelect}:TProps = $props();
    let modalOpen = $state(false);

    const openPicker = () => {
      modalOpen = true
    }
</script>

<div class="flex h-10">
    <button type="button" onclick={(e)=>{e.preventDefault();openPicker()}} aria-label="Change emoji" class="size-10 inline-flex items-center justify-center mr-2 cursor-pointer">
        {#if currentEmoji}
            <span class="text-4xl leading-10">{currentEmoji}</span>
        {:else}
            <span class="size-10 icon-[carbon--face-satisfied]"></span>
        {/if}
    </button>
    <Button label="Change Emoji" onclick={()=>{openPicker()}} modifiers={['secondary']} type="button" />
</div>

{#if modalOpen}
	<ModalBackDrop closeFunction={()=>{modalOpen=false}}>
	    <EmojiElement emojiSelect={(e)=> {
					if(e) {
					onSelect(e);
					}
					modalOpen=false
					}}/>
	</ModalBackDrop>
{/if}
