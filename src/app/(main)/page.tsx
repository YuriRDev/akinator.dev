import Game from "../components/game";

export default function Home() {
  return (
    <div className="font-sans flex items-center h-full justify-center min-h-screen">
      <div className="w-full bg-white/35 p-6 flex items-center justify-center">
        <Game />
      </div>
    </div>
  );
}
