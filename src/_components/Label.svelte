<script lang="ts">


    type TProps = {
      label:string,
      id:string,
      extraClass?:string
    }
    let {label,id,extraClass}:TProps = $props()
</script>

<label for={id} class={`text-xs font-bold mb-2 block ${extraClass}`}>
    {label}
</label>
