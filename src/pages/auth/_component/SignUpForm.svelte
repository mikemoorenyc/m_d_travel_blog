<script lang="ts">
    import TextInput from "@/_components/TextInput.svelte"
    import Label from "@/_components/Label.svelte"
    import Button from "@/_components/Button.svelte"
    import { authClient } from "@/utils/auth-client";
    import { signUpEmail } from "better-auth/api";

    let email = $state("");
    let password = $state("");
    let passwordConfirm=$state("")
    let name = $state("")
    const sendData = async () => {

      if(password!==passwordConfirm) {
        alert("passwords don't match")
        return ;
      }


      const {data,error} = await authClient.signUp.email({
        email,password,name,callbackURL:"/admin/settings"
      })
      if(error) {
        console.log(error);
      }
    }
</script>
<form onsubmit={sendData}>
<Label id="name" label="Full name"/>
<TextInput id="name" currentValue={name} onchange={e=>{name=e}} placeholder="Your first & last name"></TextInput>
<div class="h-4"></div>
<Label id="email" label="Email address"/>
<TextInput id="email" currentValue={email} onchange={e=>{email=e}} type="email" placeholder="aa@aa.aa"></TextInput>
<div class="h-4"></div>
<Label id="password" label="Password"/>
<TextInput id="password" currentValue={password} onchange={e=>{password=e}} type="password" placeholder="must be 12 characters long"></TextInput>
<div class="h-4"></div>
<Label id="passwordConfirm" label="Confirm password"/>
<TextInput id="passwordConfirm" currentValue={passwordConfirm} onchange={e=>{passwordConfirm=e}} type="password" placeholder="must match password"></TextInput>
<div class="h-4"></div>

<Button label="Sign up" ></Button>
</form>
