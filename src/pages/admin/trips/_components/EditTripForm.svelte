<script lang="ts">

    import ModalContainer from "@/_components/ModalContainer.svelte";

    import { actions } from "astro:actions";

    import Button from "@/_components/Button.svelte";

    import EmojiSelector from "@/_components/admin/EmojiSelector.svelte";
    import { useSaveWarning } from "@/_lib/UseSaveWarning.svelte";
    import FormContainer from "@/_components/admin/FormContainer.svelte";
    import TextInput from "@/_components/TextInput.svelte";
    import type { TTrip } from "@/_schema/trips";
    import { untrack } from "svelte";
    import {alert,confirm} from "@/_components/Dialog/dialog-store.svelte"
    import generateSlug from "@/_lib/generateSlug"
    import SaveAndPublish from "@/_components/admin/SaveAndPublish.svelte";
    import FeaturedImagePicker from "@/_components/admin/FeaturedImagePicker.svelte";
    import { addToast } from "@/_components/admin/Toast/toast-store.svelte";
    import Label from "@/_components/Label.svelte";
    import TagSelector from "@/_components/admin/TagSelector/TagSelector.svelte";

    type TProps = {
      trip:TTrip,
      isNew: boolean,
      slugs:{id:string,slug:string}[],
      url:string
    }
    let {trip,isNew,slugs,url}:TProps = $props();
    let formData = $state(untrack(()=>{

      let fd = {...trip};
      fd.tagline = fd.tagline??"";

      if(!fd.published_at||fd.status=="draft") {
        fd.published_at = new Date()
      }
      return fd;

    }))
    const sluggers = $derived.by(()=> {
      if(isNew) return slugs.map(s=>s.slug);
      return  slugs.filter(s => s.slug!==trip.slug).map(s=>s.slug)
    })
    $effect(()=> {
      formData.slug = generateSlug(formData.title,sluggers);
    })
    const warning = useSaveWarning(()=>JSON.stringify({...formData,...{slug:""}}))
    let formState = $state<"idle"|"saving"|"success">("idle");
    let filesToUpload = $state<{
      file:File,
      key:"featured_image_url"
      }[]>([])
    let yearValues:string[] = [];
    for (let i = new Date().getFullYear(); i >new Date().getFullYear() - 30; i--) {
      yearValues.push(String(i))
    }
    const sendData = async () => {
      formState = "saving"
      let formValues = untrack(()=>$state.snapshot(formData));
      console.log(formValues);
      formValues.updated_at=new Date();
      if(formValues.status!=="published") {
        formValues.published_at=null;
      }
      if(filesToUpload.length>0) {
        for(const file of filesToUpload) {
         const public_id = `${import.meta.env.PUBLIC_CLOUDINARY_PREFIX}/${file.file.name.split(".")[0]}_${Date.now()}`
         const params = {
           public_id,
          // public:true,
          // overwrite:false
         }
         let {data,error} = await actions.media.generateSignature(params);
         if(error) {
           await alert({title:"Couldnt upload:"+public_id,message:error.message})
           throw new Error(error.message)
         }
         if(!data) {
           await alert({"message":"No data in sig"})
           throw new Error("No data in sig")
         }
         const formData = new FormData();
          Object.keys(data).forEach(key => {
               const value = data[key];
              formData.append(key, value);
          });
          formData.append("file",file.file);
          const uploadResponse = await fetch(`https://api.cloudinary.com/v1_1/${data.cloud_name}/image/upload`, {
              method: 'POST',
              body: formData,
          });
          if(!uploadResponse.ok) {
              const errorData = await uploadResponse.json();
              console.log(errorData)
                await alert({message:`Couldn't upload ${public_id} ${errorData.error.message}`})
                return false ;
          }
          const uploadResult = await uploadResponse.json();
          formValues[file.key] =uploadResult.url
          if(file.key="featured_image_url") {
            formValues.featured_image_id=public_id
          }
        }

      }
      if(isNew) {
        const newItem = await actions.trips.createTrip(formValues);
        if(newItem.error) {
          await alert({
            title:"Couldn't create trip",
            message:String(newItem.error)
          })
          return
        }
        warning.removeSaveWarning();
        window.location.href=`${url}/admin/trips/${newItem.data.id}`
      } else {
        const {data,error} = await actions.trips.updateTrip(formValues);
        formState="idle";
        warning.removeSaveWarning()
        if(error) {
          await alert({
            title:"Couldn't update trip",
            message:error.code+": "+error.message
          })
          return ;
        }
        formState = "success";
        setTimeout(()=> {
          formState="idle"
          window.location.href=`${url}/admin/trips/${formData.id}`
        },2000)
      }
    }
    const formatDate=(d:Date) => {
      return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`
    }

</script>

<div class="lg:flex">

    <div class="flex-1">
        <FormContainer label="Trip title" formId="title">
            <TextInput errored={formData.title.length<1} required={true} id="title" type="text" currentValue={formData.title} onchange={(e)=>{formData.title = e}}></TextInput>
            <div class="mt-1 text-sm leading-4.5 tracking-wide">{`${url}/trips/${formData.slug}`}</div>
        </FormContainer>
        <FormContainer label="Tagline" formId="tagline">
            <TextInput required={false} id="tagline" type="text" currentValue={formData.tagline??undefined} onchange={(e)=>{formData.tagline=e}}></TextInput>
        </FormContainer>
        <FormContainer label="Emoji" formId="emoji">
            <EmojiSelector currentEmoji={formData.emoji} onSelect={(e:string)=>{formData.emoji=e}} />
        </FormContainer>
        <FormContainer label="Color" formId="color">
            <TextInput required={true} id="color" type="color" currentValue={formData.color} onchange={e=>{formData.color=e}}></TextInput>
        </FormContainer>
        <FormContainer label="Year of trip" formId="year">
            <TextInput placeholder={"Select year"} type="select" selectValues={yearValues} id="year" currentValue={formData.year?String(formData.year):undefined} onchange={e=>{formData.year=parseInt(e)}}/>
        </FormContainer>
        <FormContainer label="Start of trip" formId="start_date">
            <TextInput  type="date"id="start_date" currentValue={formData.start_date?formatDate(formData.start_date):undefined} onchange={e=>{formData.start_date=new Date(e)}}/>
        </FormContainer>
        <FormContainer label="End of trip" formId="end_date">
            <TextInput  type="date"  id="end_date" currentValue={formData.end_date?formatDate(formData.end_date):undefined} onchange={e=>{formData.end_date=new Date(e)}} min={formData.start_date?formatDate(formData.start_date):undefined}/>
        </FormContainer>

    </div>
    <div class="lg:w-60 lg:ml-gutter flex flex-col">
        <div class="order-2 lg:order-1">
            <SaveAndPublish
                status={formData.status}
                published_at={formData.published_at??new Date()}

                draftClick={sendData}
                updatePublishDate={(e)=> {
                  formData.published_at=e;
                }}
                publishButton={(publish)=> {
                  formData.status = publish?"published":"draft"
                  sendData();
                }}
                />
        </div>
        <div class="order-1 lg:order-2">
            <FeaturedImagePicker imageUploaded={(file:File)=> {
              filesToUpload = filesToUpload.filter(f=>f.key !=="featured_image_url");
              formData.featured_image_url=null;
              formData.featured_image_id=null
              filesToUpload.push({key:"featured_image_url",file})
            }} featured_image_url={formData.featured_image_url??undefined}

            removeImage={()=> {formData.featured_image_url=null;formData.featured_image_id=null}}
            />
            <div class="mt-4">
                <Label label="Tags" id="postTags"></Label>
                <TagSelector savedTags={formData.tags} addTag={(t)=>{formData.tags.push(t)}} removeTag={(t)=>{formData.tags=formData.tags.filter(s=>s!==t)}} />
            </div>
        </div>

    </div>

</div>

{#if formState=="saving" || formState=="success"}
    <ModalContainer message={formState=="saving"?"Saving ...":"Saved"} />
{/if}
