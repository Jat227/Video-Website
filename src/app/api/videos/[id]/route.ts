import { prisma } from "@/lib/prisma";
import cloudinary from "@/lib/cloudinary";

// DELETE /api/videos/[id] — Delete a video from Cloudinary and the database
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const video = await prisma.video.findUnique({ where: { id } });
    if (!video) {
      return Response.json({ error: "Video not found" }, { status: 404 });
    }

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(video.cloudinaryPublicId, {
      resource_type: "video",
    });

    // Delete from database
    await prisma.video.delete({ where: { id } });

    return Response.json({ message: "Video deleted successfully" });
  } catch (error) {
    console.error("Delete failed:", error);
    return Response.json(
      { error: "Failed to delete video" },
      { status: 500 }
    );
  }
}
