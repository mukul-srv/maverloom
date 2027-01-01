---
tags: [craft, motion-expo-recipes]
summary: "every pressable"
---
Up: [[craft/MOTION-EXPO-RECIPES]]

## Press feedback

Every pressable in the app. This passes the frequency gate only because it's near-imperceptible: 120ms and a 3% scale, inside the 100–150ms press budget — anything longer or larger belongs to rarer moments, per step 1 in MOTION-EXPO.md. No gesture, no shared value — a CSS transition is the whole implementation.

```jsx
import Animated, { cubicBezier, useReducedMotion } from 'react-native-reanimated';
import { Pressable, StyleSheet } from 'react-native';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function PressableScale({ onPress, style, children }) {
  const [pressed, setPressed] = useState(false);
  const reduced = useReducedMotion();
  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      pressRetentionOffset={16}
      style={[style, styles.press, pressed && (reduced ? styles.dimmed : styles.pressed)]}
    >
      {children}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  press: {
    transform: [{ scale: 1 }],
    transitionProperty: ['transform', 'opacity'],
    transitionDuration: '120ms',
    transitionTimingFunction: cubicBezier(0.23, 1, 0.32, 1),
  },
  pressed: { transform: [{ scale: 0.97 }] },
  dimmed: { opacity: 0.8 },
});
```

**A custom curve is `cubicBezier(…)`, imported from Reanimated, never the CSS string.** `'cubic-bezier(0.23, 1, 0.32, 1)'` throws `Invalid predefined timing function` as soon as the component renders. Only the keywords (`'ease'`, `'ease-out'`, `'linear'`) work as strings.

`setState` is fine here — it fires twice per press, not per frame. The button's own style stays on the pressable, so `flex`, margins and the touch area keep working; moving it to an inner view changes the layout. `pressRetentionOffset` stops a slight finger drift from cancelling. Only add `hitSlop` when the visual is under 44pt, like a bare icon: on a full-size button it steals taps from its neighbours.

*Source: animate-expo (emilkowalski/skill)*
