import React, { useRef, useState, useEffect } from 'react';
import { TextureConfig } from '../../types';
import { Upload, File, X, Check, AlertCircle, Image as ImageIcon, Trash2 } from 'lucide-react';
import { hexToRgba, getComponentStyles } from './utils';
import { motion, AnimatePresence } from 'framer-motion';

interface NeoFileUploadProps {
    config: TextureConfig;
    onUpload?: (files: FileList | null) => void;
    multiple?: boolean;
    accept?: string;
    variant?: 'dropzone' | 'button' | 'avatar';
    maxSize?: number; // in MB
    simulateUpload?: boolean;
    className?: string;
}

interface FileStatus {
    file: File;
    progress: number;
    status: 'pending' | 'uploading' | 'complete' | 'error';
    errorMsg?: string;
}

export const NeoFileUpload: React.FC<NeoFileUploadProps> = ({
    config,
    onUpload,
    multiple = false,
    accept,
    variant = 'dropzone',
    maxSize = 5,
    simulateUpload = true,
    className = ''
}) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [files, setFiles] = useState<FileStatus[]>([]);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setIsDragging(true);
        } else if (e.type === 'dragleave') {
            setIsDragging(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFiles(e.dataTransfer.files);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFiles(e.target.files);
        }
    };

    const handleFiles = (fileList: FileList) => {
        const newFiles: FileStatus[] = Array.from(fileList).map(file => ({
            file,
            progress: 0,
            status: 'pending'
        }));

        // Validate Size
        newFiles.forEach(f => {
            if (f.file.size > maxSize * 1024 * 1024) {
                f.status = 'error';
                f.errorMsg = `File too large (Max ${maxSize}MB)`;
            }
        });

        setFiles(prev => multiple ? [...prev, ...newFiles] : newFiles);

        if (simulateUpload) {
            newFiles.forEach((f, i) => {
                if (f.status === 'pending') simulateFileProgress(f.file.name);
            });
        }

        if (onUpload) onUpload(fileList);
    };

    const simulateFileProgress = (fileName: string) => {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 10;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                updateFileStatus(fileName, 'complete', 100);
            } else {
                updateFileStatus(fileName, 'uploading', progress);
            }
        }, 200);
    };

    const updateFileStatus = (fileName: string, status: FileStatus['status'], progress: number) => {
        setFiles(prev => prev.map(f =>
            f.file.name === fileName ? { ...f, status, progress } : f
        ));
    };

    const removeFile = (fileName: string) => {
        setFiles(prev => prev.filter(f => f.file.name !== fileName));
    };

    // --- RENDERERS ---

    // --- PHYSICS: VORTEX ---
    const vortexPhysics = config.physics?.upload || { vortex: 0 };
    const useVortex = vortexPhysics.vortex > 0;

    const renderDropzone = () => (
        <motion.div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`
                relative w-full p-8 border-2 border-dashed rounded-xl flex flex-col items-center justify-center text-center cursor-pointer
            `}
            animate={{
                scale: isDragging ? (useVortex ? 1.05 : 1.02) : 1,
                rotate: isDragging && useVortex ? [0, 1, -1, 0] : 0,
                borderColor: isDragging ? config.colors.primary : hexToRgba(config.colors.text, 20),
            }}
            transition={useVortex ? { type: 'spring', stiffness: 400, damping: 15 } : { duration: 0.2 }}
            style={{
                color: config.colors.text,
                backgroundColor: isDragging ? hexToRgba(config.colors.primary, 10) : 'transparent',
                borderColor: isDragging ? config.colors.primary : hexToRgba(config.colors.text, 20),
            }}
        >
            <motion.div
                className="p-4 rounded-full mb-4"
                style={{ backgroundColor: hexToRgba(config.colors.text, 5) }}
                animate={{
                    rotate: isDragging && useVortex ? 360 : 0,
                    scale: isDragging ? 1.1 : 1
                }}
                transition={isDragging && useVortex ? {
                    rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
                    scale: { type: 'spring', stiffness: 300, damping: 15 }
                } : { duration: 0.3 }}
            >
                <Upload size={24} className="opacity-60" />
            </motion.div>
            <h5 className="font-bold mb-1">Click or Drag files here</h5>
            <p className="text-sm opacity-50">Max size {maxSize}MB</p>
        </motion.div>
    );

    const buttonStyle = getComponentStyles(config, config.buttonStyle, undefined, true);

    const renderButton = () => (
        <button
            onClick={() => inputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 transition-all font-bold rounded-lg"
            style={{ ...buttonStyle, display: 'flex' }}
        >
            <Upload size={18} />
            <span>Upload File</span>
        </button>
    );

    const renderAvatar = () => (
        <div
            onClick={() => inputRef.current?.click()}
            className="relative w-24 h-24 rounded-full border-2 flex items-center justify-center cursor-pointer overflow-hidden group shadow-lg"
            style={{
                borderColor: config.colors.text,
                backgroundColor: hexToRgba(config.colors.text, 5)
            }}
        >
            {files.length > 0 && files[0].status === 'complete' ? (
                <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: hexToRgba('#16a34a', 20) }}>
                    <Check size={32} className="text-green-600" />
                </div>
            ) : (
                <ImageIcon size={32} className="opacity-30 group-hover:opacity-100 transition-opacity" />
            )}
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white font-bold text-xs">
                Change
            </div>
        </div>
    );

    return (
        <div className={`w-full ${className}`} style={{ fontFamily: config.fontFamily, color: config.colors.text }}>
            <input
                ref={inputRef}
                type="file"
                className="hidden"
                multiple={multiple}
                accept={accept}
                onChange={handleChange}
            />

            {variant === 'dropzone' && renderDropzone()}
            {variant === 'button' && renderButton()}
            {variant === 'avatar' && renderAvatar()}

            {/* File List */}
            {variant !== 'avatar' && files.length > 0 && (
                <div className="mt-4 space-y-2">
                    <AnimatePresence>
                        {files.map((item, idx) => (
                            <motion.div
                                key={item.file.name}
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, x: 50, scale: 0.9 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 25, delay: idx * 0.05 }}
                                className="relative p-3 rounded-lg shadow-sm overflow-hidden"
                                style={{
                                    backgroundColor: config.colors.surface,
                                    border: `1px solid ${hexToRgba(config.colors.text, 10)}`
                                }}
                            >
                                {/* Progress Bar Background */}
                                {item.status === 'uploading' && (
                                    <motion.div
                                        className="absolute bottom-0 left-0 h-1"
                                        initial={{ width: '0%' }}
                                        animate={{ width: `${item.progress}%` }}
                                        transition={{ duration: 0.3, ease: 'easeOut' }}
                                        style={{ backgroundColor: config.colors.primary }}
                                    />
                                )}

                                <div className="flex items-center gap-3 relative z-10">
                                    <div
                                        className={`p-2 rounded ${item.status === 'error' ? 'bg-red-100 text-red-500' : ''}`}
                                        style={item.status !== 'error' ? { backgroundColor: hexToRgba(config.colors.text, 5) } : {}}
                                    >
                                        {item.status === 'error' ? <AlertCircle size={16} /> : <File size={16} />}
                                    </div>
                                    <div className="flex-1 min-w-0 text-left">
                                        <div className="flex justify-between items-center">
                                            <p className="text-sm font-medium truncate max-w-[200px]">{item.file.name}</p>
                                            <span className={`text-xs font-bold ${item.status === 'complete' ? 'text-green-600' :
                                                item.status === 'error' ? 'text-red-500' : 'opacity-50'
                                                }`}>
                                                {item.status === 'error' ? 'Failed' :
                                                    item.status === 'complete' ? 'Done' :
                                                        `${Math.round(item.progress)}%`}
                                            </span>
                                        </div>
                                        {item.status === 'error' && (
                                            <p className="text-[10px] text-red-500">{item.errorMsg}</p>
                                        )}
                                    </div>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); removeFile(item.file.name); }}
                                        className="p-1 rounded transition-colors"
                                        style={{ color: hexToRgba(config.colors.text, 50) }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = hexToRgba(config.colors.text, 10)}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};
