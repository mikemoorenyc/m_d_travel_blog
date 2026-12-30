<script lang="ts">
    import { onMount,type Snippet } from "svelte";
    import Portal from "svelte-portal"
    type TProps = {
      children:Snippet,
      container: HTMLElement,
      closeFunction:()=>void,
      setDropdownPos?:(dim:TContainerDim)=>void
    }
    export type TContainerDim = {
      w:number,
      h:number,
      x:number,
      y:number,
      maxH:number,
      below:boolean,
      hide:boolean
    }
    let visible=$state(false);
    let containerDim = $state<TContainerDim>({
      w: 0,
      h: 0,
      x:0,
      y:0,
      maxH:0,
      below:true,
      hide:false
    })
    let{children,container,closeFunction,setDropdownPos}:TProps = $props();

    $effect(()=> {
      if(!container) return ;
      //setPosition();
      const rs = new ResizeObserver((entries)=> {
        for(const entry of entries) {
          if(entry.contentBoxSize) {
            setPosition();
          }
        }
      })
      rs.observe(container);
      visible=true;
      return ()=> {
        rs.unobserve(container);
        rs.disconnect();
      }
    })

    const setPosition = ()=> {
      if(!container) return ;
      const topPos = (container.offsetTop+container.offsetHeight) - window.scrollY
      const bottomPos = (container.offsetTop) - window.scrollY
      const below = topPos <= window.innerHeight/2;
      const yValue = below?topPos:bottomPos
      //const below=true;
      containerDim = {
        w:container.offsetWidth,
        h:container.offsetHeight,
        y:yValue,
        x:container.offsetLeft,
        //maxH: below?window.innerHeight-(topPos) - 200: bottomPos - 200,
        below:below,
        maxH:100,
        hide:yValue>window.innerHeight||yValue<1
      }
      if(setDropdownPos) setDropdownPos(containerDim)
    }
    let dropdownDom:HTMLElement
    const handleClick = (e:MouseEvent) => {
      const t = e.target;
      if(!t || t instanceof HTMLElement==false||!container||!dropdownDom) return ;
      if(!container.contains(t)&&!dropdownDom.contains(t)) {
        closeFunction();
      }
    }
</script>

<svelte:window onresize={setPosition} onscroll={setPosition} onmousedown={handleClick}></svelte:window>

<Portal target="#modal-container">
    <div bind:this={dropdownDom} class="fixed"
        style={`
        width: ${containerDim.w}px;
        left: ${containerDim.x}px;
        top: ${containerDim.y}px;
        display: ${containerDim.hide?"none":"block"};
        `}
    >
        <div class="absolute w-full border bg-bg rounded-md" style={`
          width: ${containerDim.w}px;
          overflow:hidden;
          ${containerDim.below?`top: 4px`:`bottom:4px`};
          left: 0;
          max-height:${containerDim.maxH}px;
          `}>
            <div class={``}>
                {@render children()}
            </div>
        </div>
    </div>

</Portal>
