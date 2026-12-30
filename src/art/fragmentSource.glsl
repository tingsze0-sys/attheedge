#version 300 es
precision highp float;
uniform sampler2D backdrop;
uniform vec2 size;
uniform vec2 origin;
uniform float density;
uniform float radius;
uniform float travel;
uniform float faceZoom;
uniform vec4 selection;
uniform vec2 clipY;
out vec4 colour;

// Texture and all geometry use top-left device pixels. The source is premultiplied.
// Project every point about the full pane, including points inside the moving tab.
// A small extra lift near the optical axis makes the image expand continuously.
vec2 projectFace(vec2 point) {
    vec2 centre = vec2(textureSize(backdrop, 0)) * 0.5;
    vec2 offset = origin + point - centre;
    vec2 unit = offset / centre;
    float crown = 1.0 - smoothstep(0.0, 1.0, dot(unit, unit));
    float magnification = faceZoom + (faceZoom - 1.0) * 0.22 * crown;
    return (centre + offset / magnification) / (2.0 * centre);
}

// One compact Gaussian at the original resolution. Pair adjacent texels
// with linear sampling so the kernel never reaches past two source texels.
vec4 softScene(vec2 uv) {
    float sigma = max(0.5, 0.54 * density);
    float a = exp(-0.5 / (sigma * sigma));
    float b = a * a * a * a;
    float w = a + b;
    vec2 stepUV = vec2(1.0 + b / w) / vec2(textureSize(backdrop, 0));
    vec2 x = vec2(stepUV.x, 0.0), y = vec2(0.0, stepUV.y);
    vec4 pane = textureLod(backdrop, uv, 0.0);
    pane += w * (textureLod(backdrop, uv + x, 0.0) + textureLod(backdrop, uv - x, 0.0)
               + textureLod(backdrop, uv + y, 0.0) + textureLod(backdrop, uv - y, 0.0));
    pane += w * w * (textureLod(backdrop, uv + x + y, 0.0) + textureLod(backdrop, uv + x - y, 0.0)
                   + textureLod(backdrop, uv - x + y, 0.0) + textureLod(backdrop, uv - x - y, 0.0));
    pane /= (1.0 + 2.0 * w) * (1.0 + 2.0 * w);
    pane.rgb = mix(pane.rgb, vec3(pane.a), 0.13);
    return pane;
}

vec4 glass(vec2 p, vec2 centre, vec2 halfSize, float r, bool inner) {
    vec2 local = p - centre;
    vec2 straight = max(halfSize - r, vec2(0.0));
    vec2 delta = local - clamp(local, -straight, straight);
    float distanceToAxis = length(delta);
    float depth = (r - distanceToAxis) / density;
    float band = inner ? 4.0 : 7.0;
    if (depth <= 0.0 || (inner && depth >= band)) return vec4(0.0);
    vec2 normal = delta / max(distanceToAxis, 0.0001);
    float inside = smoothstep(0.0, 0.85, depth * density);

    float t = clamp(depth / band, 0.0, 1.0);
    // A monotone mapping avoids duplicating the ends of glyphs at grazing angles.
    // The slope of this pull is at most 0.56 * 4/3, even during a tab change.
    float curve = (1.0 - t) * (1.0 - t * t);
    float pull = 0.56 * band * density * curve;
    vec2 refracted = centre + local / (1.0 + 0.115 * travel) - normal * pull;
    vec2 uv = projectFace(refracted);
    vec4 scene = softScene(uv);
    if (depth >= band) return scene * inside;
    // Use a common focus and exposure on all three channels at the rim.
    // The faint dispersion comes only from a sub-pixel change of position.
    vec2 split = normal * pull * 0.025 / vec2(textureSize(backdrop, 0));
    vec4 red = textureLod(backdrop, uv - split, 0.0);
    vec4 focus = textureLod(backdrop, uv, 0.0);
    vec4 blue = textureLod(backdrop, uv + split, 0.0);
    float coverage = min(min(scene.a, focus.a), min(red.a, blue.a));
    vec3 spectrum = vec3(red.r, focus.g, blue.b) / max(vec3(red.a, focus.a, blue.a), vec3(0.001));
    vec3 detail = mix(focus.rgb / max(focus.a, 0.001), spectrum, 0.28);
    float edge = 1.0 - smoothstep(0.0, 1.0, t);
    vec3 rgb = mix(scene.rgb / max(scene.a, 0.001), mix(detail, vec3(1.0), 0.09), 0.52 * edge);
    float bendAlpha = coverage * (inner ? 0.72 * edge : 1.0);

    // Reflected colour is gathered outside the silhouette, independently of refraction.
    // Only chroma is added, so a grey margin cannot turn into a dark stripe.
    vec2 reflectionPoint = origin + p + normal * density * (depth + 8.0 * curve);
    vec4 nearby = textureLod(backdrop, reflectionPoint / vec2(textureSize(backdrop, 0)), 0.0);
    vec3 mirror = nearby.rgb / max(nearby.a, 0.001);
    float chroma = max(mirror.r, max(mirror.g, mirror.b)) - min(mirror.r, min(mirror.g, mirror.b));
    float reflection = nearby.a * smoothstep(0.04, 0.42, chroma) * curve * (inner ? 0.10 : 0.22);
    float incidence = dot(normal, vec2(-0.6, -0.8));
    float specular = pow(abs(incidence), 4.0) * (incidence > 0.0 ? 0.55 : 0.36);
    float shine = (0.075 + specular) * (1.0 - smoothstep(0.15, 1.65, depth)) * (inner ? 0.44 : 1.0);
    vec4 light = mix(vec4(rgb * bendAlpha, bendAlpha), vec4(mirror, 1.0), reflection);
    return mix(light, vec4(1.0), shine) * inside;
}

void main() {
    vec2 p = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
    colour = glass(p, size * 0.5, size * 0.5, radius, false);
    if (selection.w > 0.0 && p.y >= clipY.x && p.y < clipY.y) {
        vec2 halfRow = 0.5 * selection.zw;
        vec4 row = glass(p, selection.xy + halfRow, halfRow, min(halfRow.x, halfRow.y), true);
        colour = row + colour * (1.0 - row.a);
    }
}
