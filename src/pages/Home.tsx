import storeitems from "../data/items.json";
import { StoreItem } from "../component/StoreItem";

export function Home() {
  return (
     <div className="px-4 py-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 ">
        {storeitems.map((item) => (
          <StoreItem key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}
