<script lang="ts">
    import DropDownContainer, { type TContainerDim } from "@/_components/DropDownContainer.svelte";



  import { tick } from "svelte";
  import TextInput from "@/_components/TextInput.svelte";
export type TSearchDropdownOption = {
  action:()=>void,
  title:string,
  id:string,
  bottomBorder?:boolean,
  icon?:string
}

type TProps = {
  optionsList:TSearchDropdownOption[],
  searchString:string,
  placeholder?:string,
  defaultEnter?:()=>void
}

let {optionsList,searchString=$bindable(),placeholder,defaultEnter}:TProps = $props();





let container = $state<HTMLElement>();
let containerDim = $state<TContainerDim>({x:0,y:0,maxH:0,w:0,h:0,below:false,hide:false})
let dropdownOpen = $derived(optionsList.length>0)
let btnDoms = $state<HTMLElement[]>([])

let dropdownIndex = $state<number>(0);



</script>

<div class="relative" bind:this={container}>

    <TextInput id="tagSearchInput" placeholder={placeholder||"Search.."} size="sm" currentValue={searchString} onchange={(input)=>{
      searchString = input;
      dropdownIndex=0;

    }}
        onkeydown={(e,target)=>{

          if(e.code=="Enter" && searchString.length>0) {


            if(!optionsList.length ) {
              if(defaultEnter)defaultEnter();
            } else {
              optionsList[dropdownIndex].action();
            }

            dropdownIndex=0;
            target?.blur();

          }
          if(e.code == "Escape") {

            dropdownIndex=0;
            searchString="";
            target?.blur();
          }
          if(e.code == "ArrowDown"&& dropdownIndex < optionsList.length-1 ) {
            dropdownIndex = dropdownIndex+1
              btnDoms[dropdownIndex].scrollIntoView({ block: "nearest" })
          }
          if(e.code == "ArrowUp" && dropdownIndex !==0) {
            dropdownIndex--;
           btnDoms[dropdownIndex].scrollIntoView({ block: "nearest" })
          }
        }}

        />

</div>
{#if dropdownOpen}
    <DropDownContainer {container} setDropdownPos={(b)=>{containerDim=b}} closeFunction={()=>{searchString=""}}>
<div class={`max-h-full flex flex-col`} style={`max-height: ${containerDim.maxH}px`}>

    {#if optionsList.length>0}

        <div class="flex-1 overflow-x-hidden overflow-y-auto">
            {#each optionsList as item,i}
                {@render dropdownButton({
                  text: item.title,
                  index:i,
                  action:item.action,
                  icon:item.icon
                })}

            {/each}
        </div>

    {/if}



</div>
    </DropDownContainer>
{/if}

{#snippet dropdownButton(btn:{text:string,action:()=>void,icon?:string,index:number})}
    <button bind:this={btnDoms[btn.index]} onmouseenter={()=>{dropdownIndex=btn.index;}} class={`flex w-full items-center font-mono text-sm px-2 py-2 text-left ${dropdownIndex===btn.index? `bg-for text-bg`:""}`} onclick={(e)=>{
      e.preventDefault();
      btn.action();
    }}>
        {#if  btn.icon}
            <span class={`${btn.icon} size-4 mr-1`}></span>
        {/if}
        <span class="flex-1 truncate">{btn.text}</span>
    </button>
{/snippet}
