import { FormLocacao } from "../../components/locacao/FormLocacao";
import { ListLocacao } from "../../components/locacao/ListLocacao";

export function Locacao() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
        <FormLocacao />
        <ListLocacao />
      </div>
    </div>
  )
}
