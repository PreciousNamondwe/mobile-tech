import React, { useEffect } from "react";
import { Pressable, Text, StyleSheet, View } from "react-native";
import { icon } from "../constants/icon";
import { useAnimatedStyle, useSharedValue, withSpring, interpolate } from "react-native-reanimated";
import Animated from "react-native-reanimated";

const AnimatedText = Animated.createAnimatedComponent(Text);
const AnimatedView = Animated.createAnimatedComponent(View);

const TabBarButton = ({ onPress, onLongPress, label, routeName, isFocused }) => {
  const scale = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(isFocused ? 1 : 0, { duration: 380 });
  }, [isFocused]);

  const animate = useAnimatedStyle(() => {
    const opacity = interpolate(scale.value, [0, 1], [1, 1]);
    return { opacity };
  });

  const animateIcon = useAnimatedStyle(() => {
    const scaleValue = interpolate(scale.value, [0, 1], [1, 1.2]);
    return {
      transform: [{ scale: scaleValue }],
    };
  });

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.tabbarItem}
    >
      <AnimatedView style={animateIcon}>
        {icon[routeName] ? icon[routeName]({ color: isFocused ? "white" : "#222" }) : null}
      </AnimatedView>

      <AnimatedText style={[{ color: isFocused ? "white" : "#222" }, animate, { fontSize: 12 }]}>
        {label}
      </AnimatedText>
    </Pressable>
  );
};

export default TabBarButton;

const styles = StyleSheet.create({
  tabbarItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
