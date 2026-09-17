import { ref } from 'vue';
import { mediaApi } from '@/api/endpoints';

export function useUpload() {
  const uploading = ref(false);
  const progress = ref(0);

  const initUpload = async (file: File, entityType: 'MESSAGE' | 'DISCUSSION', entityId: string) => {
    return mediaApi.initUpload({
      file_name: file.name,
      content_type: file.type,
      parent_entity_type: entityType,
      parent_entity_id: entityId
    });
  };

  const uploadToS3 = async (s3Url: string, file: File) => {
    const res = await fetch(s3Url, { method: 'PUT', body: file });
    if (!res.ok) throw new Error('S3 upload failed');
  };

  const finalizeUpload = async (uploadId: string) => {
    await mediaApi.finalizeUpload(uploadId);
  };

  const pollStatus = async (uploadId: string) => {
    return mediaApi.getStatus(uploadId);
  };

  return { uploading, progress, initUpload, uploadToS3, finalizeUpload, pollStatus };
}
