#!/usr/bin/env node
const fs = require('fs');
const { execSync } = require('child_process');

const root = 'D:\\cursor-multi-ai-extension\\glassquill';
const mission = process.argv[2] || 'holographic';
console.log(`🔥 ${mission}`);

if (mission.match(/shader|holo|pulse/i)) {
    fs.writeFileSync(`${root}\\shaders\\glassquill.frag`, 
`#version 330 core
out vec4 FragColor;
in vec2 TexCoord;
uniform sampler2D uTex;
uniform vec4 uColor;
uniform float uTime;
void main() {
    vec2 d = min(TexCoord, 1.0 - TexCoord);
    float holo = (sin(uTime * 6.28) * 0.5 + 0.5) * smoothstep(0.02, 0.0, min(d.x, d.y));
    FragColor = texture(uTex, TexCoord) * uColor + vec4(0.2, 0.8, 1.0, 0.0) * holo;
}`);
    console.log('✓ patched');
}

const diff = execSync('git diff HEAD', { encoding: 'utf8', cwd: root });
console.log(diff || '(no changes)');
process.exit(0);
