import Topbar from '../components/nav/Topbar';
import GlassCard from '../components/ui/GlassCard';

export default function Recurring() {
  return (
    <>
      <Topbar />
      <div className="px-4 md:px-6 pb-8">
        <GlassCard><h2 className="text-xl font-semibold">Recurring</h2></GlassCard>
      </div>
    </>
  );
}
