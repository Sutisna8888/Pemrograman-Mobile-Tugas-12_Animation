import React, { useMemo, useState } from 'react';
import { Dimensions, Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import Animated, {
    Extrapolation,
    interpolate,
    SharedValue,
    useAnimatedStyle,
    useDerivedValue,
    useSharedValue
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface CardProps {
  item: {
    id: number;
    title: string;
    image: ImageSourcePropType; 
  };
  index: number;
  totalLength: number;
  activeIndex: SharedValue<number>;
  translationX: SharedValue<number>;
}
const Card: React.FC<CardProps> = ({ item, index, totalLength, activeIndex, translationX }) => {
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const cardWidth = useSharedValue(0);
  const cardHeight = useSharedValue(0);

  const cardStyle = useMemo(() => {
    if (imageDimensions.width === 0 || imageDimensions.height === 0) {
      return styles.card;
    }
    const maxWidth = SCREEN_WIDTH * 0.9;
    const maxHeight = SCREEN_WIDTH * 1.2;
    const scale = Math.min(maxWidth / imageDimensions.width, maxHeight / imageDimensions.height);
    const width = imageDimensions.width * scale;
    const height = imageDimensions.height * scale;
    cardWidth.value = width;
    cardHeight.value = height;
    return {
      ...styles.card,
      width,
      height,
    };
  }, [imageDimensions, cardWidth, cardHeight]);

  const position = useDerivedValue(() => {
    const currentLoopIndex = Math.floor(activeIndex.value) % totalLength;
    if (index === currentLoopIndex) return 'top';
    const nextLoopIndex = (currentLoopIndex + 1) % totalLength;
    if (index === nextLoopIndex) return 'next';
    
    return 'hidden';
  });

  const animatedCardStyle = useAnimatedStyle(() => {
    const rotateValue = interpolate(
      translationX.value,
      [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
      [-15, 0, 15],
      Extrapolation.CLAMP
    );

    if (position.value === 'top') {
      return {
        zIndex: 100,
        opacity: 1,
        transform: [
          { translateX: translationX.value - cardWidth.value / 2 },
          { translateY: -cardHeight.value / 2 },
          { rotate: `${rotateValue}deg` },
          { scale: 1 }
        ],
      };
    }

    if (position.value === 'next') {
      const scale = interpolate(
        Math.abs(translationX.value),
        [0, SCREEN_WIDTH],
        [0.9, 1],
        Extrapolation.CLAMP
      );
      
      return { 
        zIndex: 99, 
        opacity: 1,
        transform: [
          { translateX: -cardWidth.value / 2 },
          { translateY: -cardHeight.value / 2 },
          { rotate: '0deg' },
          { scale: scale }
        ], 
      };
    }

    return { 
      zIndex: 0, 
      opacity: 0,
      transform: [
        { translateX: -cardWidth.value / 2 },
        { translateY: -cardHeight.value / 2 },
        { scale: 0 }
      ]
    };
  });

  return (
    <Animated.View style={[cardStyle, animatedCardStyle]}>
      <Image 
        source={item.image} 
        style={styles.image} 
        onLoad={(event) => {
          const { width, height } = event.nativeEvent.source;
          setImageDimensions({ width, height });
        }}
        onError={(error) => console.log('Image load error:', item.title, error.nativeEvent.error)}
      />
      <View style={styles.overlay}>
        <Text style={styles.cardText}>{item.title}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    position: 'absolute', 
    left: '50%', 
    top: '50%',
    borderRadius: 20,
    backgroundColor: 'white', 
    shadowColor: "#000", 
    elevation: 55, 
    overflow: 'hidden',
  },
  image: { width: '100%', height: '100%', resizeMode: 'cover' },
  overlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 10, backgroundColor: 'rgba(0,0,0,0.3)' },
  cardText: { color: 'white', fontSize: 28, fontWeight: 'bold' },
});

export default Card;