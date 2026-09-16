import api from '@/api/client';
import type { Upload } from '@/types';

export function useUpload() {
  const initUpload = async (file: File, entityType: 'MESSAGE' | 'DISCUSSION', entityId: string) => {
    const { data } = await api.post('/media/upload', {
      file_name: file.name,
      content_type: file.type,
      parent_entity_type: entityType,
      parent_entity_id: entityId
    });
    return data as Upload & { s3_upload_url: string };
  };

  const uploadToS3 = async (url: string, file: File) => {
    await fetch(url, { method: 'PUT', body: file, headers: { 'Content-Type': file.type } });
  };

  const finalizeUpload = async (uploadId: string) => {
    await api.post(`/media/upload/${uploadId}`);
  };

  const pollStatus = async (uploadId: string): Promise<Upload> => {
    const { data } = await api.get(`/media/${uploadId}/status`);
    return data as Upload;
  };

  return { initUpload, uploadToS3, finalizeUpload, pollStatus };
}
