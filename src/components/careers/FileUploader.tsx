import { useState, useRef, useCallback } from "react";
import { Upload, Loader2, FileIcon, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function FileUploader({
	onFileUpload,
	onFileDelete,
	uploadedFiles = [],
	accept = ".pdf,.doc,.docx,.txt",
	maxSizeMB = 5,
	label = "Upload File",
}: {
	onFileUpload: (url: string, size: number, name: string) => void;
	onFileDelete: (url: string) => void;
	uploadedFiles?: { url: string; name: string; size: number }[];
	accept?: string;
	maxSizeMB?: number;
	label?: string;
}) {
	const [uploading, setUploading] = useState(false);
	const [showInfo, setShowInfo] = useState(false);
	const fileInputRef = useRef(null);

	const uploadFile = useCallback(
		async (file: File) => {
			if (file.size > maxSizeMB * 1024 * 1024) {
				alert(`File must be less than ${maxSizeMB}MB`);
				return;
			}
			if (!/\.(pdf|doc|docx|txt)$/i.test(file.name)) {
				alert("Only PDF, DOC, DOCX, or TXT files are allowed");
				return;
			}
			setUploading(true);
			const formData = new FormData();
			formData.append("image", file);
			const xhr = new XMLHttpRequest();
			xhr.open(
				"POST",
				"https://ultratec-admin-backend.onrender.com/api/v1/helper/image/upload",
			);
			xhr.onload = () => {
				setUploading(false);
				if (xhr.status === 200) {
					const response = JSON.parse(xhr.responseText);
					if (!response.error)
						onFileUpload(response.payload.full_url, file.size, file.name);
					else alert(`Upload failed: ${response.message}`);
				} else alert("Upload failed. Please try again.");
			};
			xhr.onerror = () => {
				setUploading(false);
				alert("Upload failed. Please check your connection and try again.");
			};
			xhr.send(formData);
		},
		[maxSizeMB, onFileUpload],
	);

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) uploadFile(file);
	};

	const requirements = `Allowed: PDF, DOC, DOCX, TXT • Max ${maxSizeMB}MB`;

	return (
		<div className="w-full">
			<input
				type="file"
				ref={fileInputRef}
				onChange={handleFileChange}
				accept={accept}
				className="hidden"
			/>
			<div className="flex items-center gap-2">
				<Button
					type="button"
					// @ts-ignore
					onClick={() => fileInputRef.current?.click()}
					disabled={uploading}
					className="flex w-full items-center justify-center bg-purple-600 text-white hover:bg-purple-700 sm:w-auto"
				>
					<Upload className="mr-2 h-5 w-5" />
					<span>{label}</span>
				</Button>
				{/* Dropdown icon and dropdown in a relative container */}
				<div className="relative">
					<button
						type="button"
						aria-label="Show requirements"
						onClick={() => setShowInfo((v) => !v)}
						className="rounded-full border bg-[#19233c] p-2 transition hover:bg-purple-800"
					>
						<ChevronDown
							className={cn(
								"h-5 w-5 text-white transition-transform",
								showInfo && "rotate-180",
							)}
						/>
					</button>
					{showInfo && (
						<div className="absolute left-1/2 top-full z-20 mt-2 w-max min-w-[220px] -translate-x-1/2 rounded border bg-[#19233c] p-3 text-xs text-white shadow-lg">
							{requirements}
						</div>
					)}
				</div>
			</div>
			{uploading && <Loader2 className="ml-2 h-5 w-5 animate-spin" />}
			{uploadedFiles.length > 0 && (
				<div className="mt-2 flex w-full flex-col items-start gap-2 sm:flex-row sm:items-center">
					<FileIcon className="h-5 w-5" />
					<span className="break-all text-xs text-white">
						{uploadedFiles[0].name}
					</span>
					<Button
						size="icon"
						variant="ghost"
						className="bg-red-600 hover:bg-red-700"
						onClick={() => onFileDelete(uploadedFiles[0].url)}
					>
						<X className="h-4 w-4" />
					</Button>
				</div>
			)}
		</div>
	);
}
