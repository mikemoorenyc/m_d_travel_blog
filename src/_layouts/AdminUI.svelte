<script lang="ts">
    import DialogHost from "@/_components/Dialog/DialogHost.svelte";
    import Portal from "svelte-portal";
    import type { TMainSettings } from "@/_schema/settings";
    import sideNav from "@/assets/adminSideNav"
    import { onMount, type Snippet } from "svelte";
    import Header1 from "@/_components/Header1.svelte"
    import DialogProvider from "@/_components/Dialog/DialogProvider.svelte"
    import { toastState } from "@/_components/admin/Toast/toast-store.svelte";
    import Toast from "@/_components/admin/Toast/Toast.svelte";

    type TProps = {

      pageSlug:string,
      children:Snippet,
      pageTitle:string,
    }
    let {pageSlug,children,pageTitle}:TProps = $props()
    let menuOpen = $state(false)
    let siteTitle = $state("");
    onMount(()=> {
      siteTitle = document.body.dataset.siteTitle+" - Admin"||siteTitle;
    })


</script>

<header class="border-b-2 py-1 px-2 flex items-center md:hidden">
    <button aria-label="open menu" id="nav-menu-button " class="mr-2 md:hidden" onclick={(e)=>{e.preventDefault();menuOpen=true}}>
        <span class="icon icon-[carbon--menu] size-8"></span>
    </button>
    <div class="font-mono text-sm flex-1 ">{siteTitle}</div>
</header>
<div class="md:flex">
    <nav class={`
      fixed z-1 inset-0 bg-bg p-gutter hidden not-[.closed]:flex ${menuOpen?"opened":"closed"}
      md:flex md:min-h-screen md:border-r md:static md:w-55
      `} >
        <div class="flex-1 mr-2">
            <a
                class="text-lg block mb-8"
                href="/admin/settings"
            >{`${siteTitle}`}</a>
            <div class="section">
                {#each sideNav as n,i (n.url) }
                    <div class="mb-2">
                        <a href={n.url} class={`${n.pageSlug == pageSlug ? "underline" : ""} flex items-center hover:underline`}>
                            <span class={`icon ${n.icon} mr-2`} ></span>
                            <span class="flex-1">{n.title}</span>
                        </a>
                    </div>
                {/each}

            </div>
            <div class="h-8"></div>
            <div class="section">
                <div class="mb-2">
                    <a href="../">Go to site</a>
                </div>
                <div class="mb-2">
                    <a href="../" id="nav-signout-button">
                        Signout
                    </a>
                </div>
            </div>
        </div>
        <button
            onclick={(e)=>{e.preventDefault();menuOpen=false}}
            aria-label="Close Menu"
            id="menu-close-button"
            class="size-10 flex items-center justify-center border rounded-full md:hidden"
        >
            <span class="icon icon-[carbon--close] size-6" ></span>
        </button>
    </nav>
    <div class="p-gutter flex-1">
        <Header1 extraClass={"mb-4"}>{pageTitle}</Header1>
        {@render children()}
    </div>
</div>

{#if toastState.toasts.length>0}
    <Portal target="#toast-container">
        <div class="fixed z-9 bottom-gutter left-gutter ">
            {#each toastState.toasts as t}

                <Toast toast={t}/>{/each}
        </div>

    </Portal>

{/if}

<DialogHost/>
