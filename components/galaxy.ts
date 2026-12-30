// Each star has a radius, an initial angle, a height above the disk and a brightness.
// Project the same spiral through a moving camera without uploading vertices each frame.
const vertex = `
attribute vec4 star;
uniform vec2 resolution;
uniform vec2 mouse;
uniform float travel;
uniform float time;
varying vec4 tint;

void main() {
  float r = star.x;
  float angle = star.y + time * .036 + travel * .32 + mouse.x * .3;
  vec2 disk = r * vec2(cos(angle),sin(angle));
  float slant = .39 + mouse.y * .32 + .12 * sin(travel);
  disk.y = disk.y * slant + star.z;
  float a = .51 + mouse.x * .22 + travel * .08;
  disk = mat2(cos(a),sin(a),-sin(a),cos(a)) * disk;
  float w = resolution.x;
  bool compact = w < 690.;
  vec2 center = vec2(.5 + .355*cos(travel*.92), .64 + .18*sin(travel));
  if(compact) center.y = .44 + .22*sin(travel);
  float radius = min(w*.34, 430.) * (1. + .18*sin(travel));
  vec2 uv = center + (disk * radius + mouse * 64.) / resolution;
  gl_Position = vec4(uv*2.-1.,0.,1.);

  float intensity = star.w;
  gl_PointSize = (compact ? 1. : 1.35) + floor(2.3*pow(intensity,10.));
  vec3 color = mix(vec3(.32,.78,1.),vec3(.55,.23,1.),smoothstep(.14,.75,r));
  color = mix(color,vec3(.91,.96,1.),1.-smoothstep(.0,.13,r));
  float sparkle = .8 + .2*sin(star.y*30. + time*1.8);
  float edge = smoothstep(.08,.34,abs(uv.x-.5));
  float visibility = mix(.12,.96,edge) * (1.-smoothstep(.6,1.,r));
  tint = vec4(color, (.105 + .49*pow(intensity,6.))*visibility*sparkle);
}`;
const fragment = `
precision mediump float;
varying vec4 tint;
void main() { gl_FragColor = tint; }`;

function spiral(count: number) {
  const points = new Float32Array(count * 4);
  let seed = 73;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const spread = () => random() + random() + random() - 1.5;
  for (let i = 0; i < count; i++) {
    const r = i % 5 === 0 ? random() ** 1.7 : Math.sqrt(random());
    const theta =
      ((i % 3) * 2 * Math.PI) / 3 + 5.7 * Math.log(1 + r * 2.6) + spread() * (i % 4 === 0 ? 3 : 0.42);
    points.set([r, theta, spread() * (0.021 + 0.052 * r), random()], i * 4);
  }
  return points;
}

export function createGalaxy(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
  });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  const buffer = gl.createBuffer();
  const maxCount = 36000;
  let count = maxCount;
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, spiral(maxCount), gl.STATIC_DRAW);
  const attr = gl.getAttribLocation(program, 'star');
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 4, gl.FLOAT, false, 0, 0);
  const location = (name: string) => gl.getUniformLocation(program, name);
  const resolution = location('resolution'),
    mouse = location('mouse'),
    time = location('time'),
    travel = location('travel');
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE);
  return {
    resize(w: number, h: number) {
      count = Math.min(maxCount, Math.round(w * 20));
      const scale = Math.min(1, 1600 / w, 1050 / h);
      canvas.width = w * scale;
      canvas.height = h * scale;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, w, h);
    },
    draw(t: number, x: number, y: number, offset: number) {
      // The lower sections contain text across the whole viewport.
      const opacity = 1 - 0.83 * Math.min(1, offset / 500);
      if (canvas.style.opacity !== String(opacity)) canvas.style.opacity = String(opacity);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time, t);
      gl.uniform1f(travel, offset / Math.max(innerHeight, 600));
      gl.uniform2f(mouse, x, -y);
      gl.drawArrays(gl.POINTS, 0, count);
    },
    dispose() {
      gl.useProgram(null);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
