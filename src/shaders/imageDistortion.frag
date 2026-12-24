uniform sampler2D uTexture;
uniform float uHover;
uniform vec2 uMouse;
uniform float uVelocity;
uniform float uTime;
uniform float uDistortion;
uniform float uRgbShift;

varying vec2 vUv;

void main() {
  vec2 direction = normalize(vUv - uMouse + vec2(0.0001));
  float distanceToMouse = distance(vUv, uMouse);
  float ripple = sin(distanceToMouse * 42.0 - uTime * 5.0) * exp(-distanceToMouse * 11.0);
  float rippleStrength = ripple * uHover * uDistortion * 0.018;
  float velocityShift = clamp(abs(uVelocity) * 0.00002, 0.0, 0.004);
  float channelShift = uRgbShift * (uHover * 0.007 + velocityShift);
  vec2 uv = vUv + direction * rippleStrength;

  vec4 base = texture2D(uTexture, uv);
  float red = texture2D(uTexture, uv + vec2(channelShift, 0.0)).r;
  float green = texture2D(uTexture, uv).g;
  float blue = texture2D(uTexture, uv - vec2(channelShift, 0.0)).b;
  vec3 color = vec3(red, green, blue);

  gl_FragColor = vec4(color, base.a * 0.34);
}
