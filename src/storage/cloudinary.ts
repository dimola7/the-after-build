/**
 * Stores uploaded images in Cloudinary.
 *
 * Payload has no official Cloudinary adapter, so this connects Payload's
 * cloud-storage plugin to Cloudinary's own SDK. Images are public, and their
 * URLs point straight at Cloudinary's CDN.
 */
import path from 'node:path'

import type { Adapter, GeneratedAdapter } from '@payloadcms/plugin-cloud-storage/types'
import { v2 as cloudinary, type UploadApiOptions, type UploadApiResponse } from 'cloudinary'

type CloudinarySettings = {
  cloudName: string
  apiKey: string
  apiSecret: string
  /** Keeps dev and production images apart, e.g. "theafterbuild-dev". */
  folder: string
}

type UploadedFile = { buffer: Buffer; tempFilePath?: string }

/** Cloudinary identifies images by folder and name, without the file extension. */
function publicIdFor(folder: string, filePath: string): string {
  const { dir, name } = path.posix.parse(filePath)
  return path.posix.join(folder, dir, name)
}

function uploadToCloudinary(
  file: UploadedFile,
  options: UploadApiOptions,
): Promise<UploadApiResponse> {
  if (file.tempFilePath) return cloudinary.uploader.upload(file.tempFilePath, options)

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
      if (result) resolve(result)
      else reject(error ?? new Error('Cloudinary upload failed'))
    })
    stream.end(file.buffer)
  })
}

export function cloudinaryAdapter(settings: CloudinarySettings): Adapter {
  const { cloudName, apiKey, apiSecret, folder } = settings
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  })

  const imageUrl = (filePath: string) => {
    const extension = path.extname(filePath).toLowerCase()
    const publicId = publicIdFor(folder, filePath)
    const encodedPath = publicId.split('/').map(encodeURIComponent).join('/')
    return `https://res.cloudinary.com/${cloudName}/image/upload/${encodedPath}${extension}`
  }

  return ({ prefix = '' }): GeneratedAdapter => ({
    name: 'cloudinary',

    handleUpload: async ({ file, storageFilePath }) => {
      await uploadToCloudinary(file, {
        public_id: publicIdFor(folder, storageFilePath),
        overwrite: true,
        // Clears cached copies when an image is replaced.
        invalidate: true,
      })
    },

    handleDelete: async ({ storageFilePath }) => {
      await cloudinary.uploader.destroy(publicIdFor(folder, storageFilePath), { invalidate: true })
    },

    generateURL: ({ filename, prefix: documentPrefix }) =>
      imageUrl(path.posix.join(documentPrefix ?? prefix, filename)),

    // Only reached through Payload's own /api/media/file/... addresses.
    staticHandler: (_request, { params }) =>
      Response.redirect(imageUrl(path.posix.join(params.prefix ?? prefix, params.filename)), 302),
  })
}
