import prisma from "@/lib/prisma";

export default async function Suppliers() {
  const suppliers = await prisma.supplier.findMany();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center -mt-16 text-[#333333]">
      <h1 className="text-4xl font-bold mb-8">Suppliers</h1>
      <ul className="max-w-2xl space-y-4">
        {suppliers.map((supply) => (
          <li key={supply.Supplier_ID}>
            <span className="font-semibold">{supply.Supplier_Name}</span>
            <span className="text-sm text-gray-600 ml-2">{supply.Address}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
