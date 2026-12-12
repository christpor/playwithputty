/** A floating collaborator shown in the hero and demo cards. */
export interface Persona {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  name: string;
}

/** A core-feature card entry. */
export interface Feature {
  id: string;
  title: string;
  description: string;
  accent: string;
}
