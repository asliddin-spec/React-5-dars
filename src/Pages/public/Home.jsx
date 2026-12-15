import { Zap, Shield, Settings } from "lucide-react";
import hero from "../../assets/hero.jpg";

const features = [[Zap, "Fast"], [Shield, "Secure"], [Settings, "Easy to Use"]];

export default function Home() {
  return (
    <section className="container home">
      <img src={hero} alt="" />
      <div className="grid">{features.map(([Icon, title]) => (
        <div className="card feature" key={title}><i><Icon size={24} /></i><h3>{title}</h3></div>
      ))}</div>
    </section>
  );
}