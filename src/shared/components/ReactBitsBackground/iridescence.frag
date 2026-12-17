#version 300 es
precision highp float;

// Fold field adapted from David Haz's React Bits Iridescence.
uniform vec2 uResolution;
uniform float uTime;
uniform float uLight;
out vec4 fragColor;

void main() {
  vec2 st = gl_FragCoord.xy / uResolution;
#ifdef RIBBONS
  bool portrait = uResolution.x < uResolution.y;
  float fadeEnd = portrait ? 0.19 : 0.32;
  vec3 base = mix(vec3(0.025, 0.028, 0.052), vec3(0.963, 0.965, 0.98), uLight);
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584)))) - 0.5;
  // Above the ribbons only the static grain is visible. Leave a derivative margin for fwidth.
  if (st.y > fadeEnd + 2.0 / uResolution.y) {
    fragColor = vec4(base + grain * 0.028, 1.0);
    return;
  }
#endif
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
#ifdef RIBBONS
  // Sweep the Iridescence field across a fan of thin, reflective ribbons.
  float t = uTime - 8.0;
  float x = st.x;
  float bend = 0.032 * sin(5.0 * x - t) + 0.025 * (film.g - film.r);
  float axis = 0.07 + 0.28 * pow(abs(x - 0.45), 2.0) + bend;
  if (portrait) axis = 0.04 + 0.06 * x + bend;
  float twist = sin(5.8 * x + t * 0.6 - 1.8);
  float spread = 0.07 + 0.19 * sqrt(twist * twist + 0.006);
  float v = (st.y - axis) / (spread * (portrait ? 0.52 : 0.85));
  float edge = smoothstep(0.0, 0.9, abs(v));
  float visible = 1.0 - smoothstep(0.09, fadeEnd, st.y);
  float band = (v + 0.17 * v * v + 0.13 * film.r) * 9.0;
  float fresnel = fract(band);
  float aa = clamp(fwidth(band), 0.008, 0.48);
  float glint = (1.0 - smoothstep(0.02, 0.06 + aa, abs(fresnel - 0.5))) * (1.0 - aa);
  float wave = exp(-abs(v) * 1.65) * (0.48 + 0.52 * fold);
  float glow = exp(-abs(v) * 0.65);
  vec3 blue = vec3(0.18, 0.23, 0.95);
  vec3 tint = mix(blue, vec3(0.63, 0.31, 0.99), smoothstep(-0.5, 0.65, v + film.r - 0.6));
  vec3 rim = mix(vec3(0.46, 0.88, 1.0), vec3(0.94, 0.84, 1.0), fold);
  vec3 sheen = mix(tint, rim, glint * 0.85 + 0.15 * fresnel);
  float intensity = 0.15 * glow + 0.56 * wave + (1.0 - edge) * (0.4 * glint + 0.19 * fresnel);
  vec3 color = mix(base, sheen, visible * clamp(intensity, 0.0, 1.0));
  fragColor = vec4(color + grain * 0.028, 1.0);
#elif defined(CHROME)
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
