import React, { useState, useMemo, useRef } from "react";
import {
  FileText,
  Image as ImageIcon,
  Upload,
  Plus,
  Search,
  Filter,
  ChevronDown,
  Download,
  Trash2,
  Eye,
  X,
  FolderOpen,
  File,
  FileSpreadsheet,
  Presentation,
  Calendar,
  Users,
  CloudUpload,
  CheckCircle2,
  HardDrive,
  BookOpen,
} from "lucide-react";

/* ---------------- MOCK DATA ---------------- */
const initialDocuments = [
  {
    id: 1,
    name: "Mathematics Chapter 5 Notes.pdf",
    type: "pdf",
    size: "2.4 MB",
    category: "Study Material",
    className: "Class 10 - A",
    subject: "Mathematics",
    uploadedAt: "2026-01-08",
    uploadedBy: "Mrs. Sharma",
    url: "#",
  },
  {
    id: 2,
    name: "Science Lab Manual.pdf",
    type: "pdf",
    size: "5.1 MB",
    category: "Lab Manual",
    className: "Class 10 - A",
    subject: "Science",
    uploadedAt: "2026-01-05",
    uploadedBy: "Mrs. Sharma",
    url: "#",
  },
  {
    id: 3,
    name: "History Timeline Chart.png",
    type: "image",
    size: "1.2 MB",
    category: "Reference",
    className: "Class 9 - B",
    subject: "History",
    uploadedAt: "2026-01-03",
    uploadedBy: "Mr. Verma",
    url: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800",
  },
  {
    id: 4,
    name: "English Grammar Worksheet.docx",
    type: "doc",
    size: "340 KB",
    category: "Worksheet",
    className: "Class 10 - A",
    subject: "English",
    uploadedAt: "2025-12-28",
    uploadedBy: "Ms. Patel",
    url: "#",
  },
  {
    id: 5,
    name: "Annual Exam Timetable.xlsx",
    type: "sheet",
    size: "120 KB",
    category: "Timetable",
    className: "All Classes",
    subject: "General",
    uploadedAt: "2025-12-20",
    uploadedBy: "Principal",
    url: "#",
  },
  {
    id: 6,
    name: "Physics Practical Guide.pptx",
    type: "ppt",
    size: "8.7 MB",
    category: "Study Material",
    className: "Class 12 - A",
    subject: "Physics",
    uploadedAt: "2025-12-15",
    uploadedBy: "Mr. Verma",
    url: "#",
  },
];

const typeConfig = {
  pdf: { icon: FileText, color: "bg-red-50 text-red-600", label: "PDF" },
  image: { icon: ImageIcon, color: "bg-blue-50 text-blue-600", label: "Image" },
  doc: { icon: File, color: "bg-indigo-50 text-indigo-600", label: "DOC" },
  sheet: {
    icon: FileSpreadsheet,
    color: "bg-emerald-50 text-emerald-600",
    label: "XLSX",
  },
  ppt: {
    icon: Presentation,
    color: "bg-orange-50 text-orange-600",
    label: "PPT",
  },
};

const categoryStyles = {
  "Study Material": "bg-orange-50 text-[#C85A0A] border-orange-200",
  "Lab Manual": "bg-purple-50 text-purple-700 border-purple-200",
  Reference: "bg-blue-50 text-blue-700 border-blue-200",
  Worksheet: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Timetable: "bg-amber-50 text-amber-700 border-amber-200",
};

