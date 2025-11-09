import { FormTitle } from "../../components/titulo/FormTitle";
import { ListTitle } from "../../components/titulo/ListTitle";

export function Title() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
        <FormTitle />
        <ListTitle />
      </div>
    </div>
  )
}