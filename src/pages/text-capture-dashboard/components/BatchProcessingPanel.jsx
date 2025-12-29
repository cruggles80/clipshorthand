import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BatchProcessingPanel = ({ onBatchProcess, isProcessing }) => {
  const [files, setFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e?.target?.files);
    const newFiles = selectedFiles?.map((file, index) => ({
      id: Date.now() + index,
      name: file?.name,
      size: file?.size,
      status: 'pending',
      progress: 0,
      file: file
    }));
    setFiles([...files, ...newFiles]);
  };

  const handleRemoveFile = (fileId) => {
    setFiles(files?.filter((f) => f?.id !== fileId));
    const newProgress = { ...uploadProgress };
    delete newProgress?.[fileId];
    setUploadProgress(newProgress);
  };

  const handleProcessBatch = async () => {
    const updatedFiles = files?.map((f) => ({ ...f, status: 'processing' }));
    setFiles(updatedFiles);

    for (const file of updatedFiles) {
      for (let i = 0; i <= 100; i += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        setUploadProgress((prev) => ({ ...prev, [file?.id]: i }));
      }

      setFiles((prev) => prev?.map((f) =>
      f?.id === file?.id ? { ...f, status: 'completed' } : f
      ));
    }

    onBatchProcess(files);
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024)?.toFixed(1) + ' KB';
    return (bytes / (1024 * 1024))?.toFixed(1) + ' MB';
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      










      
























































































    </div>);

};

export default BatchProcessingPanel;