/* ---------------- COMPONENT ---------------- */
const Documents = () => {
  const [documents, setDocuments] = useState(initialDocuments);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const [uploadForm, setUploadForm] = useState({
    name: "",
    category: "Study Material",
    className: "Class 10 - A",
    subject: "",
    file: null,
  });

  /* ---- filtered docs ---- */
  const filtered = useMemo(() => {
    return documents.filter((d) => {
      const matchSearch =
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.subject.toLowerCase().includes(search.toLowerCase()) ||
        d.className.toLowerCase().includes(search.toLowerCase());
      const matchType = typeFilter === "All" || d.type === typeFilter;
      const matchCat =
        categoryFilter === "All" || d.category === categoryFilter;
      return matchSearch && matchType && matchCat;
    });
  }, [documents, search, typeFilter, categoryFilter]);

  /* ---- stats ---- */
  const stats = useMemo(() => {
    return {
      total: documents.length,
      pdfs: documents.filter((d) => d.type === "pdf").length,
      images: documents.filter((d) => d.type === "image").length,
      storage: "17.8 MB",
    };
  }, [documents]);

  /* ---- helpers ---- */
  const getFileType = (fileName) => {
    const ext = fileName.split(".").pop().toLowerCase();
    if (ext === "pdf") return "pdf";
    if (["png", "jpg", "jpeg", "gif", "webp"].includes(ext)) return "image";
    if (["doc", "docx"].includes(ext)) return "doc";
    if (["xls", "xlsx", "csv"].includes(ext)) return "sheet";
    if (["ppt", "pptx"].includes(ext)) return "ppt";
    return "doc";
  };

  const formatSize = (bytes) => {
    if (!bytes) return "0 KB";
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(0)} KB`;
    return `${(kb / 1024).toFixed(1)} MB`;
  };

  /* ---- handlers ---- */
  const handleFileSelect = (file) => {
    if (!file) return;
    setUploadForm((prev) => ({
      ...prev,
      file,
      name: prev.name || file.name.replace(/\.[^/.]+$/, ""),
    }));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!uploadForm.file) return;

    const type = getFileType(uploadForm.file.name);
    const newDoc = {
      id: Date.now(),
      name: uploadForm.file.name,
      type,
      size: formatSize(uploadForm.file.size),
      category: uploadForm.category,
      className: uploadForm.className,
      subject: uploadForm.subject || "General",
      uploadedAt: new Date().toISOString().split("T")[0],
      uploadedBy: "Mrs. Sharma",
      url:
        type === "image"
          ? URL.createObjectURL(uploadForm.file)
          : "#",
    };

    setDocuments((prev) => [newDoc, ...prev]);
    setUploadForm({
      name: "",
      category: "Study Material",
      className: "Class 10 - A",
      subject: "",
      file: null,
    });
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  const handleDownload = (doc) => {
    if (doc.url && doc.url !== "#") {
      const a = document.createElement("a");
      a.href = doc.url;
      a.download = doc.name;
      a.click();
    } else {
      alert(`Demo: downloading "${doc.name}"`);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FFF7ED] px-4 py-6 font-sans sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* ---------- HEADER ---------- */}
        <header className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#D9660D]">
              <FolderOpen size={16} />
              Teacher Panel
            </div>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              Documents &amp; Resources
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Upload PDFs, images and study material for your students.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#E87518] px-5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#C85A0A] active:scale-[0.98]"
          >
            <Upload size={18} />
            Upload Document
          </button>
        </header>

        {/* ---------- STAT CARDS ---------- */}
        <div className="mb-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Total Files", value: stats.total, icon: FolderOpen, tint: "bg-orange-50 text-orange-600" },
            { label: "PDFs", value: stats.pdfs, icon: FileText, tint: "bg-red-50 text-red-600" },
            { label: "Images", value: stats.images, icon: ImageIcon, tint: "bg-blue-50 text-blue-600" },
            { label: "Storage Used", value: stats.storage, icon: HardDrive, tint: "bg-emerald-50 text-emerald-600" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
            >
              <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl ${s.tint}`}>
                <s.icon size={20} />
              </div>
              <p className="text-xs font-medium text-gray-500">{s.label}</p>
              <p className="mt-0.5 text-xl font-extrabold text-gray-900 sm:text-2xl">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* ---------- FILTERS ---------- */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex h-11 flex-1 items-center gap-2.5 rounded-xl border border-orange-100 bg-white px-4 focus-within:border-[#E87518] focus-within:ring-2 focus-within:ring-[#E87518]/10">
            <Search size={18} className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by file name, subject or class..."
              className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />
          </div>

          <div className="relative">
            <Filter
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="h-11 w-full appearance-none rounded-xl border border-orange-100 bg-white pl-9 pr-9 text-sm font-medium text-gray-700 outline-none focus:border-[#E87518] sm:w-40"
            >
              <option value="All">All Types</option>
              <option value="pdf">PDF</option>
              <option value="image">Image</option>
              <option value="doc">Document</option>
              <option value="sheet">Spreadsheet</option>
              <option value="ppt">Presentation</option>
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>

          <div className="relative">
            <Filter
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-11 w-full appearance-none rounded-xl border border-orange-100 bg-white pl-9 pr-9 text-sm font-medium text-gray-700 outline-none focus:border-[#E87518] sm:w-48"
            >
              <option value="All">All Categories</option>
              <option>Study Material</option>
              <option>Lab Manual</option>
              <option>Reference</option>
              <option>Worksheet</option>
              <option>Timetable</option>
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        </div>

        {/* ---------- DOCUMENT GRID ---------- */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-orange-200 bg-white/60 py-16 text-center">
            <FolderOpen size={40} className="text-orange-200" />
            <p className="mt-3 text-sm font-medium text-gray-500">
              No documents found. Upload your first resource.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((doc) => {
              const cfg = typeConfig[doc.type] || typeConfig.doc;
              const Icon = cfg.icon;

              return (
                <div
                  key={doc.id}
                  className="group rounded-2xl border border-orange-100 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* top row */}
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${cfg.color}`}>
                      <Icon size={24} />
                    </div>

                    <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <button
                        onClick={() => setPreviewDoc(doc)}
                        className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-orange-50 hover:text-[#E87518]"
                        aria-label="Preview"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        onClick={() => handleDownload(doc)}
                        className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-orange-50 hover:text-[#E87518]"
                        aria-label="Download"
                      >
                        <Download size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
                        aria-label="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  {/* image preview or icon area */}
                  {doc.type === "image" && doc.url !== "#" && (
                    <div className="mb-3 h-32 w-full overflow-hidden rounded-xl bg-gray-100">
                      <img
                        src={doc.url}
                        alt={doc.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  {/* name */}
                  <h3 className="truncate text-sm font-bold text-gray-900" title={doc.name}>
                    {doc.name}
                  </h3>

                  {/* badges */}
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                        categoryStyles[doc.category] ||
                        "bg-gray-50 text-gray-600 border-gray-200"
                      }`}
                    >
                      {doc.category}
                    </span>
                    <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-[10px] font-semibold text-gray-600">
                      {cfg.label}
                    </span>
                  </div>

                  {/* meta */}
                  <div className="mt-3 space-y-1.5 border-t border-gray-100 pt-3 text-xs text-gray-500">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen size={12} />
                        {doc.subject}
                      </span>
                      <span className="font-semibold text-gray-600">{doc.size}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={12} />
                        {doc.className}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={12} />
                        {doc.uploadedAt}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ---------- UPLOAD MODAL ---------- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Upload Document</h3>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              {/* drag & drop */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-all ${
                  dragActive
                    ? "border-[#E87518] bg-orange-50"
                    : "border-orange-200 bg-orange-50/40 hover:border-[#E87518] hover:bg-orange-50"
                }`}
              >
                <CloudUpload size={36} className="text-[#E87518]" />
                <p className="mt-2 text-sm font-semibold text-gray-700">
                  {uploadForm.file
                    ? uploadForm.file.name
                    : "Drag & drop or click to browse"}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  PDF, PNG, JPG, DOCX, XLSX, PPTX — up to 25 MB
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.gif,.webp,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv"
                  onChange={(e) => handleFileSelect(e.target.files?.[0])}
                  className="hidden"
                />
              </div>

              {uploadForm.file && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm text-emerald-700">
                  <CheckCircle2 size={16} />
                  <span className="truncate">{uploadForm.file.name}</span>
                  <span className="ml-auto shrink-0 text-xs font-semibold">
                    {formatSize(uploadForm.file.size)}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Category
                  </label>
                  <select
                    value={uploadForm.category}
                    onChange={(e) =>
                      setUploadForm({ ...uploadForm, category: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#E87518]"
                  >
                    <option>Study Material</option>
                    <option>Lab Manual</option>
                    <option>Reference</option>
                    <option>Worksheet</option>
                    <option>Timetable</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Class
                  </label>
                  <select
                    value={uploadForm.className}
                    onChange={(e) =>
                      setUploadForm({ ...uploadForm, className: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#E87518]"
                  >
                    <option>Class 10 - A</option>
                    <option>Class 10 - B</option>
                    <option>Class 9 - A</option>
                    <option>Class 9 - B</option>
                    <option>Class 12 - A</option>
                    <option>All Classes</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Subject
                </label>
                <input
                  value={uploadForm.subject}
                  onChange={(e) =>
                    setUploadForm({ ...uploadForm, subject: e.target.value })
                  }
                  placeholder="e.g. Mathematics"
                  className="h-11 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none focus:border-[#E87518] focus:ring-2 focus:ring-[#E87518]/10"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="h-11 flex-1 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!uploadForm.file}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#E87518] text-sm font-bold text-white transition-all hover:bg-[#C85A0A] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Upload size={16} />
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------- PREVIEW MODAL ---------- */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div className="min-w-0">
                <h3 className="truncate text-base font-bold text-gray-900">
                  {previewDoc.name}
                </h3>
                <p className="text-xs text-gray-500">
                  {previewDoc.subject} • {previewDoc.className} • {previewDoc.size}
                </p>
              </div>
              <button
                onClick={() => setPreviewDoc(null)}
                className="shrink-0 rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-auto bg-gray-50 p-4">
              {previewDoc.type === "image" && previewDoc.url !== "#" ? (
                <img
                  src={previewDoc.url}
                  alt={previewDoc.name}
                  className="mx-auto max-h-full rounded-xl object-contain"
                />
              ) : previewDoc.type === "pdf" && previewDoc.url !== "#" ? (
                <iframe
                  src={previewDoc.url}
                  title={previewDoc.name}
                  className="h-[60vh] w-full rounded-xl"
                />
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <FileText size={48} className="text-orange-200" />
                  <p className="mt-3 text-sm font-medium text-gray-500">
                    Preview not available for this file type.
                  </p>
                  <button
                    onClick={() => handleDownload(previewDoc)}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#E87518] px-4 py-2 text-sm font-semibold text-white hover:bg-[#C85A0A]"
                  >
                    <Download size={16} />
                    Download
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 px-5 py-3">
              <span className="text-xs text-gray-400">
                Uploaded by {previewDoc.uploadedBy} on {previewDoc.uploadedAt}
              </span>
              <button
                onClick={() => handleDownload(previewDoc)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-semibold text-[#C85A0A] transition-colors hover:bg-orange-100"
              >
                <Download size={14} />
                Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Documents;