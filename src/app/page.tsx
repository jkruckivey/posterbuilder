import Canvas from '@/components/Canvas';
import Toolbar from '@/components/Toolbar';

export default function Home() {
  return (
    <div className="flex flex-col h-screen">
      <Toolbar />
      <Canvas />
    </div>
  );
}