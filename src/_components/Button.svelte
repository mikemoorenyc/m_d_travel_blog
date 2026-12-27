<script lang="ts">
    import type { Snippet } from "svelte";
    export type ButtonModifiers = "sm"|"big"|"icon"|"secondary"|"ghost"|"raised"|"caution"|"warning"|"round"|"full-w"
    type TProps = {
      type?:"link"|"action"|"submit"|"button",
      url?:string,
      onclick?:()=>void,
      label?:string,
      icon?:Snippet,
      target?:"_blank"|"_self",
      modifiers?:ButtonModifiers[],
      style?:string,
      disabled?:boolean
    }
    const {type="button",target,url,onclick,icon,modifiers,label,style,disabled=false}:TProps = $props()
    const tag = $derived.by(()=> {
      switch(type) {
        case "link":
          return "a"
          break;

        default:
          return "button"
          // code block
      }
    })

   const btnProps = $derived.by(()=> {
     return {
       href:type=="link"?url:undefined,
       target:(type=="link"&&target)?target:undefined,
       class: `button font-mono text-sm px-4 font-medium ${modifiers?modifiers.join(" "):""} rounded-xl`,
       style:style||undefined,

     }
   })


</script>

<svelte:element
    disabled={(type !=="link")?disabled:undefined}
    type={type}
    {...btnProps}
    this={tag}
    onclick={(type=="action" || type=="button") && onclick?(e:MouseEvent)=>{e.preventDefault(); onclick()}:undefined}>
    {#if label }
        <span class="label">{label}</span>
    {/if}
</svelte:element>

<style>
.button {
    display: inline-flex;
    border:1px solid var(--color-for);
    color:var(--color-bg);
    background: var(--color-for);
    height:calc(var(--spacing) *10);
    align-items: center;
    cursor: pointer;
    position: relative;
    &:disabled {
        opacity:.5
    }
    &:after {
        display:none;
        content:"";
        position: absolute;
        inset: 4px;
        border:1px solid var(--color-bg);
        pointer-events: none;
        border-radius: 8px;
    }


}
.button:hover:after, .button:focus:after, .button:active:after {
   display:block
}
.full-w {
    display: block;
    width: 100%;
}
.big {
    height: calc(var(--spacing)*12);
    padding: 0 calc(var(--spacing)*6);
    font-weight: 600;
}
.sm {
    height: calc(var(--spacing)*8);
}
.sm::after {
    inset:2px;

}
.caution {
    background-color: var(--color-caution);
    border-color:var(--color-caution);
}
.secondary {
    color:var(--color-for);
    background:none;
    border-color:currentColor;
    &:after {
        border-color:currentColor
    }
}

.caution.secondary {
    color:var(--color-caution);
}
</style>
