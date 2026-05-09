import React from 'react';
import { Project } from '../types/project';
import { useAppDispatch } from '../store/hooks';
import { updateStatus } from '../store/projectSlice';

export const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const dispatch = useAppDispatch();
  const totalCost = project.materials.reduce((acc, m) => acc + m.cost, 0);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-100">
      <img src={project.imageUrl} alt={project.title} className="h-48 w-full object-cover" />
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-800">{project.title}</h3>
        <p className="text-sm text-slate-500 mt-1">{project.description}</p>
        <div className="mt-4 flex justify-between items-center">
          <span className="text-xs font-semibold px-2 py-1 bg-slate-100 rounded">${totalCost}</span>
          <select 
            value={project.status} 
            onChange={(e) => dispatch(updateStatus({ id: project.id, status: e.target.value as any }))}
            className="text-xs border rounded p-1"
          >
            <option value="planned">Planned</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
      </div>
    </div>
  );
};