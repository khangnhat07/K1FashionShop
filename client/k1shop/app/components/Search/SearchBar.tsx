import { Search } from "lucide-react";

type SearchBarProps = {
  onOpen: () => void;
};

const SearchBar = ({ onOpen }: SearchBarProps) => {
  return (
    <button
      onClick={onOpen}
      className="
      flex
      h-12
      w-full
      items-center
      rounded-full
      border
      border-gray-300
      bg-white
      px-5
      shadow-sm
      transition
      hover:shadow-md
      "
    >
      <span className="flex-1 text-left text-gray-400">
        Bạn đang tìm sản phẩm gì?
      </span>

      <Search
        size={22}
        className="text-gray-500"
      />
    </button>
  );
};

export default SearchBar;