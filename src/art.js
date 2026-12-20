export function art(k) {
  const colors = [
    ["#edf5ff", "#d5e6ff", "#215fe8"],
    ["#f4efff", "#e4dafe", "#7542d7"],
    ["#e3faf8", "#c7f3ef", "#018c89"],
  ];
  const p = colors[k];
  let content = "";
  if (k === 0) {
    const pts = [
      [28, 118],
      [83, 62],
      [94, 163],
      [145, 113],
      [198, 54],
      [210, 146],
      [264, 95],
      [329, 48],
      [336, 150],
      [387, 100],
      [157, 194],
    ];
    for (let [a, b] of [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [3, 4],
      [3, 5],
      [4, 6],
      [5, 6],
      [6, 7],
      [6, 8],
      [7, 9],
      [8, 9],
      [2, 10],
      [10, 5],
    ])
      content +=
        '<path d="M' +
        pts[a].join(" ") +
        " L" +
        pts[b].join(" ") +
        '" stroke="currentColor" stroke-width="2"/>';
    pts.forEach(([x, y], i) => {
      let r = i === 3 || i === 6 ? 15 : i % 2 ? 9 : 7;
      content +=
        '<g transform="translate(' +
        x +
        " " +
        y +
        ')"><circle r="' +
        (r + 6) +
        '" opacity=".12"/><circle r="' +
        r +
        '" stroke="white" stroke-width="3"/></g>';
    });
  } else if (k === 1) {
    for (let i = 2; i >= 0; i--)
      content +=
        '<g transform="translate(200 ' +
        (79 + i * 29) +
        ')"><path d="M-91 0v8q0 4 6 7l78 40q7 4 14 0l78-40q6-3 6-7V0" fill="#582bb5"/><path d="M-86-5l79-40q7-4 14 0L86-5q11 5 0 11L7 47q-7 4-14 0L-86 6q-11-6 0-11" fill="url(#violet)" stroke="#eeeaff" stroke-width="2"/></g>';
    content +=
      '<path d="M-19-13l-18 13 18 13M19-13L37 0 19 13M6-20L-6 20" transform="translate(200 81) scale(1 .65)" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="6"/>';
  } else {
    for (let i = 0; i < 80; i++) {
      let x = i * 5,
        y =
          4 +
          Math.pow(Math.sin(i * 0.147), 4) *
            (12 + 64 * Math.exp(-(((i - 34) / 21) ** 2))) *
            (0.55 + 0.55 * Math.abs(Math.sin(i * 36)));
      content +=
        '<rect x="' +
        x +
        '" y="' +
        (110 - y) +
        '" width="3.4" height="' +
        y * 2 +
        '" rx="1.7" opacity="' +
        (0.45 + 0.5 * Math.sin(i * 0.055) ** 2) +
        '"/>';
    }
  }
  return (
    '<svg class="art" aria-hidden="true" viewBox="0 0 400 220" style="--light:' +
    p[0] +
    ";--tint:" +
    p[1] +
    ";--color:" +
    p[2] +
    '" fill="currentColor"><defs><pattern id="dots' +
    k +
    '" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="1" opacity=".22"/></pattern>' +
    (k === 1
      ? '<linearGradient id="violet" x2="1" y2="1"><stop stop-color="#ae92ff"/><stop offset="1" stop-color="#6631da"/></linearGradient>'
      : "") +
    '</defs><rect width="100%" height="100%" fill="url(#dots' +
    k +
    ')"/>' +
    content +
    "</svg>"
  );
}
