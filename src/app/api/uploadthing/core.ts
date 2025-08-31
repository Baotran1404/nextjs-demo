import { stackServerApp } from "@/stack";
import { createUploadthing, type FileRouter } from "uploadthing/next";


const f = createUploadthing();

// FileRouter for your app, can contain multiple FileRoutes
export const ourFileRouter = {
  // Define as many FileRoutes as you like, each with a unique routeSlug
  postImage: f({
    image: {
      maxFileSize: "4MB",
      maxFileCount: 1,
    },
  })
    // Set permissions and file types for this FileRoute
    .middleware(async ({ req }) => {
      console.log("=== UPLOADTHING MIDDLEWARE ===");
      try {
        // This code runs on your server before upload
        const user = await stackServerApp.getUser();
        console.log("User found:", user ? "Yes" : "No");

        // If you throw, the user will not be able to upload
        if (!user) {
          console.error("No user found - unauthorized");
          throw new Error("Unauthorized");
        }

        console.log("User ID:", user.id);
        // Whatever is returned here is accessible in onUploadComplete as `metadata`
        return { userId: user.id };
      } catch (error) {
        console.error("Middleware error:", error);
        throw error;
      }
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("=== UPLOADTHING ONUPLOADCOMPLETE ===");
      try {
        console.log("Upload complete for userId:", metadata.userId);
        console.log("File object:", file);
        console.log("File URL:", file.url);
        console.log("File key:", file.key);
        console.log("File name:", file.name);

        // Return the file URL so it can be accessed on the client
        return { fileUrl: file.url };
      } catch (error) {
        console.error("Error in onUploadComplete:", error);
        throw error;
      }
    }),
} satisfies FileRouter;
export type OurFileRouter = typeof ourFileRouter;