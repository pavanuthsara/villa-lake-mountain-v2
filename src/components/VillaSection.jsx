import VillaCard from "./villa/VillaCard";
import { entire, ground, upper } from "../data/villas";

const VillaSection = () => (
  <section id="villas" className="border-t border-line bg-surface py-section">
    <div className="container-page">
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-12">
        <h2 className="text-title">One house, three ways to stay</h2>
        <p className="max-w-[48ch] text-lead text-muted lg:self-end">
          Book the floor that fits your group, or take both and have the garden and the lake to
          yourselves.
        </p>
      </div>
      <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-16">
        <VillaCard villa={upper} />
        <VillaCard villa={ground} />
        <div className="md:col-span-2">
          <VillaCard villa={entire} wide />
        </div>
      </div>
    </div>
  </section>
);

export default VillaSection;
