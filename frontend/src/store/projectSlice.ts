import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Project, ProjectStatus } from '../types/project';

interface ProjectState {
  projects: Project[];
}

const initialState: ProjectState = {
  projects: [
    { id: '1', title: 'Modern Bookshelf', description: 'Minimalist oak wood bookshelf', status: 'done', materials: [{ id: 'm1', name: 'Oak Wood', cost: 120 }], imageUrl: 'https://images.unsplash.com/photo-1594620302200-9a084c7a6e12' }
  ]
};

const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    addProject: (state, action: PayloadAction<Project>) => { state.projects.push(action.payload); },
    updateStatus: (state, action: PayloadAction<{ id: string; status: ProjectStatus }>) => {
      const p = state.projects.find(p => p.id === action.payload.id);
      if (p) p.status = action.payload.status;
    }
  }
});

export const { addProject, updateStatus } = projectSlice.actions;
export default projectSlice.reducer;