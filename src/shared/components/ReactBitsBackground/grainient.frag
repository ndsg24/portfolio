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

#if defined(ANDES) || defined(ORBIT)
uniform vec2 uViewport;

// Use CSS pixels so changes in rendering resolution never reposition the stars.
vec2 skyPixels() {
  return gl_FragCoord.xy / uResolution * uViewport;
}

// Extend the scenery beyond the central composition instead of stretching its landmarks.
vec2 sceneSize() {
  return vec2(min(uViewport.x, 1.85 * uViewport.y), uViewport.y);
}
#endif

#ifdef ANDES
uniform float uNightTime;

// Vary the delay and flight path per pass. Only shade the trail during its brief flight.
vec3 shootingStar(vec2 uv, float mobile) {
  float pass = floor(uNightTime / 13.0);
  float seed = hash(vec2(pass, 0.0));
  float age = mod(uNightTime, 13.0) - 3.0 - seed * 4.0;
  if (age <= 0.0 || age >= 1.25) return vec3(0.0);

  // On portrait screens the open sky is between the lettering and the foothills.
  vec2 start = mix(vec2(0.93 - 0.12 * seed, 0.91), vec2(0.60 - 0.08 * seed, 0.25), mobile);
  vec2 end = mix(vec2(0.53, 0.765 + 0.05 * seed), vec2(0.07, 0.175 + 0.035 * seed), mobile);
  vec2 path = (end - start) * sceneSize();
  vec2 head = mix(start, end, age / 1.25);
  vec2 delta = (uv - head) * sceneSize();
  vec2 axis = normalize(path);
  float behind = -dot(delta, axis);
  float across = abs(dot(delta, vec2(-axis.y, axis.x)));
  float tail = clamp(1.0 - behind / (0.36 * length(path)), 0.0, 1.0);
  float streak = step(0.0, behind) * tail * tail * (1.0 - smoothstep(0.0, 1.5, across));
  float bloom = exp(-0.36 * length(delta)) + 0.15 * tail * exp(-0.45 * across) * step(0.0, behind);
  float fade = smoothstep(0.0, 0.22, age) * (1.0 - smoothstep(0.84, 1.25, age));
  return fade * (vec3(0.86, 0.93, 1.0) * streak + vec3(0.66, 0.84, 1.0) * bloom);
}

// Geometric CHILE lettering in sky coordinates. The terrain pass occludes the lower strokes.
float chile(vec2 p) {
  float aa = fwidth(p.y);
  if (abs(p.y) > 0.5 + aa || p.x < -aa || p.x > 3.64 + aa) return 0.0;
  vec2 c = vec2(p.x - 0.47, p.y * 0.94);
  float letter = max(abs(length(c) - 0.36) - 0.11, min(c.x, 0.095 - abs(c.y)));
  float h = abs(p.x - 1.42);
  float e = abs(p.y);
  float strokes = min(max(h - 0.42, min(0.19 - h, e - 0.10)), abs(p.x - 2.02) - 0.115);
  strokes = min(strokes, max(abs(p.x - 2.55) - 0.345, min(p.x - 2.435, p.y + 0.30)));
  float bars = min(0.305 - e, max(e - 0.09, p.x - 3.57));
  strokes = min(strokes, max(abs(p.x - 3.30) - 0.34, min(p.x - 3.19, bars)));
  letter = min(letter, max(strokes, e - 0.5));
  return 1.0 - smoothstep(-aa * 0.5, aa * 0.5, letter);
}

// The ridgelines stay still while Grainient moves through the sky above them.
float ridge(float x) {
  float height = 0.0;
  float scale = 0.09;
  for (int i = 0; i < 8; i++) {
    float cell = floor(x);
    height += scale * (mix(hash(vec2(cell)), hash(vec2(cell+1.0)), fract(x)) - 0.5);
    x *= 2.17;
    scale *= 0.57;
  }
  return height;
}

