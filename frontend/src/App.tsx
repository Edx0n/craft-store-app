import { useAppSelector } from './store/hooks';
import { ProjectCard } from './components/ProjectCard';

export default function App() {
  const projects = useAppSelector(state => state.projects.projects);
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <header className="max-w-5xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900">Craft Store</h1>
        <p className="text-slate-600">Track your DIY projects from idea to reality.</p>
      </header>
      <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map(p => <ProjectCard key={p.id} project={p} />)}
      </main>
    </div>
  );
}