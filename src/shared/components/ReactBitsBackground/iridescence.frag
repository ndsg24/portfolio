#version 300 es
precision highp float;

// Fold field adapted from David Haz's React Bits Iridescence.
uniform vec2 uResolution;
uniform float uTime;
uniform float uLight;
out vec4 fragColor;

void main() {
  vec2 st = gl_FragCoord.xy / uResolution;
  vec2 uv = (st - 0.5) * uResolution / max(uResolution.x, uResolution.y);
  uv = mat2(0.95, -0.31, 0.31, 0.95) * uv * 1.65 + vec2(0.18, -0.32);
  float phase = -0.5 * uTime;
  float angle = 0.0;
  for (int i = 0; i < 7; i++) {
    float band = float(i);
    angle += cos(band - phase - angle * uv.x);
    phase += sin(uv.y * band + angle);
  }
  phase += 0.5 * uTime;
  vec3 film = vec3(cos(uv * vec2(phase, angle)) * 0.6 + 0.4, cos(angle + phase) * 0.5 + 0.5);
  film = cos(film * cos(vec3(phase, angle, 2.5)) * 0.5 + 0.5);
  float fold = smoothstep(0.70, 0.99, dot(film, vec3(0.30, 0.50, 0.20)));
#ifdef CHROME
  // Glancing highlights along the folds, with a subtle grain like the cover.
  float t = uTime - 8.0;
  float x = st.x - 0.58 * st.y + 0.18 * sin(3.4 * st.y + t * 0.7)
    + 0.09 * (film.r - film.g) + 0.06 * sin(t);
  float edge = 0.0;
  for (int i = 0; i < 4; i++) {
    float f = float(i);
    float d = x - 0.12 - f * 0.185 + 0.08 * sin(3.1 * st.y + 0.8 * f + t);
    edge += exp(-abs(d) * mix(13.0, 140.0, step(0.0, d))) * (0.4 + 0.6 * fold);
  }
  vec3 ink = mix(vec3(0.032, 0.038, 0.063), vec3(0.97, 0.969, 0.956), uLight);
  vec3 metal = mix(vec3(0.30, 0.49, 0.74), vec3(0.60, 0.46, 0.75), st.x);
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584)))) - 0.5;
  float shine = (0.12 * fold + 0.62 * edge) * smoothstep(0.02, 0.62, st.x);
  fragColor = vec4(mix(ink, metal, shine) + grain * 0.026, 1.0);
#else
  float reflection = smoothstep(0.80, 1.0, fold) * smoothstep(0.0, 0.17, film.g - film.r);
  vec3 base = mix(vec3(0.067, 0.090, 0.158), vec3(0.950, 0.952, 0.979), uLight);
  vec3 blue = mix(vec3(0.17, 0.31, 0.46), vec3(0.72, 0.82, 0.91), uLight);
  vec3 violet = mix(vec3(0.40, 0.29, 0.48), vec3(0.83, 0.75, 0.88), uLight);
  vec3 reflectionColor = mix(blue, violet, smoothstep(0.14, 0.90, st.x) * (0.48 + 0.52 * reflection));
  float margin = smoothstep(0.08, 0.55, length((st - vec2(0.5, 0.54)) * vec2(1.25, 1.0)));
  fragColor = vec4(mix(base, reflectionColor, fold * mix(0.30, 1.0, margin)), 1.0);
#endif
}
