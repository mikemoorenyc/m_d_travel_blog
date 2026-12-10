<script lang="ts">
    import ModalBackDrop from "../ModalBackDrop.svelte";
    import {getDialogContext, setDialogContext, type TDialogRequestParams} from "./dialog-context"
    let modalOpen = $state(false);
    let title = $state("")
    let message = $state("")
    let dialogType = $state<"alert"|"confirm">("confirm")
    let caution = $state(false);
    type TDialogRequestParamsInner = TDialogRequestParams & {
      type:"alert"|"confirm"
    }
    let buttonActions = {
      confirm:()=>{},
      cancel:()=>{}
    }
    const dialogRequest= (request:TDialogRequestParamsInner) :Promise<boolean> => {
        return new Promise((resolve) => {
          dialogType = request.type;
          message = request.message
          if (request.title) title = request.title;
          modalOpen = true
          caution = request.caution??false;
          function finish(result: boolean) {
            modalOpen = false;
            message=""
            title=""
            caution=false

            resolve(result)
          }
          buttonActions= {
            confirm: () => {
              finish(true)
            },
            cancel: () => {
              finish(false)
            }
          }
        })
    }

    const confirm = async (request:TDialogRequestParams) => {
        const result = await dialogRequest({...request,...{type:"confirm"}});
        return result;
    }
    const alert = async (request:TDialogRequestParams) => {
      const result = await dialogRequest({...request,...{type:"alert"}});
      return result;
    }
    setDialogContext({confirm,alert});

    let{children}=$props();
</script>
{@render children()}

{#if modalOpen}
	<ModalBackDrop>
	    ASDFASDFASD
	</ModalBackDrop>
{/if}
