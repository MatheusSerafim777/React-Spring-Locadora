import { FormClasse } from "../../components/classe/FormClasse";
import { ListClasse } from "../../components/classe/ListClasse";

export function Classe() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="mx-auto max-w-5xl px-4 py-8 space-y-8">
        <FormClasse />
        <ListClasse />
      </div>
    </div>
  )
}