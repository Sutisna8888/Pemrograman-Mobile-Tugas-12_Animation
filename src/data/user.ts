import { ImageSourcePropType } from 'react-native';

const neonTokyoImage = require('../../assets/images/Tokyo.jpg');
const cyberSamuraiImage = require('../../assets/images/samurai.jpg');
const retroSynthImage = require('../../assets/images/retro synth.jpg');
const transformerImage = require('../../assets/images/transformer.jpg');
const ironManImage = require('../../assets/images/iron man.jpg');

export interface UserData {
  id: number;
  title: string;
  image: ImageSourcePropType;
}

export const CARDS: UserData[] = [
  { 
    id: 1, 
    title: 'Neon Tokyo', 
    image: neonTokyoImage 
  },
  { 
    id: 2, 
    title: 'Samurai', 
    image: cyberSamuraiImage 
  },
  { 
    id: 3, 
    title: 'Retro Synth', 
    image: retroSynthImage 
  },
  { 
    id: 4, 
    title: 'Transformer', 
    image: transformerImage 
  },
  { 
    id: 5, 
    title: 'Iron Man', 
    image: ironManImage 
  },
];