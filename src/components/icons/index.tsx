
import React from "react";
import { 
  Map, 
  Train, 
  Mountain, 
  Coffee, 
  Pizza, 
  Watch, 
  Flag, 
  Landmark
} from "lucide-react";

// Define a shared type for icon components
type IconProps = React.ComponentProps<'svg'>;

// Swiss Map Icon
export const SwissMap: React.FC<IconProps> = (props) => {
  return <Map {...props} />;
};

// Swiss Train Icon
export const SwissTrain: React.FC<IconProps> = (props) => {
  return <Train {...props} />;
};

// Swiss Alps Icon
export const SwissAlps: React.FC<IconProps> = (props) => {
  return <Mountain {...props} />;
};

// Swiss Chocolate Icon
export const SwissChocolate: React.FC<IconProps> = (props) => {
  return <Coffee {...props} />;
};

// Swiss Cheese Icon (using Pizza icon instead as Cheese is not available)
export const SwissCheese: React.FC<IconProps> = (props) => {
  return <Pizza {...props} />;
};

// Swiss Watch Icon
export const SwissWatch: React.FC<IconProps> = (props) => {
  return <Watch {...props} />;
};

// Swiss Flag Icon
export const SwissFlag: React.FC<IconProps> = (props) => {
  return <Flag {...props} />;
};

// Export all icons from lucide-react in case they're needed elsewhere
export { 
  Map, 
  Train, 
  Mountain, 
  Coffee, 
  Pizza, 
  Watch, 
  Flag,
  Landmark
};
