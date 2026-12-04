<script lang="ts">
    let emojiContainer:HTMLDivElement

    type TProps = {
      emojiSelect:(e:string|false)=>void
    }
    let {emojiSelect}:TProps = $props();
    import { polyfillCountryFlagEmojis } from 'country-flag-emoji-polyfill';
    import type { EmojiClickEvent } from 'emoji-picker-element/shared';
    $effect(()=> {
      let cancelled = false;
      let picker:HTMLElement;
      polyfillCountryFlagEmojis();
      let id:number;
      const handler = (event:Event) => {

        const {detail} = event as EmojiClickEvent;
        emojiSelect(detail.unicode||false);
      }
      import('emoji-picker-element').then(() => {
        if(cancelled||!emojiContainer) {
          return
        }
        picker = document.createElement('emoji-picker');
        const focusSearch = () => {
          picker.shadowRoot?.querySelector<HTMLInputElement>("input[type=search]")?.focus();
        };

        picker.addEventListener("emoji-click",handler)

        emojiContainer.appendChild(picker)
        setTimeout(()=> {
          focusSearch();
        },100)
      });
      return () => {
        cancelled=true

        if(emojiContainer) {
          picker.removeEventListener("emoji-click",handler)
          emojiContainer.replaceChildren();
        }
      };
    })
</script>
<div class="emoji-container" bind:this={emojiContainer}></div>

<style>

    :global(emoji-picker) {
        width:350px;
        --border-color:var(--for);
        --background:var(--bg);
        --indicator-color:var(--for);
        --border-radius:8px;
    }
</style>
