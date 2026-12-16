#version 300 es
precision highp float;

// Bruma keeps Grainient's stationary grain, with two drifting pools of color at the edges.
uniform vec2 uResolution;
uniform float uTime;
uniform float uLight;
out vec4 fragColor;

float grain(vec2 pixel) {
  vec3 seed = fract(vec3(pixel.xyx) * vec3(0.1031, 0.1030, 0.0973));
  seed += dot(seed, seed.yzx + 33.33);
  return fract((seed.x + seed.y) * seed.z) - 0.5;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  uv.y = 1.0 - uv.y;
  float t = (uTime - 8.0) * 0.42;
  vec2 blueOffset = uv - vec2(-0.03 + 0.09 * sin(t), 0.19);
  blueOffset.y += 0.10 * sin(5.0 * uv.x + t);
  vec2 violetOffset = uv - vec2(0.98 + 0.07 * sin(t * 0.8), 0.88);
  violetOffset.y += 0.17 * sin(4.0 * uv.x - t);
  float blueWeight = exp(-dot(blueOffset * blueOffset, vec2(4.0, 2.22)));
  float violetWeight = exp(-dot(violetOffset * violetOffset, vec2(7.14, 3.23)));

  vec3 base = mix(vec3(0.059, 0.067, 0.090), vec3(0.953, 0.953, 0.945), uLight);
  vec3 blue = mix(vec3(0.157, 0.278, 0.353), vec3(0.710, 0.800, 0.847), uLight);
  vec3 violet = mix(vec3(0.325, 0.224, 0.369), vec3(0.812, 0.737, 0.867), uLight);
  vec3 color = mix(mix(base, blue, blueWeight), violet, violetWeight);
  fragColor = vec4(color + grain(gl_FragCoord.xy) * 0.020, 1.0);
}
