import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Dimensions, StatusBar, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card from '../component/Card';
import { CARDS } from '../data/user';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

export default function HomeScreen() {
  const activeIndex = useSharedValue(0);
  const translationX = useSharedValue(0);
  const isAnimating = useSharedValue(false); 



  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      if (isAnimating.value) return;
      
      translationX.value = event.translationX;
    })
    .onEnd((event) => {
      if (isAnimating.value) return;

      if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
        const direction = event.translationX > 0 ? 'right' : 'left';
        const targetX = direction === 'right' ? SCREEN_WIDTH * 1.5 : -SCREEN_WIDTH * 1.5;

        isAnimating.value = true;
        translationX.value = withSpring(targetX, {
            damping: 50,
            stiffness: 400,
            mass: 1,
            overshootClamping: true,
            energyThreshold: 0.1,
          },
          (finished) => {
            if (finished) {
              activeIndex.value = activeIndex.value + 1;
              translationX.value = 0;
              isAnimating.value = false;
            }
          }
        );
      } else {
        translationX.value = withSpring(0, {
          damping: 20,
          stiffness: 200
        });
      }
    });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <LinearGradient
        colors={['#0f0f23', '#1a1a2e', '#091843ff']} 
        style={StyleSheet.absoluteFillObject}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
            <Text style={styles.title}>Tinder Card Slide Effect</Text>
        </View>

        <View style={styles.cardContainer}>
          <GestureDetector gesture={gesture}>
            {/* Collapsable false penting untuk Android kadang-kadang */}
            <View style={styles.stackWrapper} collapsable={false}>
              {CARDS.map((item, index) => (
                <Card 
                  key={item.id} 
                  item={item}
                  index={index}
                  totalLength={CARDS.length}
                  activeIndex={activeIndex} 
                  translationX={translationX}
                />
              ))}
            </View>
          </GestureDetector>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
  },
  safeArea: {
    flex: 1, 
  },
  header: { 
    padding: 20, 
    alignItems: 'center',
    marginTop: 10,
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#ffffff', 
    letterSpacing: 0.5,
  },
  cardContainer: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  stackWrapper: { 
    width: SCREEN_WIDTH, 
    height: SCREEN_WIDTH * 1.4, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
});