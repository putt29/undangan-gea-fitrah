// Dibuat otomatis dari file SVG desain Canva (koordinat piksel desain, lebar 360).
export type Item = { src: string; x: number; y: number; w: number; h: number; z: number; fade?: boolean; sway?: number };
export type Rect = { x: number; y: number; w: number; h: number; color: string; z: number };
export const PAGE_H = 6279;
export const RECTS: Rect[] = [{"x": 0, "y": 0, "w": 360, "h": 669, "color": "#ffffff", "z": 0}, {"x": 0, "y": 669, "w": 360, "h": 834, "color": "#ffffff", "z": 428}, {"x": 0, "y": 669, "w": 360, "h": 834, "color": "#ffdad9", "z": 429}, {"x": 0, "y": 1503, "w": 360, "h": 1417, "color": "#ffffff", "z": 516}, {"x": 0, "y": 2594, "w": 360, "h": 265, "color": "#640a0b", "z": 518}, {"x": 0, "y": 2920, "w": 360, "h": 551, "color": "#ffffff", "z": 756}, {"x": 0, "y": 3470, "w": 360, "h": 763, "color": "#ffffff", "z": 1004}, {"x": 0, "y": 3470, "w": 360, "h": 763, "color": "#640a0b", "z": 1005}, {"x": 0, "y": 4233, "w": 360, "h": 1352, "color": "#ffffff", "z": 3488}, {"x": 0, "y": 5585, "w": 360, "h": 694, "color": "#ffffff", "z": 4027}];
export const LAYERS: Item[] = [{"src": "/img/v/p_r02_000.webp", "x": 108, "y": 177, "w": 138, "h": 42, "z": 7, "fade": true}, {"src": "/img/v/p_r02_001.webp", "x": 65, "y": 226, "w": 224, "h": 174, "z": 7, "fade": true}, {"src": "/img/v/p_r02_002.webp", "x": 128, "y": 411, "w": 99, "h": 29, "z": 7, "fade": true}, {"src": "/img/v/p_r03_000.webp", "x": 198, "y": 540, "w": 43, "h": 53, "z": 419, "fade": true}, {"src": "/img/v/p_r03_001.webp", "x": 122, "y": 541, "w": 46, "h": 52, "z": 419, "fade": true}, {"src": "/img/v/p_r03_002.webp", "x": 163, "y": 542, "w": 40, "h": 42, "z": 419, "fade": true}, {"src": "/img/v/p_r10_000.webp", "x": 2, "y": 2096, "w": 350, "h": 41, "z": 519, "fade": true}, {"src": "/img/v/p_r10_001.webp", "x": 145, "y": 2220, "w": 69, "h": 38, "z": 519, "fade": true}, {"src": "/img/v/p_r10_002.webp", "x": 2, "y": 2225, "w": 132, "h": 21, "z": 519, "fade": true}, {"src": "/img/v/p_r10_003.webp", "x": 220, "y": 2225, "w": 132, "h": 21, "z": 519, "fade": true}, {"src": "/img/v/p_r10_004.webp", "x": 46, "y": 2282, "w": 255, "h": 321, "z": 519, "fade": true}, {"src": "/img/v/p_r10_005.webp", "x": 22, "y": 2642, "w": 312, "h": 46, "z": 519, "fade": true}, {"src": "/img/v/p_r10_006.webp", "x": 283, "y": 2755, "w": 56, "h": 30, "z": 519, "fade": true}, {"src": "/img/v/p_r10_007.webp", "x": 30, "y": 2756, "w": 39, "h": 33, "z": 519, "fade": true}, {"src": "/img/v/p_r10_008.webp", "x": 112, "y": 2756, "w": 48, "h": 29, "z": 519, "fade": true}, {"src": "/img/v/p_r10_009.webp", "x": 194, "y": 2756, "w": 58, "h": 29, "z": 519, "fade": true}, {"src": "/img/v/p_r10_010.webp", "x": 51, "y": 2804, "w": 252, "h": 44, "z": 519, "fade": true}, {"src": "/img/v/p_r10_011.webp", "x": 0, "y": 2844, "w": 360, "h": 59, "z": 519, "fade": true}, {"src": "/img/v/p_r11_000.webp", "x": 138, "y": 1550, "w": 66, "h": 67, "z": 702, "fade": true}, {"src": "/img/v/p_r11_001.webp", "x": 200, "y": 1560, "w": 105, "h": 65, "z": 702, "fade": true}, {"src": "/img/v/p_r11_002.webp", "x": 51, "y": 1565, "w": 93, "h": 73, "z": 702, "fade": true}, {"src": "/img/v/p_r12_000.webp", "x": 9, "y": 2126, "w": 107, "h": 75, "z": 714, "fade": true}, {"src": "/img/v/p_r12_001.webp", "x": 3, "y": 2201, "w": 124, "h": 30, "z": 714, "fade": true}, {"src": "/img/v/p_r13_000.webp", "x": 216, "y": 2127, "w": 135, "h": 72, "z": 733, "fade": true}, {"src": "/img/v/p_r13_001.webp", "x": 154, "y": 2157, "w": 52, "h": 41, "z": 733, "fade": true}, {"src": "/img/v/p_r13_002.webp", "x": 226, "y": 2202, "w": 120, "h": 27, "z": 733, "fade": true}, {"src": "/img/v/p_r15_000.webp", "x": 39, "y": 2912, "w": 282, "h": 403, "z": 759, "fade": true}, {"src": "/img/v/p_r18_000.webp", "x": 99, "y": 3587, "w": 171, "h": 234, "z": 1006, "fade": true}, {"src": "/img/v/p_r19_000.webp", "x": 0, "y": 3461, "w": 360, "h": 114, "z": 1024, "fade": true}, {"src": "/img/v/p_r19_001.webp", "x": 167, "y": 3523, "w": 94, "h": 68, "z": 1024, "fade": true}, {"src": "/img/v/p_r19_002.webp", "x": 98, "y": 3530, "w": 80, "h": 51, "z": 1024, "fade": true}, {"src": "/img/v/p_r19_003.webp", "x": 45, "y": 3827, "w": 270, "h": 258, "z": 1024, "fade": true}, {"src": "/img/v/p_r19_004.webp", "x": 84, "y": 4100, "w": 192, "h": 37, "z": 1024, "fade": true}, {"src": "/img/v/p_r19_005.webp", "x": 0, "y": 4118, "w": 102, "h": 125, "z": 1024, "fade": true}, {"src": "/img/v/p_r19_006.webp", "x": 259, "y": 4118, "w": 101, "h": 125, "z": 1024, "fade": true}, {"src": "/img/v/p_r19_007.webp", "x": 97, "y": 4146, "w": 162, "h": 60, "z": 1024, "fade": true}, {"src": "/img/v/p_r22_000.webp", "x": 106, "y": 4489, "w": 189, "h": 136, "z": 3492, "fade": true}, {"src": "/img/v/p_r24_000.webp", "x": 100, "y": 5258, "w": 33, "h": 27, "z": 3689, "fade": true}, {"src": "/img/v/p_r24_001.webp", "x": 161, "y": 5258, "w": 34, "h": 27, "z": 3689, "fade": true}, {"src": "/img/v/p_r24_002.webp", "x": 217, "y": 5258, "w": 40, "h": 27, "z": 3689, "fade": true}, {"src": "/img/v/p_r24_003.webp", "x": 100, "y": 5279, "w": 103, "h": 31, "z": 3689, "fade": true}, {"src": "/img/v/p_r26_000.webp", "x": 100, "y": 5418, "w": 32, "h": 27, "z": 3719, "fade": true}, {"src": "/img/v/p_r26_001.webp", "x": 161, "y": 5418, "w": 35, "h": 27, "z": 3719, "fade": true}, {"src": "/img/v/p_r26_002.webp", "x": 218, "y": 5418, "w": 40, "h": 27, "z": 3719, "fade": true}, {"src": "/img/v/p_r26_003.webp", "x": 99, "y": 5439, "w": 115, "h": 28, "z": 3719, "fade": true}, {"src": "/img/v/p_r27_000.webp", "x": 7, "y": 4679, "w": 345, "h": 428, "z": 3746, "fade": true}, {"src": "/img/v/p_r28_000.webp", "x": 41, "y": 4250, "w": 178, "h": 76, "z": 3786, "fade": true}, {"src": "/img/v/p_r28_001.webp", "x": 217, "y": 4256, "w": 96, "h": 74, "z": 3786, "fade": true}, {"src": "/img/v/p_r28_002.webp", "x": 119, "y": 4741, "w": 124, "h": 37, "z": 3786, "fade": true}, {"src": "/img/v/p_r32_000.webp", "x": 29, "y": 5596, "w": 301, "h": 145, "z": 4037, "fade": true}, {"src": "/img/v/p_r33_000.webp", "x": 113, "y": 5638, "w": 136, "h": 69, "z": 4040, "fade": true}, {"src": "/img/v/p_r33_001.webp", "x": 78, "y": 5773, "w": 204, "h": 31, "z": 4040, "fade": true}, {"src": "/img/v/p_r33_002.webp", "x": 58, "y": 5814, "w": 42, "h": 30, "z": 4040, "fade": true}, {"src": "/img/v/p_r33_003.webp", "x": 57, "y": 5890, "w": 50, "h": 32, "z": 4040, "fade": true}, {"src": "/img/v/p_r33_004.webp", "x": 147, "y": 5999, "w": 50, "h": 33, "z": 4040, "fade": true}, {"src": "/img/v/p_r33_005.webp", "x": 7, "y": 6179, "w": 263, "h": 50, "z": 4040, "fade": true}, {"src": "/img/v/p_r33_006.webp", "x": 7, "y": 6219, "w": 263, "h": 47, "z": 4040, "fade": true}, {"src": "/img/r/29.webp", "x": 0.0, "y": 390.0, "w": 167.0, "h": 263.0, "z": 2}, {"src": "/img/r/30.webp", "x": 168.0, "y": 390.0, "w": 192.0, "h": 263.0, "z": 3}, {"src": "/img/r/31.webp", "x": 0.0, "y": 0.0, "w": 192.0, "h": 263.0, "z": 4, "sway": 1.2}, {"src": "/img/r/32.webp", "x": 193.0, "y": 0.0, "w": 167.0, "h": 263.0, "z": 5, "sway": 1.2}, {"src": "/img/r/33.webp", "x": 18.0, "y": 105.0, "w": 319.0, "h": 401.0, "z": 6}, {"src": "/img/r/34.webp", "x": 98.0, "y": 529.0, "w": 163.0, "h": 77.0, "z": 418}, {"src": "/img/r/35.webp", "x": 22.0, "y": 1136.0, "w": 318.0, "h": 230.0, "z": 435}, {"src": "/img/r/36.webp", "x": 46.0, "y": 1290.0, "w": 283.0, "h": 197.0, "z": 436, "sway": 0.8}, {"src": "/img/r/37.webp", "x": 197.0, "y": 724.0, "w": 163.0, "h": 210.0, "z": 437, "sway": 1.5}, {"src": "/img/r/38.webp", "x": 0.0, "y": 726.0, "w": 163.0, "h": 210.0, "z": 438, "sway": 1.5}, {"src": "/img/r/39.webp", "x": 108.0, "y": 756.0, "w": 156.0, "h": 147.0, "z": 439}, {"src": "/img/r/40.webp", "x": 0.0, "y": 669.0, "w": 360.0, "h": 27.0, "z": 440}, {"src": "/img/r/41.webp", "x": 48.0, "y": 1652.0, "w": 286.0, "h": 412.0, "z": 517}, {"src": "/img/r/42.webp", "x": 61.0, "y": 1560.0, "w": 239.0, "h": 74.0, "z": 701}, {"src": "/img/r/43.webp", "x": 19.0, "y": 2136.0, "w": 91.0, "h": 59.0, "z": 713}, {"src": "/img/r/44.webp", "x": 226.0, "y": 2137.0, "w": 120.0, "h": 56.0, "z": 732}, {"src": "/img/r/45.webp", "x": 0.0, "y": 3284.0, "w": 158.0, "h": 187.0, "z": 757, "sway": 1}, {"src": "/img/r/46.webp", "x": 202.0, "y": 3284.0, "w": 158.0, "h": 187.0, "z": 758, "sway": 1}, {"src": "/img/r/47.webp", "x": 130.0, "y": 3624.0, "w": 109.0, "h": 163.0, "z": 1023}, {"src": "/img/r/48.webp", "x": 28.0, "y": 4356.0, "w": 259.0, "h": 189.0, "z": 3490}, {"src": "/img/r/49.webp", "x": 72.0, "y": 4458.0, "w": 258.0, "h": 205.0, "z": 3491}, {"src": "/img/r/50.webp", "x": 24.0, "y": 4546.0, "w": 92.0, "h": 97.0, "z": 3684}, {"src": "/img/r/51.webp", "x": 107.0, "y": 5232.0, "w": 27.0, "h": 24.0, "z": 3687}, {"src": "/img/r/52.webp", "x": 211.0, "y": 5217.0, "w": 41.0, "h": 35.0, "z": 3688}, {"src": "/img/r/53.webp", "x": 1.0, "y": 5522.0, "w": 359.0, "h": 43.0, "z": 3715}, {"src": "/img/r/54.webp", "x": 107.0, "y": 5391.0, "w": 27.0, "h": 24.0, "z": 3718}, {"src": "/img/r/55.webp", "x": 199.0, "y": 5381.0, "w": 58.0, "h": 19.0, "z": 3745}, {"src": "/img/r/56.webp", "x": 62.0, "y": 5013.0, "w": 230.0, "h": 159.0, "z": 3784, "sway": 0.8}, {"src": "/img/r/57.webp", "x": 51.0, "y": 4260.0, "w": 257.0, "h": 64.0, "z": 3785}, {"src": "/img/r/58.webp", "x": 256.0, "y": 6033.0, "w": 104.0, "h": 138.0, "z": 4035}, {"src": "/img/r/59.webp", "x": 0.0, "y": 6033.0, "w": 104.0, "h": 138.0, "z": 4036}, {"src": "/img/r/60.webp", "x": 30.0, "y": 5585.0, "w": 304.0, "h": 81.0, "z": 4039}];
export const NAMED: Record<string, Item> = {
 "nameFrame": {
  "src": "/img/v/nameFrame.webp",
  "x": 15,
  "y": 894,
  "w": 330,
  "h": 404,
  "z": 430
 },
 "nameText": {
  "src": "/img/v/nameText.webp",
  "x": 94,
  "y": 956,
  "w": 181,
  "h": 239,
  "z": 441
 },
 "gmaps": {
  "src": "/img/v/gmaps.webp",
  "x": 96,
  "y": 3314,
  "w": 170,
  "h": 89,
  "z": 759
 },
 "addr1": {
  "src": "/img/v/addr1.webp",
  "x": 82,
  "y": 4833,
  "w": 197,
  "h": 67,
  "z": 3786
 },
 "addr2": {
  "src": "/img/v/addr2.webp",
  "x": 78,
  "y": 4956,
  "w": 204,
  "h": 84,
  "z": 3786
 },
 "card1": {
  "src": "/img/v/card1.webp",
  "x": 81,
  "y": 5195,
  "w": 200,
  "h": 129,
  "z": 3685
 },
 "card2": {
  "src": "/img/v/card2.webp",
  "x": 81,
  "y": 5355,
  "w": 200,
  "h": 128,
  "z": 3716
 },
 "formCard": {
  "src": "/img/v/formCard.webp",
  "x": 20,
  "y": 5757,
  "w": 320,
  "h": 337,
  "z": 4029
 },
 "envelope": {
  "src": "/img/r/35.webp",
  "x": 22.0,
  "y": 1136.0,
  "w": 318.0,
  "h": 230.0,
  "z": 435
 }
};
export const COVER = {"gf": {"src": "/img/v/coverGF.webp", "x": 108, "y": 96, "w": 129, "h": 57}, "seal": {"src": "/img/v/coverSeal.webp", "x": 118, "y": 171, "w": 105, "h": 102}};
