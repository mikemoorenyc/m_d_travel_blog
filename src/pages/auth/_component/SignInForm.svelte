<script lang="ts">
    import TextInput from "@/_components/TextInput.svelte"
    import Label from "@/_components/Label.svelte"
    import Button from "@/_components/Button.svelte"
    import { authClient } from "@/utils/auth-client";

    let email = $state("");
    let password = $state("");
    let status = $state<"idle"|"sending"|"error">("idle");
    let badRequest = $state(false);


    const sendData = async ()=> {
      badRequest = false
      const {data,error} = await authClient.signIn.email({
        email,
        password,
        rememberMe:true,
        callbackURL:"/admin/settings"
      })
      if(error) {
        console.log(error);
        badRequest = true;
        return ;
      }
    }


</script>

<form onsubmit={sendData}>
{#if badRequest}
<div class="flex items-center px-2 py-1 bg-caution text-bg">
    <span class="icon-[carbon--error]"></span>
    <span class="flex-1 ml-1">Invalid email or password</span>
</div>
{/if}

<div class="h-4"></div>
<Label id="email" label="Email address"/>
<TextInput id="email" required currentValue={email} onchange={(e)=>{email=e}} type="email" placeholder=""></TextInput>
<div class="h-4"></div>
<Label id="password" label="Password"/>
<TextInput id="password" required currentValue={password} onchange={(e)=>{password=e}} type="password" placeholder=""></TextInput>

<div class="h-4"></div>

<Button label="Sign in" disabled={status==="sending"} type="submit"></Button>
</form>
<br/>
<button onclick={async (e)=> {
  e.preventDefault();
  await authClient.signOut({})

  window.location.reload();
}}>Sign out</button>
