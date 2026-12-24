uniform float uTime;
uniform float uScrollVelocity;
uniform float uWaveSpeed;

varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 transformed = position;
  float velocity = clamp(uScrollVelocity * 0.025, -1.0, 1.0);
  float phase = transformed.x * 42.0 + uTime * (0.8 + uWaveSpeed * 2.4);
  transformed.z += sin(phase) * (0.015 + abs(velocity) * 0.06);
  transformed.y += cos(phase * 0.42) * velocity * 0.045;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
}