vec3 landscape(vec2 uv, vec3 sky, float flow) {
  float mobile = 1.0 - step(uResolution.y, uResolution.x);
  float x = uv.x;
  float foothills = mix(0.12, 0.09, mobile);
  float y = (uv.y - foothills) / mix(1.0, 0.37, mobile);
  float summit = max(0.0, 1.0 - abs(x - 0.77) * 3.8);
  float east = mix(smoothstep(0.26, 0.86, x), 1.0, mobile);
  vec3 base = mix(vec3(0.034, 0.048, 0.096), vec3(0.975, 0.978, 0.987), uLight);
  vec3 ice = mix(vec3(0.35, 0.57, 0.92), vec3(0.34, 0.50, 0.74), uLight);
  vec3 dusk = mix(vec3(0.88, 0.59, 0.87), vec3(0.81, 0.60, 0.85), uLight);
  vec3 haze = mix(ice, dusk, smoothstep(0.46, 0.94, x + flow * 0.15));
  float glow = exp(-abs(y - 0.34 - flow * 0.1) * 4.0) * east;
  vec3 color = mix(base, sky, 0.22 + 0.65 * east);
  color = mix(color, haze, 0.86 * glow);

  float aspect = sceneSize().x / uViewport.y;
  float t = uTime - 8.0;
  float sunlight = 0.0;
  if (uLight > 0.5) {
    // Keep the sun circular and place it in the open sky below the lettering.
    vec2 sun = mix(vec2(0.907, 0.512), vec2(0.39, 0.215), mobile);
    float radius = mix(0.059, min(0.034, aspect * 0.074), mobile);
    vec2 delta = (uv - sun) * vec2(aspect, 1.0) / radius;
    float r = length(delta);
    float warmth = exp(-0.12 * r * r);
    sunlight = exp(-0.45 * r * r);
    vec3 daylight = mix(vec3(1.0, 0.82, 0.66), vec3(0.52, 0.76, 0.98), smoothstep(0.28, 0.90, y));
    color = mix(color, daylight, 0.69 * east);
    color = mix(color, vec3(1.0, 0.70, 0.32), warmth * 0.87);
    color += vec3(1.0, 0.84, 0.48) * 0.15 * warmth;
    if (r > 0.98 && r < 5.0) {
      // Two layers sway independently while light travels out from the fixed disc.
      float angle = atan(delta.y, delta.x);
      float sway = 0.10 * sin(4.0 * t) + 0.035 * sin(5.0 * angle + 2.7 * t);
      float beams = pow(0.5 + 0.5 * cos(16.0 * (angle + sway)), 3.0);
      float fine = pow(0.5 + 0.5 * cos(31.0 * angle - 1.7 * sin(3.1 * t)), 5.0);
      float reach = 0.5 + 0.5 * sin(1.6 * (r - 1.0) - 7.0 * t + 3.0 * angle);
      float rays = (0.30 * beams + 0.13 * fine) * (0.60 + 0.40 * reach);
      color += vec3(1.0, 0.91, 0.62) * rays * (1.0 - smoothstep(1.0, 4.1 + 0.9 * reach, r));
    }
    float disc = 1.0 - smoothstep(0.98, 1.02, r);
    color = mix(color, vec3(1.0, 1.0, 0.93), disc);
  } else {
    // Each star has a fixed home and its own phase, rate and small orbit.
    vec2 stars = skyPixels() / 25.0;
    float seed = hash(floor(stars));
    float phase = seed * 241.0 + t * (5.0 + 8.0 * fract(seed * 37.0));
    vec2 offset = vec2(sin(phase * 0.21), cos(phase * 0.29)) * 0.085;
    float speck = length(fract(stars) - 0.5 - 0.5 * (fract(seed * vec2(53.0, 71.0)) - 0.5) - offset);
    float pulse = 0.5 + 0.5 * sin(phase);
    float spark = 1.0 - smoothstep(0.0, 0.038 + 0.039 * pulse, speck);
    float halo = 1.0 - smoothstep(0.0, 0.15, speck);
    color += step(0.82, seed) * (0.18 + 0.76 * pulse) * (spark + halo * 0.15);
    color += shootingStar(uv, mobile);
  }

  float farRidge = 0.20 + 0.12 * east + ridge(23.0 * x + 2.0);
  float peak = 0.12 + 0.13 * east + 0.29 * summit + ridge(x * 17.0 + 8.0);
  float nearRidge = 0.07 + 0.11 * east + ridge(13.0 * x + 53.0);
  vec3 shade = mix(base, ice, 0.48 * east);
  color = mix(color, mix(shade, haze, 0.36), 1.0 - smoothstep(farRidge, farRidge + 0.002, y));
  // Layer angular rock faces and snow over the summit, lit from the right.
  vec2 slope = vec2(x + 0.33 * y, y * 0.55);
  float rockNoise = noise(slope * 30.0) * 0.60 + noise(slope * 86.0) * 0.28 + noise(slope * 230.0) * 0.12;
  float face = ridge(27.0 * slope.x + 1.4 * rockNoise) * 3.8 + 0.42 * (rockNoise - 0.5);
  float light = smoothstep(0.20, 0.61, y + face) * east;
  vec3 rock = mix(base, ice, (0.16 + 0.45 * light) * east);
  float snow = smoothstep(0.42, 0.54, y + 0.48 * face + (rockNoise - 0.5) * 0.14);
  rock = mix(rock, mix(ice, haze, 0.62), snow * 0.95);
  color = mix(color, rock, 1.0 - smoothstep(peak, peak + 0.002, y));
  color = mix(color, mix(base, shade, 0.34), 1.0 - smoothstep(nearRidge, nearRidge + 0.002, y));
  // Catch warm light on the ridge in front of the sun.
  color += vec3(0.19, 0.07, 0.01) * sunlight;
  float clearArea = (0.16 + east * 0.84) * smoothstep(0.0, 0.23, y);
  color = mix(base, color, clearArea * (1.0 - mobile * smoothstep(0.47, 0.83, y)));

  // Anchor the baseline just below the summit. Keep the moving sky out of the letters.
  float width = mix(0.368, min(0.78, 0.41 / aspect), mobile);
  vec2 size = vec2(width, min(width * aspect / 3.64, mix(0.21, 0.085, mobile)));
  vec2 baseline = vec2(mix(0.760, 0.503, mobile), foothills + mix(0.48, 0.167, mobile));
  vec2 letters = (uv - baseline) / size * vec2(3.64, 1.0) + vec2(1.82, -0.5);
  float horizon = max(peak, max(farRidge, nearRidge));
  float watermark = chile(letters) * smoothstep(horizon, horizon + 0.002, y);
  vec3 ink = mix(vec3(0.49, 0.51, 0.64), vec3(0.49, 0.47, 0.62), uLight);
  ink += mix(0.10, -0.06, uLight) * letters.y + mobile * mix(0.16, -0.12, uLight);
  return mix(color, ink, watermark);
}
#endif

