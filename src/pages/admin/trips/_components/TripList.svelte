<script lang="ts">
    import PostList from "@/_components/admin/PostList.svelte"
    import Button from "@/_components/Button.svelte"
    import type { TTrip } from "@/schema/trips";
    type TProps = {
      items:TTrip[]
    }
    let {items}:TProps = $props();
    let listItems = $derived.by(()=> {
      return items.map((i)=> {
        return {
          title:i.title,
          url:`/admin/trips/${i.id}`,
          status:i.status
        }
      })
    })
</script>

<Button label="Create new trip" url="./trips/new" type="link" />
<div class="mb-5"></div>
{#if items.length < 1}
   <div>No trips</div>
{/if}
{#if items.length>0}
    <PostList items={listItems}/>
{/if}
