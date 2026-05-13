import Topbar from '../components/nav/Topbar';
import GlassCard from '../components/ui/GlassCard';

export default function Dashboard() {
  return (
    <>
      <Topbar />
      <div className="px-4 md:px-6 pb-8">
        <GlassCard><h2 className="text-xl font-semibold">Dashboard</h2></GlassCard>
      </div>
    </>
  );
}
