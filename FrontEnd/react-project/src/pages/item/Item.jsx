import { FormItem } from "../../components/item/FormItem";
import { ListItem } from "../../components/item/ListItem";

export function Item() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
        <FormItem />
        <ListItem />
      </div>
    </div>
  )
}
