<script lang="ts">
    import TextInput from "../TextInput.svelte";
    import type { TPublishStatus } from "@/_schema/defaults";
    import Button from "@/_components/Button.svelte"
    import Label from "../Label.svelte";


type TProps = {
  status:TPublishStatus,
  published_at:Date,
  draftClick:()=>void,
  updatePublishDate?:(e:Date)=>void
  publishButton:(b:boolean)=> void
}
let {publishButton,status,published_at, updatePublishDate,draftClick}:TProps = $props();

let publishedFormatted = $derived.by(()=> {
  return `${published_at.getFullYear()}-${String(published_at.getMonth()+1).padStart(2,"0")}-${String(published_at.getDate()).padStart(2,"0")}T${String(published_at.getHours()).padStart(2,"0")}:${String(published_at.getMinutes()).padStart(2,"0")}`
})
</script>


<div class="flex flex-col">



    <div class="lg:order-2">
        <Label id="published_at" label="Set publish date"/>

            <TextInput size="md" id="published_at" type="datetime-local"  currentValue={publishedFormatted} onchange={(e)=>{
              if(updatePublishDate) {
                updatePublishDate(new Date(e));
              }
            }} />
        <div class="h-2"></div>
        <Button disabled={!published_at}
            label={status=="published"?"Unpublish":"Publish now"}
            modifiers={['full-w','secondary']}
            onclick={()=> {
              let state = status=="published"?false:true;
              publishButton(state);
            }}
        ></Button>
    </div>
    <div class="mt-2 lg:order-1 lg:mt-0 lg:mb-4">
        <Button label={status=="draft"?"Save draft":"Update"} modifiers={["full-w"]} onclick={draftClick} ></Button>
    </div>



        <!--<DateInput class={"publish-date font-mono text-sm h-10 rounded-lg"} bind:value={published_at} timePrecision={"minute"}/>
        <div class="absolute inset-0 pointer-events-none leading-10 px-2 text-sm font-mono">{
            `${published_at?.toLocaleString()}`
            }</div>-->




</div>


<style>
    :global(.publish-date input){
        background:var(--color-bg);
        border:1px solid var(--color-for);
        color:var(--color-for);
        border-radius:var(--spacing);
        opacity:0;
        height:40px;
        width:100%;
        display:block;
    }
    :global(.date-time-picker) {
        border: 1px solid var(--color-for);
    }
    :root {
	--date-picker-background: var(--color-bg);
	--date-picker-foreground: var(--color-for);
	--date-picker-highlight-border:var(--color-bg);
	--date-picker-highlight-shadow:var(--color-bg);
	--date-picker-selected-color :var(--color-bg);
	--date-picker-selected-background: var(--color-for);
    }
</style>
