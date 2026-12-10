<script lang="ts">
    import type { Snippet } from "svelte";

type TProps = {
  currentValue?:string,
  type?:"text"|"date"|"email"|"password"|"color"|"textarea",
  placeholder?:string,
  required?:boolean,
  id:string,
  leftIcon?:Snippet,
  rightIcon?:Snippet,
  errored?:boolean
}
let {type="text",errored=false,currentValue = $bindable(),id,placeholder,required}:TProps = $props();

let focused = $state(false)


let insetShadowColor = $derived(errored?'inset-shadow-[0_0_0px_1px_var(--caution)]':"inset-shadow-[0_0_0px_1px_var(--for)]")

</script>


<div class={`flex border ${focused?insetShadowColor:""} ${errored?"border-caution":""} rounded-lg`}>
    {#if !["textarea"].includes(type)}
        <input id={id} name={id} onblur={()=>{focused=false}} onfocus={()=>{focused=true}} type={type||"text"} required={required} placeholder={placeholder} class={`
           ${type!=="color"?"px-4":""} block h-12 leading-12 w-full text-sm font-mono rounded-lg
          `} bind:value={currentValue}

       />
       {/if}
    {#if type=="textarea"}
        <textarea id={id} name={id} class="text-sm font-mono h-[10em] p-4 block w-full" onfocus={()=>{focused=true}} onblur={()=>{focused=false}} bind:value={currentValue}></textarea>
    {/if}
</div>
