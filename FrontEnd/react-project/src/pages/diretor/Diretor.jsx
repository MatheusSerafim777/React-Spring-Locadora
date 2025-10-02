import { FormDiretor } from "../../components/diretor/FormDiretor";
import { ListDiretor } from "../../components/diretor/ListDiretor";

export function Diretor() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="mx-auto max-w-5xl px-4 py-8 space-y-8">
        <FormDiretor />
        <ListDiretor />
      </div>
    </div>
  )
}