#ifdef ORBIT
// Project the moving noise field onto a sphere. Compress the texture at the limb.
float clouds(vec2 p) {
  float value = 0.0;
  float weight = 0.5;
  for (int i = 0; i < 6; ++i) {
    value += weight * noise(p);
    p = mat2(1.62, -1.30, 1.30, 1.62) * p;
    weight *= 0.53;
  }
  return value;
}

vec3 orbit(vec2 uv, vec3 sky, float flow) {
  float aspect = uResolution.x / uResolution.y;
  float portrait = 1.0 - step(1.0, aspect);
  float t = uTime - 8.0;
  vec3 base = mix(vec3(0.022, 0.035, 0.079), vec3(0.966, 0.975, 0.991), uLight);
  vec3 color = mix(base, sky, 0.34 * flow);
  color = mix(color, vec3(0.51, 0.74, 0.97), uLight * smoothstep(0.20, 1.0, uv.x));
  vec2 stars = skyPixels() / 29.0;
  float seed = hash(floor(stars));
  vec2 point = fract(stars) - 0.15 - 0.70 * fract(seed * vec2(19.0, 41.0));
  color += smoothstep(0.54, 1.0, seed) * exp(-length(point) * 32.0)
           * (0.72 + 0.26 * sin(seed * 500.0 + t * 3.0)) * (1.0 - uLight);

  // Lower the horizon into the gap above the footer on narrow screens.
  vec2 scale = vec2(mix(clamp(aspect, 1.55, 1.85), 0.62, portrait), 1.0);
  float radius = mix(1.55, 0.83, portrait);
  vec2 center = vec2(1.14, mix(0.69, 0.37, portrait) - radius);
  vec2 pos = (uv - center) * scale;
  float d = length(pos) - radius;
  float angle = atan(-pos.x, pos.y);
  float sunrise = mix(0.38, 0.31, portrait) + 0.045 * sin(t * 0.65);
  float offset = (angle - sunrise) * radius;
  float flare = exp(-abs(offset) * 4.4);
  vec3 violet = vec3(0.63, 0.33, 0.77);
  vec3 blue = vec3(0.12, 0.50, 1.0);
  vec3 air = mix(blue, violet, smoothstep(0.0, 0.66, offset + 0.18 * flow));
  if (d < 0.0) {
    float depth = sqrt(max(0.0, -d * (2.0 * radius + d)));
    vec2 map = vec2(angle * radius - t * 0.012, depth);
    vec2 wind = vec2(noise(map * 6.0 + t * 0.03), noise(map * 8.0 + 7.1));
    float mist = clouds(16.0 * map + wind * 3.0);
    vec3 ocean = mix(vec3(0.014, 0.024, 0.058), vec3(0.13, 0.42, 0.73), uLight);
    vec3 cloud = mix(vec3(0.22, 0.33, 0.58), vec3(0.99, 0.99, 1.0), uLight);
    color = mix(ocean, cloud, smoothstep(0.32, 0.83, mist) * mix(0.36, 1.0, uLight));
    if (uLight < 0.5) {
      // Concentrate warm pinpoints in small clusters under the cloud layer.
      float cities = smoothstep(0.59, 0.79, clouds(23.0 * map + 5.1));
      float lights = pow(hash(floor(map * 510.0)), 6.0);
      color += vec3(1.0, 0.63, 0.28) * cities * (0.14 + lights * 1.6) * (1.0 - mist);
    }
    color += air * exp(10.0 * d) * (0.34 + 0.48 * mist);
  } else {
    color = mix(color, air, mix(0.58, 0.34, uLight) * exp(-9.0 * d));
  }
  float rim = exp(-abs(d) * 85.0);
  color += vec3(0.55, 0.8, 1.0) * (0.48 * rim + 0.36 * exp(-abs(d) * 440.0));
  color += vec3(1.0, 0.59, 0.37) * flare * exp(-abs(d) * 9.0) * mix(0.88, 0.42, uLight);
  color += vec3(1.0, 0.87, 0.60) * exp(-length(vec2(offset, d)) * 68.0) * 1.8;
  float exposure = mix(smoothstep(0.31, 0.69, uv.x), 1.0 - smoothstep(0.35, 0.5, uv.y), portrait);
  float fade = smoothstep(mix(0.09, 0.23, portrait), mix(0.37, 0.31, portrait), uv.y);
  return mix(base, min(color, vec3(1.0)), exposure * fade);
}
#endif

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
#if defined(ANDES) || defined(ORBIT)
  uv.x = 0.5 + (uv.x - 0.5) * uViewport.x / sceneSize().x;
