<script lang="ts">
    import { addToast } from "../Toast/toast-store.svelte";
    import { slugmaker } from "@/_lib/generateSlug";
    import type { TTag } from "@/_schema/tags";
    import { onMount } from "svelte";
    import {actions} from "astro:actions"
    import {alert} from "@/_components/Dialog/dialog-store.svelte"
    import Tag from "@/_components/Tag.svelte";
    import SearchDropdown, { type TSearchDropdownOption } from "@/_components/SearchDropdown.svelte";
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


let optionsList = $derived.by(()=> {
  let list:TSearchDropdownOption[]=[];
  if(searchInput.split(",").length > 1) return [];
  if(!slugMatch && searchInput.length>0) {
    list.push({
      title:`Add ${searchInput}`,
      action: createTags,
      icon: "icon-[carbon--add]",
      id:"New"
    })
  }
  filteredInput.forEach((item,i)=> {
    list.push({
      title:item.title,
      id:item.id,
      icon:savedTags.includes(item.id)?"icon-[carbon--checkbox-checked]":"icon-[carbon--checkbox]",
      action: ()=> {
        if(savedTags.includes(item.id)) {
          removeTag(item.id);
        } else {
          addTag(item.id);
        }
        searchInput=""
      }
    })

  })

  return list;
})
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
<SearchDropdown placeholder={"Search for tags..."} defaultEnter={createTags} {optionsList} bind:searchString={searchInput}></SearchDropdown>
