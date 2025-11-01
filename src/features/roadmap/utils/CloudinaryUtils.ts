export default class CloudinaryUtils {
  private static CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_NAME;
  private static UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_PRESET;

  /**
   * Upload ảnh/video/file lên Cloudinary
   * Trả về URL
   */
  static async uploadFile(file: File): Promise<string> {
    if (!file) throw new Error("File is required");

    const url = `https://api.cloudinary.com/v1_1/${this.CLOUD_NAME}/upload`;

    const form = new FormData();
    form.append("file", file);
    form.append("upload_preset", this.UPLOAD_PRESET);

    const res = await fetch(url, {
      method: "POST",
      body: form,
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Upload failed: ${text}`);
    }

    const data = await res.json();
    return data.secure_url;
  }
}