#endif
#ifdef ANDES
  color = landscape(uv, color, flow);
#endif
#ifdef ORBIT
  color = orbit(uv, color, flow);
#endif
#ifdef FILAMENTS
  // Let Grainient's flow bend fine lines at the margins, leaving the reading area quiet.
  float edge = abs(uv.x - 0.5) * 2.0;
  float t = (uTime - 8.0) * 0.45;
  float y = uv.y - 0.49 - (uv.x - 0.5) * 0.45 - (flow - 0.5) * 0.38;
  y += 0.19 * sin(7.5 * uv.x + t) + 0.05 * sin(11.0 * uv.x - t * 0.7);
  float spread = 0.055 + 0.18 * edge + 0.035 * cos(t + uv.x * 13.0);
  float coord = y / spread;
  float ripple = coord * 16.0 + 2.1 * sin(coord * 1.7 + t + 4.0 * uv.x);
  float width = max(0.005, fwidth(ripple));
  float wave = 1.0 - smoothstep(0.0, width, abs(fract(ripple) - 0.5));
  float portrait = 1.0 - smoothstep(0.65, 1.2, uResolution.x / uResolution.y);
  float mask = smoothstep(mix(0.28, 0.62, portrait), 1.0, edge);
  mask *= 1.0 - smoothstep(0.24, 1.45, abs(coord));
  mask *= smoothstep(0.04, mix(0.27, 0.38, portrait), uv.y) * (1.0 - smoothstep(0.7, 0.93, uv.y));
  mask *= 1.0 - portrait * 0.48;
  vec3 thread = mix(vec3(0.70, 0.81, 1.0), vec3(0.18, 0.23, 0.44), uLight);
  color = mix(color, ink, 0.66 * (1.0 - edge));
  color = mix(color, thread, mask * wave * 0.62);
#endif
  // Anchor the fine grain to the screen so it never flickers as the colors move.
  float grain = (hash(gl_FragCoord.xy) - 0.5) * mix(0.041, 0.026, uLight);
  fragColor = vec4(color + grain, 1.0);
}
