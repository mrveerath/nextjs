// lib/imagekit.ts
import ImageKit from "imagekit";
import { FileObject } from "imagekit/dist/libs/interfaces";

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY ?? (() => { 
    throw new Error("IMAGEKIT_PUBLIC_KEY is required"); 
  })(),
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY ?? (() => { 
    throw new Error("IMAGEKIT_PRIVATE_KEY is required"); 
  })(),
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT ?? (() => { 
    throw new Error("IMAGEKIT_URL_ENDPOINT is required"); 
  })(),
});

export async function uploadImage(file: { buffer: Buffer; originalname: string }): Promise<string> {
  const response = await imagekit.upload({
    file: file.buffer,
    fileName: file.originalname,
    folder: "/my-ecom-site",
    tags: ["ecommerce"],
    useUniqueFileName: true,
  });
  if (!response.url) throw new Error("No URL returned from ImageKit");
  return response.url;
}

export async function deleteImage(fileId: string): Promise<void> {
  await imagekit.deleteFile(fileId);
}

export async function getAllImages(page:number): Promise<{ url: string; fileId: string }[]> {
  const response = await imagekit.listFiles({
    path: "/my-ecom-site",
    skip: page*100,
    limit: 100,
  });
  return response.map((file: FileObject) => ({
    url: file.url,
    fileId: file.fileId,
  })).filter((item): item is { url: string; fileId: string } => !!item.url && !!item.fileId);
}

export function getFileIdFromUrl(url: string): string {
  const urlParts = new URL(url);
  const pathParts = urlParts.pathname.split('/');
  return pathParts[pathParts.length - 1].split('?')[0];
}