type UploadResult =
| { data: { localUrl: string; file: File }; error?: never }
| { data?: never; error: { message: string } };

const MAX_MB = 8;

function readAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Unexpected result type"));
    };
    reader.onerror = () => reject(reader.error ?? new Error("Read failed"));
    reader.readAsDataURL(file);
  });
}


export async function uploadImage(target: HTMLInputElement): Promise<UploadResult>  {
  if (!target.files || target.files.length > 1) {
        return {error:{message:"No file"}}
  }
  const file = target.files[0];
  let size = (file.size / (1024 * 1024))
  if(size > MAX_MB) {
    return { error: { message: `${file.name} is too big. Must be less than 10mb` } };
  }
  try {
      const localUrl = await readAsDataURL(file);
      return { data: { localUrl, file } };
    } catch {
      return { error: { message: "Couldn't read file" } };
    }
}
