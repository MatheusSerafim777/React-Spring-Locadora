import { FormAtor } from "../../components/ator/FormAtor";
import { ListAtor } from "../../components/ator/ListAtor";

export function Ator() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="mx-auto max-w-5xl px-4 py-8 space-y-8">
        <FormAtor />
        <ListAtor />
      </div>
    </div>
  )
}