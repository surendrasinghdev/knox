import { Bath, BrickWall, ClipboardList, CloudRain, CookingPot, DoorOpen, Droplets, Fence, Grid3x3, Hammer, Layers, PaintRoller, Rows3, SprayCan, Umbrella, Wrench, type LucideIcon } from "lucide-react";

export const serviceIcons: Record<string, LucideIcon> = {
  kitchen: CookingPot, bathroom: Bath, flooring: Layers, tiling: Grid3x3, carpentry: Hammer, drywall: BrickWall, plumbing: Droplets, "windows-doors": DoorOpen,
  deck: Rows3, "patio-cover": Umbrella, painting: PaintRoller, fencing: Fence, "power-washing": SprayCan, gutters: CloudRain, repairs: Wrench, "odd-jobs": ClipboardList,
};
