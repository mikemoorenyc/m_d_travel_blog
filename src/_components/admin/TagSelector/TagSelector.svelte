<script lang="ts">
    import DropDownContainer from "@/_components/DropDownContainer.svelte";
    import { addToast } from "../Toast/toast-store.svelte";
    import { slugmaker } from "@/_lib/generateSlug";
    import type { TTag } from "@/_schema/tags";
    import { onMount } from "svelte";
    import TextInput from "@/_components/TextInput.svelte";
    import {actions} from "astro:actions"
    import {alert} from "@/_components/Dialog/dialog-store.svelte"
    import Tag from "@/_components/Tag.svelte";
type TProps = {
  savedTags: string[],
  addTag: (id:string) =>void,
  removeTag:(id:string)=>void
}
const loadIn = async () => {
  const {data,error} = await actions.tags.getAllTags();
  if(error) {
    await alert({title:"Couldn't load tags","message":error.message})
    return ;
  }
  serverTags = data;
}
onMount(()=> {
  loadIn();
})
let {savedTags,addTag, removeTag}:TProps = $props();
let serverTags=$state<TTag[]>([])
let localTags=$state<{title:string,slug:string,id:string,localId:number}[]>([])

let currentTagList = $derived.by(()=> {
  let list:{title:string,slug:string,id:string,localId?:number}[] = [];
  savedTags.forEach(s=> {
    const t = serverTags.find(tag=>tag.id ==s);
    if(t) list.push(t);
  })
  return [...list,...localTags];
})
let searchInput = $state("")
let slugMatch = $derived(serverTags.find(t => t.slug == slugmaker(searchInput)));
let filteredInput = $derived.by(()=> {
  if(searchInput.length<1) return [];
  const li = searchInput.toLowerCase();
  const sslug = slugmaker(li);
  const filtered = serverTags.filter(t=> {
    return t.title.toLowerCase().startsWith(li) || t.slug.startsWith(sslug)
  })
  return filtered;
})
let container = $state<HTMLElement>();
let dropdownPos = $state<"above"|"below">("below")
let dropdownOpen = $state(false)
const createTags = async ()=> {
  if(searchInput.length<1) return ;
  const toAdd = searchInput.split(",").map(s=>s.trim());
  const toUpload:{title:string,localId:number}[]=[];
  searchInput=""
  for (let i = 0; i < toAdd.length; i++) {
    const item = toAdd[i];
    const slug = slugmaker(item);

    if(localTags.find(t=>t.slug==slug)) {
      console.log("found")
      continue;
    }
    const savedSlugs = savedTags.map(s => serverTags.find(t=>t.id == s)?.slug);
    if(savedSlugs.includes(slug)) {
      continue;
    }
    const alreadyExists = serverTags.find(t => t.slug==slug);
    if(alreadyExists) {
      addTag(alreadyExists.id);
      continue;
    }
    const localId = Date.now()+i;
    const tempString = `local_${localId}`
    const temp = {
      slug,
      localId,
      title:item,
      id:tempString
    }
    localTags.push(temp);
    toUpload.push(temp);
  }
  if(toUpload.length<1) {
    return ;
  }
  //Upload new Tags
  const {data,error}= await actions.tags.createTagsBulk(toUpload.map(u=>u.title));
  localTags = localTags.filter(t => !toUpload.map(u=>u.localId).includes(t.localId))
  if(error) {
    await alert({title:"Couldn't save tags",message:error.message})
    return ;
  }
  addToast({
    message:"Tags created",
    id:`${data.length}_${Date.now()}`,
    timestamp:new Date()
  })
  serverTags = [...serverTags,...data];
  data.forEach(t => {
    addTag(t.id);
  })

}
</script>
{#each currentTagList as tag }
    <Tag label={tag.title} dismissAction={()=> {

      if(tag.localId) {

        localTags=localTags.filter(t=>t.localId!==tag.localId)
      } else {
        removeTag(tag.id);
      }
    }} />
{/each}
<div class="relative" bind:this={container}>

    <TextInput id="tagSearchInput" placeholder="Search for tags" size="sm" currentValue={searchInput} onchange={(input)=>{
      searchInput = input;
      dropdownOpen = input.length>0
    }}
        onkeydown={(e,target)=>{
          if(e.code=="Enter") {
            if(searchInput.length>0) {
              createTags();
              target?.blur();
            }

          }
          if(e.code == "Escape") {
            dropdownOpen=false;
            searchInput="";
            target?.blur();
          }
        }}

        />

</div>
{#if dropdownOpen}
    <DropDownContainer {container} setDropdownPos={(b)=>{dropdownPos = b?"below":"above"}} closeFunction={()=>{dropdownOpen=false; searchInput=""}}>
<div class="max-h-full flex flex-col">
    {#if filteredInput.length>0}
        <div class="flex-1 overflow-x-hidden overflow-y-auto">
            {#each filteredInput as item,i}
                {@render dropdownButton({
                  text: item.title,
                  action:()=> {
                    if(savedTags.includes(item.id)) {
                      removeTag(item.id);
                    } else {
                      addTag(item.id);
                    }
                    searchInput=""
                    dropdownOpen=false
                  },
                  icon:savedTags.includes(item.id)?"icon-[carbon--checkbox-checked]":"icon-[carbon--checkbox]"
                })}

            {/each}
        </div>

    {/if}


{#if !slugMatch}
    <hr class="border-t" />
    {@render dropdownButton({
        text:`Add ${searchInput}`,
        action: () => {createTags();dropdownOpen=false;},
        icon: "icon-[carbon--add]"
    })}
{/if}
</div>
    </DropDownContainer>
{/if}

{#snippet dropdownButton(btn:{text:string,action:()=>void,icon:string})}
    <button class="flex w-full items-center font-mono text-sm px-1 py-2 hover:bg-for hover:text-bg" onclick={(e)=>{
      e.preventDefault();
      btn.action();
    }}>
        <span class={`${btn.icon} size-4 mr-1`}></span>
        <span>{btn.text}</span>
    </button>
{/snippet}
