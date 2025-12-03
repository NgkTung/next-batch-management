import { Card } from "@/components/ui/card";

export default function Dashboard() {
  return (
    <div className="grid grid-cols-4 gap-4">
      <Card className="p-4">
        <h2 className="text-lg font-semibold">Batches Received Today</h2>
        <p className="text-3xl mt-2">42</p>
      </Card>

      <Card className="p-4">
        <h2 className="text-lg font-semibold">QC Fail Rate</h2>
        <p className="text-3xl mt-2">8%</p>
      </Card>

      <Card className="p-4">
        <h2 className="text-lg font-semibold">Available Inventory</h2>
        <p className="text-3xl mt-2">32,100 kg</p>
      </Card>

      <Card className="p-4">
        <h2 className="text-lg font-semibold">Pending Shipments</h2>
        <p className="text-3xl mt-2">12</p>
      </Card>
    </div>
  );
}
