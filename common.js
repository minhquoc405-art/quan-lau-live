// Cài đặt mặc định dùng chung cho bảng điều khiển và màn hình quán
const DEF = {
  port: 21213,
  shop: 'Lẩu Vỉa Hè Cô Sen', owner: 'cô Sen',
  // món: tên, số xu tối thiểu của 1 quà, tên quà TikTok trong qua.js, điểm
  menu: [
    { n: 'Nước lẩu', c: 0, g: '', p: 1 },
    { n: 'Rau nấm', c: 1, g: 'Rose', p: 2 },
    { n: 'Viên thả lẩu', c: 5, g: 'Finger Heart', p: 4 },
    { n: 'Bò ba chỉ', c: 10, g: 'Rosa', p: 8 },
    { n: 'Hải sản', c: 30, g: 'Doughnut', p: 15 },
    { n: 'Combo Thái', c: 99, g: 'Paper Crane', p: 30 },
    { n: 'Lẩu Tôm Hùm', c: 199, g: 'Sunglasses', p: 50 },
    { n: 'Long Đế Yến', c: 500, g: 'Money Gun', p: 80 }
  ],
  menuV: 5, npc: 0, idle: 240, goal: 20, goalV: 2, timTra: 100, timV: 2, gut: 30, event: 55,
  rat: true, sing: true, boypho: true, hot: true, raid: true, rain: true, night: false,
  gio: true, gioS: 40, gioV: 2, gioM: 'đồ ăn vặt',
  dovui: true, doS: 90, voice: true, voiceName: '', nhanh: .5, greet: true, sfx: 0.7, music: 0.2,
  badWords: 'địt,lồn,cặc,buồi,đĩ,đụ,cứt,vcl,vkl,đmm,dmm,clmm,cmm,fuck'
};
// GIỌNG CÔ CHỦ: chỉ giọng nữ AI, cả buổi live dùng đúng 1 giọng. k: mã lưu, n: tên hiện, v: tìm trong giọng của Edge
const GIONG = [
  { k: '', n: 'Hoài My (giọng đang dùng)', v: /HoaiMy|Hoài My/i },
  { k: 'ava', n: 'Ava (giọng Mỹ đọc tiếng Việt)', v: /\bAva.*Multiling/i },
  { k: 'emma', n: 'Emma (giọng Mỹ đọc tiếng Việt)', v: /\bEmma.*Multiling/i },
  { k: 'vivienne', n: 'Vivienne (giọng Pháp đọc tiếng Việt)', v: /\bVivienne.*Multiling/i }
];
function loadCfg() {
  let c = {};
  try { c = JSON.parse(localStorage.getItem('quanlau') || '{}') || {}; } catch (e) {}
  if (c.gioM === 'đồ ăn vặt Bà Tuyết') delete c.gioM; // bỏ tên hãng, kể cả khi máy đã lưu tên cũ
  if (!GIONG.some(x => x.k === c.voiceName)) delete c.voiceName; if (c.gioV !== DEF.gioV) { delete c.gioS; c.gioV = DEF.gioV; } // mức mới: 40 giây mời giỏ hàng 1 lần
  if (c.goalV !== DEF.goalV) { delete c.goal; c.goalV = DEF.goalV; } // mốc mới: 20 phần rau thì cô mời cả quán nồi nước lẩu
  if (c.timV !== DEF.timV) { delete c.timTra; c.timV = DEF.timV; } // mức mới: 100 tim = 1 nồi nước lẩu
  if (c.menuV !== DEF.menuV) { delete c.menu; c.menuV = DEF.menuV; } // bảng giá mới, giữ tên món đã đặt: nồi nước lẩu chỉ bằng tim, hoa hồng = rau nấm ... súng bắn tiền = Long Đế Yến
  c = Object.assign(JSON.parse(JSON.stringify(DEF)), c); if (c.menu[0].n === 'Trà đá') c.menu[0].n = 'Nước lẩu';
  if (c.menu[7].n === 'BAO CẢ QUÁN') c.menu[7].n = 'Long Đế Yến';
  c.menu.forEach((m, i) => { if (!QUA.some(q => q.n === m.g)) { m.g = DEF.menu[i].g; m.c = DEF.menu[i].c; } }); return c; // món nào cũng gắn 1 quà thật
}
function noMark(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
}
