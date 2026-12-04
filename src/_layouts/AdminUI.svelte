<script lang="ts">
    import type { TMainSettings } from "@/schema/settings";
    import sideNav from "@/assets/adminSideNav"
    import type { Snippet } from "svelte";
    import Header1 from "@/_components/Header1.svelte"

    type TProps = {
      settings:TMainSettings,
      pageSlug:string,
      children:Snippet,
      pageTitle:string,
    }
    let {settings,pageSlug,children,pageTitle}:TProps = $props()
    let menuOpen = $state(false)


</script>

<header class="border-b-2 py-1 px-2 flex items-center md:hidden">
    <button aria-label="open menu" id="nav-menu-button " class="mr-2 md:hidden" onclick={(e)=>{e.preventDefault();menuOpen=true}}>
        <span class="icon icon-[carbon--menu] size-8"></span>
    </button>
    <div class="font-mono text-sm flex-1 ">{settings.siteTitle} - Admin</div>
</header>
<div class="md:flex">
    <nav class={`
      fixed z-1 inset-0 bg-bg p-gutter hidden not-[.closed]:flex ${menuOpen?"opened":"closed"}
      md:flex md:min-h-screen md:border-r md:static md:w-60
      `} >
        <div class="flex-1 mr-2">
            <a
                class="text-lg block mb-8"
                href="/admin/settings"
            >{`${settings.siteTitle} - Admin`}</a>
            <div class="section">
                {#each sideNav as n,i (n.url) }
                    <div class="mb-2">
                        <a href={n.url} class={`${n.pageSlug == pageSlug ? "underline" : ""} flex items-center `}>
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
