"use client";

export default function TrashContent() {
  const trashedItems = [
    { name: "Old Project", type: "Folder", size: "2.5 GB", deletedDate: "Yesterday" },
    { name: "Screenshot 2024.png", type: "PNG Image", size: "1.2 MB", deletedDate: "Yesterday" },
    { name: "Draft.docx", type: "Document", size: "45 KB", deletedDate: "2 days ago" },
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">Trash</h1>
        <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm font-medium">
          Empty Trash
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {trashedItems.length > 0 ? (
          <div className="bg-white rounded-xl overflow-hidden border border-gray-200">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b border-gray-200 bg-gray-50">
                  <th className="p-4 font-semibold">Name</th>
                  <th className="p-4 font-semibold">Kind</th>
                  <th className="p-4 font-semibold">Size</th>
                  <th className="p-4 font-semibold">Date Deleted</th>
                  <th className="p-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {trashedItems.map((item, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                  >
                    <td className="p-4 flex items-center gap-3">
                      <span className="text-2xl">🗑️</span>
                      <span className="font-medium">{item.name}</span>
                    </td>
                    <td className="p-4 text-gray-600">{item.type}</td>
                    <td className="p-4 text-gray-600">{item.size}</td>
                    <td className="p-4 text-gray-600">{item.deletedDate}</td>
                    <td className="p-4">
                      <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
                        Restore
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-8xl mb-4">🗑️</div>
              <div className="text-xl font-semibold text-gray-600 mb-2">Trash is Empty</div>
              <div className="text-sm text-gray-500">Items you delete will appear here</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
