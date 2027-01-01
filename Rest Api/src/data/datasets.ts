import { loadJson } from './loader';

type Dataset = {
  count: number;
  updated: string;
  source: string;
  license: string;
  asOf?: string;
};

export const datasets = loadJson<Record<string, Dataset>>('datasets.json', 'datasets.json', 'DATASET_MANIFEST');
export const nonstop = loadJson<{
  asOf: string;
  data: { from: string; to: string; distance_km: number }[];
}>('Routes/nonstop.json', 'nonstop.json', 'NONSTOP_DATA');
