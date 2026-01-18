import { LatticeNode } from '../types';

const STORAGE_KEY = 'Lattice';

export const getLattice = (): LatticeNode[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Lattice corrupted', e);
    return [];
  }
};

export const anchorNode = (content: string): LatticeNode | null => {
  const cleanContent = content.trim();
  if (!cleanContent) return null;

  const currentLattice = getLattice();
  
  // Deduplicate based on content
  if (currentLattice.some(node => node.data === cleanContent)) {
    return null;
  }

  // The prompt's specific hash algorithm
  const hash = btoa(encodeURIComponent(cleanContent)).slice(0, 16);
  
  const newNode: LatticeNode = {
    t: new Date().toISOString(),
    data: cleanContent,
    h: hash
  };

  const newLattice = [...currentLattice, newNode];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newLattice));
  return newNode;
};

export const purgeLattice = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const extractLattice = () => {
  const data = getLattice();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `substrate-extraction-${new Date().toISOString()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
