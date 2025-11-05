import storeitems from "../data/items.json";
import { StoreItem } from "../component/StoreItem";

export function Home() {
  return (
     <div className="px-4 py-2">
      <div className="flex justify-center">
      <p className="w-fit p-1 mb-3 border-2 border-gray-400 flex bg-gray-100 justify-center items-center"> Home Page</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 ">
        {storeitems.map((item) => (
          <StoreItem key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}
