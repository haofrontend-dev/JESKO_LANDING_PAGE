import CanvasScroll from "../../components/CanvasScroll";
import Globe from "../../components/Globe";
import Interiors from "../../components/Interiors";

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
      <CanvasScroll />
      <Interiors />
      <Globe />
    </main>
  );
}
