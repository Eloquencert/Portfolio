uniform float uHover;
uniform vec2 uMouse;
uniform float uVelocity;
uniform float uTime;
uniform float uDistortion;
uniform float uWaveSpeed;

varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 transformed = position;
  float mouseDistance = distance(uv, uMouse);
  float bulge = exp(-mouseDistance * 13.0) * uHover * uDistortion;
  float velocity = clamp(uVelocity * 0.002, -1.0, 1.0);
  float wave = sin(position.x * 18.0 + uTime * (1.0 + uWaveSpeed * 5.0));

  transformed.z += bulge * 0.08;
  transformed.z += wave * abs(velocity) * uWaveSpeed * 0.035;
  transformed.y += wave * velocity * uWaveSpeed * 0.008;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
}
