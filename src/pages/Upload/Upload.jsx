import { useState, useRef } from "react";

export default function Upload() {
  const [files, setFiles] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]); // ✅ جديد
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");
  const fileInputRef = useRef(null);
  const showToastMessage = (message, type = "success") => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const validateFiles = (selectedFiles) => {
    const maxSize = 5 * 1024 * 1024;
    for (let file of selectedFiles) {
      if (file.size > maxSize) {
        showToastMessage("File size must be less than 5MB", "error");
        return false;
      }
    }
    return true;
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (!selectedFiles.length) return;
    if (!validateFiles(selectedFiles)) return;

    setFiles((prev) => [...prev, ...selectedFiles]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    if (!droppedFiles.length) return;
    if (!validateFiles(droppedFiles)) return;

    setFiles((prev) => [...prev, ...droppedFiles]);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (!files.length) {
      showToastMessage("Please select files first", "error");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files[]", file);
    });

    try {
      const res = await fetch("https://httpbin.org/post", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error();

      
      setUploadedFiles((prev) => [
        ...prev,
        ...files.map((f) => f.name),
      ]);

      showToastMessage("Files uploaded successfully", "success");
      setFiles([]);
    } catch {
      showToastMessage("Upload failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        File Upload
      </h1>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow p-6 space-y-6 border border-gray-200 dark:border-slate-700">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current.click()}
          className={`border-2 rounded-lg p-8 text-center cursor-pointer transition
            ${
              isDragging
                ? "border-cyan-500 bg-cyan-50 dark:bg-cyan-900/30"
                : "border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-800"
            }`}>
          <p className="text-sm text-gray-700 dark:text-white">
            Drag & drop files, or click to select
          </p>
        </div>

        <input ref={fileInputRef} type="file" multiple
          onChange={handleFileChange}
          className="hidden"/>

        {files.map((file, index) => (
          <div
            key={index}
            className="border border-gray-300 dark:border-slate-600 rounded-lg p-4 space-y-3 bg-gray-50 dark:bg-slate-800 text-gray-800 dark:text-white">
            <p className="text-sm">
              <strong>Name:</strong> {file.name}
            </p>
            <p className="text-sm">
              <strong>Type:</strong> {file.type || "Unknown"}
            </p>
            <p className="text-sm">
              <strong>Size:</strong>{" "}
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>

            {files.length === 1 && (
              <>
                {file.type.startsWith("image/") ? (
                  <img src={URL.createObjectURL(file)} alt="preview"
                    className="max-h-64 rounded-lg border"/>
                ) : (
                  <iframe src={URL.createObjectURL(file)}
                    title="preview"
                    className="w-full h-64 rounded-lg border" />
                )}
              </>
            )}

            <div className="flex items-center gap-4">
              {files.length > 1 && !file.type.startsWith("image/") && (
                <a href={URL.createObjectURL(file)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-600 dark:text-cyan-400 hover:underline text-sm">
                  Open / Preview File
                </a>
              )}

              <button onClick={() => removeFile(index)}
                className="px-3 py-1.5 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600">
                Remove File
              </button>
            </div>
          </div>
        ))}

        <button onClick={handleUpload} disabled={loading}
          className="px-6 py-2 rounded-lg bg-cyan-600 text-white
                     hover:bg-cyan-700 disabled:opacity-50 transition" >
          {loading ? "Uploading..." : "Upload"}
        </button>
      </div>

     
      {uploadedFiles.length > 0 && (
        <div className="mt-6 bg-green-50 dark:bg-green-900/30
                        border border-green-300 dark:border-green-700 rounded-lg p-4">
          <p className="font-semibold text-green-700 dark:text-white mb-2">
            Uploaded files
          </p>
          <ul className="list-disc pl-5 text-sm text-green-700 dark:text-slate-200">
            {uploadedFiles.map((name, i) => (
              <li key={i}>{name}</li>
            ))}
          </ul>
        </div>
      )}

      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50">
          <div
            className={`px-6 py-3 rounded-lg shadow-lg text-white text-sm
              ${toastType === "success" ? "bg-green-600" : "bg-red-600"}`}>
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  );
}
