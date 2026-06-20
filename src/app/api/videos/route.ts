import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import cloudinary from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

// GET /api/videos — Fetch all videos, newest first
export async function GET() {
  try {
    const videos = await prisma.video.findMany({
      orderBy: { createdAt: "desc" },
    });
    return Response.json(videos);
  } catch (error) {
    console.error("Failed to fetch videos:", error);
    return Response.json(
      { error: "Failed to fetch videos" },
      { status: 500 }
    );
  }
}

// POST /api/videos — Upload a video to Cloudinary and save metadata
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const title = (formData.get("title") as string) || "Untitled";
    const description = (formData.get("description") as string) || "";

    if (!file) {
      return Response.json({ error: "No file provided" }, { status: 400 });
    }

    // Convert file to buffer then to base64 data URI for Cloudinary upload
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString("base64");
    const dataUri = `data:${file.type};base64,${base64}`;

    // Upload to Cloudinary
    const uploadResult = await cloudinary.uploader.upload(dataUri, {
      resource_type: "video",
      folder: "video-archive",
      transformation: [{ quality: "auto", fetch_format: "auto" }],
    });

    // Generate thumbnail
    const thumbnailUrl = cloudinary.url(uploadResult.public_id, {
      resource_type: "video",
      transformation: [
        { width: 640, height: 360, crop: "fill", gravity: "auto" },
        { quality: "auto", fetch_format: "jpg" },
      ],
    });

    // Save to database
    const video = await prisma.video.create({
      data: {
        title,
        description: description || null,
        cloudinaryPublicId: uploadResult.public_id,
        cloudinaryUrl: uploadResult.secure_url,
        thumbnailUrl: thumbnailUrl,
        duration: uploadResult.duration || null,
        fileSize: uploadResult.bytes || null,
        format: uploadResult.format || null,
        width: uploadResult.width || null,
        height: uploadResult.height || null,
      },
    });

    return Response.json(video, { status: 201 });
  } catch (error) {
    console.error("Upload failed:", error);
    return Response.json(
      { error: "Upload failed. Please try again." },
      { status: 500 }
    );
  }
}
