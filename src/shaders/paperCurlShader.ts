/**
 * src/shaders/paperCurlShader.ts
 * Custom GLSL vertex/fragment shaders for torn, drifting, double-sided newsprint sheets.
 * Supports ragged alpha cutout silhouettes and authentic newsprint paper translucency on backfaces.
 */

export const paperCurlVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform float uCurlStrength;
  uniform float uMotionScale;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float t = uTime * uMotionScale;

    // Gentle air-current undulation across X and Y
    float wave1 = sin(pos.x * 1.45 + t * 1.1 + uSeed) * 0.085;
    float wave2 = cos(pos.y * 1.85 - t * 0.85 + uSeed * 1.7) * 0.065;

    // Curled corners proportional to radial distance from center
    vec2 centered = uv - 0.5;
    float cornerDist = smoothstep(0.18, 0.72, length(centered));
    float cornerCurl = cornerDist * uCurlStrength * (0.65 + 0.35 * sin(t * 0.75 + uSeed * 2.3));

    // Slight diagonal paper bend
    float diagonalCurl = pow(max(0.0, centered.x + centered.y), 2.0) * uCurlStrength * 0.42;

    float totalZ = (wave1 + wave2) * uMotionScale + cornerCurl + diagonalCurl;
    pos.z += totalZ;

    vElevation = totalZ;

    vec3 modifiedNormal = normalize(vec3(
      -cos(pos.x * 1.45 + t * 1.1 + uSeed) * 0.14 * uMotionScale - centered.x * uCurlStrength * 0.8,
      sin(pos.y * 1.85 - t * 0.85 + uSeed * 1.7) * 0.12 * uMotionScale - centered.y * uCurlStrength * 0.8,
      1.0
    ));

    vNormalView = normalize(normalMatrix * modifiedNormal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const paperCurlFragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec3 uRimColor;
  uniform vec3 uTintColor;
  uniform float uOpacity;
  uniform float uFogDepth;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying float vElevation;

  void main() {
    vec4 texColor = texture2D(uTexture, vUv);

    // Discard pixels outside the jagged torn paper silhouette
    if (texColor.a < 0.12) {
      discard;
    }

    vec3 normal = normalize(vNormalView);
    vec3 basePaper = texColor.rgb;

    // Realistic thin-newsprint backface ink bleed-through when sheets curl & turn
    if (!gl_FrontFacing) {
      normal = -normal;
      vec3 backParchment = vec3(0.91, 0.87, 0.78);
      basePaper = mix(backParchment, texColor.rgb, 0.22);
    }

    vec3 lightDir = normalize(vec3(0.42, 0.75, 0.52));
    float diffuse = max(dot(normal, lightDir), 0.0) * 0.36 + 0.74;

    // Subtle elevation fold shadow
    float crease = clamp(0.95 + vElevation * 0.32, 0.82, 1.06);

    // Subtle warm desk-lamp rim light on curled borders
    float rim = pow(1.0 - abs(dot(normal, vec3(0.0, 0.0, 1.0))), 2.4);

    vec3 finalColor = basePaper * uTintColor * diffuse * crease;
    finalColor += uRimColor * rim * 0.14;

    // Atmospheric depth fade
    float depthFactor = clamp(1.0 - uFogDepth * 0.42, 0.28, 1.0);

    gl_FragColor = vec4(finalColor, texColor.a * uOpacity * depthFactor);
  }
`;
