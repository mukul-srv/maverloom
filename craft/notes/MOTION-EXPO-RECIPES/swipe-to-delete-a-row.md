---
tags: [craft, motion-expo-recipes]
summary: "swipe to commit with momentum"
---
Up: [[craft/MOTION-EXPO-RECIPES]]

## Swipe to delete a row

Before writing this: gesture-handler ships [`ReanimatedSwipeable`](https://docs.swmansion.com/react-native-gesture-handler/docs/components/reanimated_swipeable/), which already does swipe-to-reveal actions — thresholds, overshoot, open/close methods — on the UI thread. Reach for it when the row reveals action buttons. Build the gesture yourself only when the interaction is different in kind: swipe-to-commit with momentum projection, like this one.

```jsx
const x = useSharedValue(0);
const context = useSharedValue(0);

const pan = useMemo(() => Gesture.Pan()
  .activeOffsetX([-10, 10])   // must declare the axis, or it fights the vertical scroll
  .onStart(() => { cancelAnimation(x); context.set(x.get()); })   // grab mid-spring continues from where the row is, not from 0
  .onUpdate((e) => { x.set(Math.min(0, context.get() + e.translationX)); })
  .onEnd((e) => {
    const projected = x.get() + project(e.velocityX);
    if (projected < -SWIPE_THRESHOLD) {
      x.set(withTiming(-WIDTH, { duration: 200, easing: EASE_OUT }, (f) => {
        if (f) scheduleOnRN(onDelete, id);
      }));
    } else {
      x.set(withSpring(0, { duration: 300, dampingRatio: 1, velocity: e.velocityX }));
    }
  }), [onDelete, id]);
```

**A card that can leave either way** needs the direction checked too. With `Math.abs(projected)`, a hard flick back to cancel projects past the opposite threshold and dismisses it on the other side. Only dismiss toward the side it's already on, and let a flick back win over distance:

```js
const side = Math.sign(x.get());
const flickedBack = Math.sign(e.velocityX) === -side && Math.abs(e.velocityX) > 300;
const dismiss = !flickedBack && side * (x.get() + project(e.velocityX)) > SWIPE_THRESHOLD;
```

Closing the gap the deleted row left is the list's job, not the row's:

```jsx
const ROW_CLOSE = LinearTransition.duration(200);   // module scope — builders rebuilt in render cost every re-render

<Animated.FlatList data={items} itemLayoutAnimation={ROW_CLOSE} ... />
```

`activeOffsetX` is the mobile-specific part. A pan handler inside a scroll view with no axis declared will steal vertical scrolls, and the list will feel broken in a way that looks like a scrolling bug rather than a gesture bug.

*Source: animate-expo (emilkowalski/skill)*
