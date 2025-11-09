import { FormDependente } from "../../components/dependente/FormDependente";
import { ListDependente } from "../../components/dependente/ListDependente";

export function Dependente() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
        <FormDependente />
        <ListDependente />
      </div>
    </div>
  )
}
