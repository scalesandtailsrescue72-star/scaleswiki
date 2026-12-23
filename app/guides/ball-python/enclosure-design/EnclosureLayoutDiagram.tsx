export default function EnclosureLayoutDiagram() {
  return (
    <figure className="mt-6 rounded-2xl border border-white/15 bg-[#101B15] p-4 sm:p-6">
      <p className="mb-4 text-sm font-semibold text-gray-300">Example layout, viewed from above</p>
      <div className="grid grid-cols-2 gap-2 rounded-xl border-2 border-white/30 p-2 sm:gap-4 sm:p-4">
        <div className="space-y-3 rounded-lg border border-amber-300/30 bg-amber-950/30 p-3 sm:p-4">
          <p className="font-semibold text-amber-200">Warm side</p>
          <p className="rounded-md border border-amber-200/30 p-2 text-sm text-gray-200">Snug warm hide</p>
          <p className="text-sm text-gray-300">Thermostat-controlled heater above</p>
        </div>
        <div className="space-y-3 rounded-lg border border-sky-300/30 bg-sky-950/30 p-3 sm:p-4">
          <p className="font-semibold text-sky-200">Cool side</p>
          <p className="rounded-md border border-sky-200/30 p-2 text-sm text-gray-200">Snug cool hide</p>
          <p className="text-sm text-gray-300">Stable water bowl</p>
        </div>
        <p className="col-span-2 rounded-lg border border-green-300/25 bg-green-950/30 p-3 text-sm text-green-100">
          Secure branches and cover between the hides. Keep a clear route between both ends.
        </p>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-gray-300">
        Check temperatures at both ends with independent thermometers. This sketch shows where equipment and furnishings can go.
      </figcaption>
    </figure>
  );
}
