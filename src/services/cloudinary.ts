import { v2 as cloudinary } from "cloudinary";

const cloudName = process.env.CLOUDINARY_CLOUD_NAME || "";
const apiKey = process.env.CLOUDINARY_API_KEY || "";
const apiSecret = process.env.CLOUDINARY_API_SECRET || "";

const isConfigured = cloudName && apiKey && apiSecret;

if (isConfigured) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true
  });
} else {
  console.warn("Cloudinary credentials are not defined. Operating in simulation mode.");
}

/**
 * Uploads a base64 encoded asset stream (e.g. image, pdf, files) to Cloudinary
 */
export async function uploadAsset(base64Data: string, folder: string = "nexora"): Promise<string> {
  if (!isConfigured) {
    // Return a beautiful visual simulator placeholder URL
    return `https://res.cloudinary.com/demo/image/upload/v1570000000/sample.jpg`;
  }

  try {
    const uploadResponse = await cloudinary.uploader.upload(base64Data, {
      folder,
      resource_type: "auto"
    });
    return uploadResponse.secure_url;
  } catch (error: any) {
    console.error("Cloudinary upload error:", error);
    throw new Error(`Cloudinary upload failed: ${error.message}`);
  }
}
