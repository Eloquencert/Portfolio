uniform sampler2D uTexture;
uniform float uTime;
uniform float uScrollVelocity;

varying vec2 vUv;

void main() {
  float velocity = clamp(uScrollVelocity * 0.0015, -0.7, 0.7);
  vec2 uv = vUv;
  uv.x = fract(uv.x + uTime * (0.015 + velocity * 0.05));
  gl_FragColor = texture2D(uTexture, uv);
}
