import Image from "next/image";

const MQ1 = ["lake-sunset", "dune-sitting", "safari-camp-tents", "wooden-boat", "camel-ride", "food-cooking", "safari-jeep", "fisherman", "quad-bike", "safari-dining", "salt-pan-group", "safari-sunset"];
const MQ2 = [...MQ1].reverse().map((_, i) => MQ1[(i * 5 + 3) % MQ1.length]);

function Row({ list, rev }: { list: string[]; rev?: boolean }) {
  return (
    <div className={`mq ${rev ? "rev" : ""}`} aria-hidden="true">
      <div className="track">
        {[...list, ...list].map((n, i) => (
          <div className="m" key={i}><Image src={`/images/${n}.jpg`} alt="" fill sizes="230px" className="object-cover" /></div>
        ))}
      </div>
    </div>
  );
}

// Two slow photo strips that drift in opposite directions.
export default function Marquees() {
  return (<><Row list={MQ1} /><Row list={MQ2} rev /></>);
}
