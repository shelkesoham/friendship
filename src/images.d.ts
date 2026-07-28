declare module "*.jpeg" {
  const src: string;
  export default src;
}

declare module "*.jpg" {
  const src: string;
  export default src;
}

declare module "*.png" {
  const src: string;
  export default src;
}

declare module "canvas-confetti" {
  const confetti: (...args: any[]) => void;
  export default confetti;
}
