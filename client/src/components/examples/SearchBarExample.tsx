import { useState } from "react";
import SearchBar from "../SearchBar";

export default function SearchBarExample() {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="w-[340px] p-4">
      <SearchBar
        value={searchValue}
        onChange={setSearchValue}
        placeholder="Search healthcare jobs..."
        onFilterClick={() => console.log("Filter clicked")}
      />
    </div>
  );
}
