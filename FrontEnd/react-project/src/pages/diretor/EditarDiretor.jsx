import { FormDiretor } from "../../components/diretor/FormDiretor";

export function EditarDiretor(){
  return(
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <FormDiretor />
      </div>
    </div>
  )
}