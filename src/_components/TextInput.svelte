<script lang="ts">
    import type { Snippet } from "svelte";

type TProps = {
  currentValue?:string
  type?:"text"|"date"|"email"|"password"|"color"|"textarea"|"select"|"datetime-local",
  placeholder?:string,
  required?:boolean,
  id:string,
  leftIcon?:Snippet,
  rightIcon?:Snippet,
  errored?:boolean,
  size?:"sm"|"md"|"lg"
  onchange:(e:string)=>void,
  onkeydown?:(e:KeyboardEvent,target?:HTMLElement)=>void,
  updateDate?:(e:Date)=>void,
  selectValues?:string[],
  selectMask?:string,
  min?:string,
  max?:string
}
let {onchange,type="text",errored=false,currentValue,id,placeholder,required,size,updateDate,selectValues=[],selectMask,min,onkeydown}:TProps = $props();

let focused = $state(false)


let insetShadowColor = $derived(errored?'inset-shadow-[0_0_0px_1px_var(--caution)]':"inset-shadow-[0_0_0px_1px_var(--for)]")

let heights = $derived.by(()=> {
  let v = {
    h: "h-12",
    leading:"leading-12",
    textarea:"h-[10em]"
  }
  if(size=="md") {
    v.h="h-10"
    v.leading="leading-10"
  }
  if(size=="sm") {
    v.h="h-8"
    v.leading="leading-8"
  }
  return v
})

const baseStyles = $derived.by(()=>`text-sm font-mono block ${heights.h} ${heights.leading} w-full `)

</script>


<div class={`flex border ${focused?insetShadowColor:""} ${errored?"border-caution":""} rounded-lg`}>
    {#if !["textarea","select"].includes(type)}
        <input oninput={onchange?(e)=>{ e.preventDefault();onchange(e.currentTarget.value)}:undefined} id={id} name={id} onblur={()=>{focused=false}} onfocus={()=>{focused=true}} type={type||"text"} required={required} placeholder={placeholder} class={`${baseStyles}
           ${type!=="color"?"px-4":""}  rounded-lg
          `} value={currentValue}
          {min}
          onkeydown={onkeydown?(e)=>{onkeydown(e,e.currentTarget); }:undefined}
       />

       {/if}
    {#if type=="textarea"}
        <textarea id={id} name={id} class={`text-sm font-mono ${heights.textarea} p-4 block w-full`} onfocus={()=>{focused=true}} onblur={()=>{focused=false}} value={currentValue} oninput={(e)=>{

          e.preventDefault();
          onchange(e.currentTarget.value)}}></textarea>
    {/if}
    {#if  type=="select"&&selectValues.length>0}
        <div class="relative flex-1">
            <select class={`relative ${baseStyles} rounded-lg opacity-0`} onfocus={()=>{focused=true}} onblur={()=>{focused=false}} id={id} value={currentValue} onchange={(e)=>{e.currentTarget.blur();onchange(e.currentTarget.value)}}>
                {#each selectValues as s, i }
                    <option value={s} id={s}>{s}</option>
                {/each}
            </select>
            <div class="pointer-events-none absolute inset-0 items-center px-4 flex">
                <div class={`${baseStyles} flex-1`}>{selectMask||currentValue||placeholder||""}</div>
                <div class="icon-[carbon--chevron-down] size-4"></div>
            </div>

        </div>
    {/if}

</div>
