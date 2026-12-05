---
tags: [craft, three-camera-lens-light]
summary: "focal length, sensor fit, subject tracking and depth-aware shallow focus"
---
Up: [[craft/THREE-CAMERA-LENS-LIGHT]]

## Control camera lenses

Keep the camera pose, focal length, focus distance and aperture as separate controls. Use a fixed position when demonstrating two lenses. A dolly changes the relative size of foreground and background objects as the camera moves. A zoom at a fixed position crops the same perspective.

### Set up the shot

1. Define a sensor gate. The creek uses a 36 mm wide, 16:9 gate with a height of 20.25 mm. Set the vertical field of view to `2 * atan(sensorHeight / (2 * focalLength))` and convert to degrees for `camera.fov`. Set the aspect on resize and update the projection matrix. Choose a gate-fit policy for portrait framing, and use the same convention for presets and the displayed millimetres.
2. Set a focus plane in metres along the camera's local forward axis. After animation and camera movement, transform both eye centres to camera space and use the nearer visible eye. With the subject off centre, Euclidean camera-to-eye distance places the focus plane behind it. Preserve the last valid focus when the target moves behind the camera.
3. Store linear depth for every visible surface, including water and alpha-tested foliage. Thin-lens blur uses focal length squared and grows with the difference in reciprocal depth. Carry the blur sign to distinguish foreground and background. The lens helper below returns signed radius in output pixels. Recompute it at the actual backing-buffer height for Retina and native 4K.
4. Gather colour around each pixel using the signed blur radius. Reject farther samples that would bleed across a sharp foreground edge. A near-field occupancy or dilation pass lets blurred foreground shapes expand across their silhouettes. Keep an in-focus subject at its original resolution. Tone-map once after combining the passes.
5. Animate the millimetres and the camera motion independently. Momiji Creek starts at 24 mm, uses 35 mm for the house, and eases from 40 to 58 mm on the perched wagtail. Let the eye stay sharp as the water recedes into softer highlights. Advance camera and subject on the same fixed-step clock for film export.

### Check the image

Switch from 24 to 58 mm without moving the camera. The nearby twig grows against the sensor while its alignment with the distant marker holds. Shift focus from the twig to the far trees and back. Check that the sharp band follows the selected distance at both lens settings. Try a different frame aspect and inspect the output at native resolution.

```js
/* Sensor and lens in millimetres, depth in metres, blur radius in output pixels. */
function verticalFieldOfView(mm, sensorHeight=20.25) {
  if(!(mm>0 && sensorHeight>0))throw new RangeError('Lens and sensor dimensions must be positive');
  return 2*Math.atan(sensorHeight/(2*mm))*180/Math.PI;
}
function eyePlaneDepth(camera, eyes, scratch) {
  camera.updateWorldMatrix(true,false);
  let near=Infinity;
  for(const eye of eyes) {
    eye.getWorldPosition(scratch).applyMatrix4(camera.matrixWorldInverse);
    if(scratch.z<0)near=Math.min(near,-scratch.z);
  }
  return Number.isFinite(near)?Math.max(camera.near,near):null;
}
function signedBlurRadius(depth, focus, mm, fStop, sensorHeight, pixelsHigh) {
  const f=mm*.001,near=Math.max(depth,.001);
  if(!(focus>f && fStop>0 && sensorHeight>0))return 0;
  const diameter=f*f/(fStop*(focus-f))*(1-focus/near);
  return diameter*.5*pixelsHigh/(sensorHeight*.001);
}
if(typeof module!=='undefined')module.exports={verticalFieldOfView,eyePlaneDepth,signedBlurRadius};
```

> In Maverloom: "the creek", "Momiji Creek" and the wagtail are the source's demo scene; its lens values are an example.

*Source: control-camera-lenses (MengTo/Skills)*
