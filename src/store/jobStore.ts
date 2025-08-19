import { create } from 'zustand';
import { Job, JobOffer } from '../types';

interface JobState {
  jobs: Job[];
  myJobs: Job[];
  offers: JobOffer[];
  setJobs: (jobs: Job[]) => void;
  setMyJobs: (jobs: Job[]) => void;
  addJob: (job: Job) => void;
  updateJob: (id: string, updates: Partial<Job>) => void;
  setOffers: (offers: JobOffer[]) => void;
  addOffer: (offer: JobOffer) => void;
}

export const useJobStore = create<JobState>((set) => ({
  jobs: [],
  myJobs: [],
  offers: [],
  setJobs: (jobs) => set({ jobs }),
  setMyJobs: (jobs) => set({ myJobs: jobs }),
  addJob: (job) => set((state) => ({ jobs: [job, ...state.jobs] })),
  updateJob: (id, updates) =>
    set((state) => ({
      jobs: state.jobs.map((job) => (job.id === id ? { ...job, ...updates } : job)),
      myJobs: state.myJobs.map((job) => (job.id === id ? { ...job, ...updates } : job)),
    })),
  setOffers: (offers) => set({ offers }),
  addOffer: (offer) => set((state) => ({ offers: [offer, ...state.offers] })),
}));