"use client";

import { ArrowLeft, Search, X } from "lucide-react";

type SearchOverlayProps = {
  onClose: () => void;
};

const SearchOverlay = ({ onClose }: SearchOverlayProps) => {
  return (
    <div className="fixed inset-0 z-50 bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-4 border-b p-6">

        <button onClick={onClose}>
          <ArrowLeft />
        </button>

        <div className="flex flex-1 items-center rounded-full border px-5 py-3">

          <input
            autoFocus
            placeholder="Bạn đang tìm sản phẩm gì?"
            className="flex-1 outline-none"
          />

          <Search className="text-gray-500" />

        </div>

        <button onClick={onClose}>
          <X />
        </button>

      </div>
    </div>
  );
};

export default SearchOverlay;