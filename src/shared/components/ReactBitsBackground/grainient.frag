#version 300 es
precision highp float;

// Adapted from the flowing noise field of David Haz's React Bits Grainient.
uniform vec2 uResolution;
uniform float uTime;
uniform float uLight;
out vec4 fragColor;

float hash(vec2 cell) {
  vec3 seed = fract(vec3(cell.xyx) * vec3(0.1031, 0.1030, 0.0973));
  seed += dot(seed, seed.yzx + 33.33);
  return fract((seed.x + seed.y) * seed.z);
}

float noise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  vec2 fade = f * f * f * (f * (6.0 * f - 15.0) + 10.0);
  return mix(mix(hash(cell), hash(cell + vec2(1, 0)), fade.x),
             mix(hash(cell + vec2(0, 1)), hash(cell + vec2(1)), fade.x), fade.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = (uv - 0.5) * uResolution / max(uResolution.x, uResolution.y);
  vec2 drift = vec2(noise(p * 1.8 + uTime * 0.11),
                    noise(p * 1.8 + vec2(4.1, 1.7) - uTime * 0.09));
  float flow = noise(p * 2.4 + drift * 1.8);
  float band = dot(uv - 0.5, vec2(0.87, -0.60)) + (flow - 0.5) * 0.85;
  vec3 ink = mix(vec3(0.067, 0.090, 0.158), vec3(0.950, 0.952, 0.979), uLight);
  vec3 blue = mix(vec3(0.17, 0.31, 0.46), vec3(0.72, 0.82, 0.91), uLight);
  vec3 violet = mix(vec3(0.40, 0.29, 0.48), vec3(0.83, 0.75, 0.88), uLight);
  vec3 color = mix(blue, ink, smoothstep(-0.55, 0.01, band));
  color = mix(color, violet, smoothstep(-0.06, 0.55, band));
  // Anchor the fine grain to the screen so it never flickers as the colors move.
  float grain = (hash(gl_FragCoord.xy) - 0.5) * mix(0.041, 0.026, uLight);
  fragColor = vec4(color + grain, 1.0);
}
