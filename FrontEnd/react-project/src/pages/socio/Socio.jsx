import { FormSocio } from "../../components/socio/FormSocio";
import { ListSocio } from "../../components/socio/ListSocio";

export function Socio() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
        <FormSocio />
        <ListSocio />
      </div>
    </div>
  )
}
