import React from 'react';
import { ScrollView } from 'react-native';
import PortfolioItem from './PortfolioItem';

export default function PortfolioList() {
  const projects = [
    {
      id: 1,
      title: 'Resident Evil VR Experience',
      description: 'Immerse yourself in a tense and atmospheric VR experience set within Resident Evil. The player remain seated while the environment and events unfold around them, creating a fully interactive narrative. Focused on immersion and suspense, this experience combines 3D audio and environmental effects to deliver a cinematic horror experience from the comfort of a single location.',
      image: require('../assets/re_exp.jpg'),
      link: 'https://github.com/llam19/Complete-VR-Project-SA',
    },
    {
      id: 2,
      title: 'Bubble Sort Visualizer',
      description: 'A visual representation of the bubble sort algorithm in action.',
      image: require('../assets/bsv.png'),
      link: 'https://github.com/llam19/InteractiveDataStructures-SA',
    },
  ];

  return (
    <ScrollView style={{ flex: 1 }}>
      {projects.map((p) => (
        <PortfolioItem
          key={p.id}
          title={p.title}
          description={p.description}
          image={p.image}
          link={p.link}
        />
      ))}
    </ScrollView>
  );
}
